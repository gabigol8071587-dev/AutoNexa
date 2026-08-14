from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.tokens import RefreshToken as JWTRefreshToken

from .models import User
from .serializers import (
    UserSerializer,
    UserDetailSerializer,
    UserCreateSerializer,
    CustomTokenObtainPairSerializer,
    ChangePasswordSerializer,
)
from .permissions import IsAdmin
from apps.verificacao.utils import create_verification_code_for_user


class AuthenticationView(TokenObtainPairView):
    """Endpoint para login de usuários"""
    serializer_class = CustomTokenObtainPairSerializer
    permission_classes = (AllowAny,)


class UserViewSet(viewsets.ViewSet):
    """ViewSet para gerenciar usuários"""
    
    def get_permissions(self):
        if self.action in ['create', 'login']:
            permission_classes = [AllowAny]
        elif self.action in ['list', 'destroy']:
            permission_classes = [IsAdmin]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]
    
    def list(self, request):
        """Lista todos os usuários (apenas admin)"""
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)
    
    def create(self, request):
        """Cria um novo usuário (registro)"""
        serializer = UserCreateSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            create_verification_code_for_user(user)
            return Response(
                UserDetailSerializer(user).data,
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def retrieve(self, request, pk=None):
        """Obtém detalhes de um usuário específico"""
        if pk == 'me':
            user = request.user
        else:
            try:
                user = User.objects.get(pk=pk)
            except User.DoesNotExist:
                return Response({'error': 'Usuário não encontrado'}, status=status.HTTP_404_NOT_FOUND)
            
            # Apenas o próprio usuário ou admin pode ver detalhes
            if request.user != user and not request.user.is_admin():
                return Response({'error': 'Sem permissão'}, status=status.HTTP_403_FORBIDDEN)
        
        serializer = UserDetailSerializer(user)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def change_password(self, request):
        """Permite ao usuário alterar sua senha"""
        serializer = ChangePasswordSerializer(data=request.data)
        if serializer.is_valid():
            user = request.user
            
            # Verifica se a senha antiga está correta
            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {'old_password': 'Senha incorreta'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Define a nova senha
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            
            return Response({'detail': 'Senha alterada com sucesso'})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def logout(self, request):
        """Faz logout do usuário (invalida refresh token)"""
        try:
            refresh_token = request.data.get('refresh')
            token = JWTRefreshToken(refresh_token)
            token.blacklist()
            return Response({'detail': 'Logout realizado com sucesso'})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

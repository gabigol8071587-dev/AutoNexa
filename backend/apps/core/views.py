from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

from apps.users.permissions import IsAdmin, IsClient
from .models import ClientProfile, AuditLog
from .serializers import ClientProfileSerializer, AuditLogSerializer


class ClientProfileViewSet(viewsets.ModelViewSet):
    """ViewSet para gerenciar perfis de clientes"""
    
    serializer_class = ClientProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        # Clientes só veem seu próprio perfil
        # Admins veem todos
        if self.request.user.is_admin():
            return ClientProfile.objects.all()
        return ClientProfile.objects.filter(user=self.request.user)
    
    def retrieve(self, request, pk=None):
        """Obtém perfil do cliente"""
        try:
            profile = ClientProfile.objects.get(pk=pk)
            
            # Apenas o dono ou admin pode acessar
            if profile.user != request.user and not request.user.is_admin():
                return Response({'error': 'Sem permissão'}, status=status.HTTP_403_FORBIDDEN)
            
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        except ClientProfile.DoesNotExist:
            return Response({'error': 'Perfil não encontrado'}, status=status.HTTP_404_NOT_FOUND)
    
    def update(self, request, pk=None):
        """Atualiza perfil do cliente"""
        try:
            profile = ClientProfile.objects.get(pk=pk)
            
            # Apenas o dono ou admin pode atualizar
            if profile.user != request.user and not request.user.is_admin():
                return Response({'error': 'Sem permissão'}, status=status.HTTP_403_FORBIDDEN)
            
            serializer = self.get_serializer(profile, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except ClientProfile.DoesNotExist:
            return Response({'error': 'Perfil não encontrado'}, status=status.HTTP_404_NOT_FOUND)


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet para visualizar logs de auditoria (apenas leitura)"""
    
    serializer_class = AuditLogSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    queryset = AuditLog.objects.all()
    
    @action(detail=False, methods=['get'])
    def by_user(self, request):
        """Obtém logs de um usuário específico"""
        user_id = request.query_params.get('user_id')
        if not user_id:
            return Response({'error': 'user_id é obrigatório'}, status=status.HTTP_400_BAD_REQUEST)
        
        logs = AuditLog.objects.filter(user_id=user_id)
        serializer = self.get_serializer(logs, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def by_model(self, request):
        """Obtém logs por modelo"""
        model_name = request.query_params.get('model_name')
        if not model_name:
            return Response({'error': 'model_name é obrigatório'}, status=status.HTTP_400_BAD_REQUEST)
        
        logs = AuditLog.objects.filter(model_name=model_name)
        serializer = self.get_serializer(logs, many=True)
        return Response(serializer.data)

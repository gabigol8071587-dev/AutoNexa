from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import CodigoVerificacao
from .serializers import ResendCodeSerializer, VerifyEmailSerializer
from .utils import create_verification_code_for_user


class VerifyEmailView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data['user']
        codigo = serializer.validated_data['codigo']
        verification = (
            CodigoVerificacao.objects
            .filter(user=user, codigo=codigo, usado=False)
            .order_by('-criado_em')
            .first()
        )

        if not verification or verification.is_expired():
            return Response(
                {'detail': 'Código inválido ou expirado.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        verification.usado = True
        verification.save(update_fields=['usado'])

        user.is_active = True
        user.save(update_fields=['is_active'])

        return Response({'detail': 'E-mail verificado com sucesso.'})


class ResendVerificationCodeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ResendCodeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data['user']
        create_verification_code_for_user(user)

        return Response({'detail': 'Código de verificação enviado novamente.'})

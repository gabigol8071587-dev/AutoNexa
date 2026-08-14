from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class VerifyEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    codigo = serializers.CharField(max_length=6)

    def validate(self, attrs):
        try:
            user = User.objects.get(email=attrs['email'])
        except User.DoesNotExist:
            raise serializers.ValidationError({'email': 'Usuário não encontrado.'})

        if user.is_active:
            raise serializers.ValidationError({'email': 'Conta já está verificada.'})

        codigo = attrs['codigo']
        if not codigo.isdigit() or len(codigo) != 6:
            raise serializers.ValidationError({'codigo': 'O código deve ter 6 dígitos numéricos.'})

        attrs['user'] = user
        return attrs


class ResendCodeSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate(self, attrs):
        try:
            user = User.objects.get(email=attrs['email'])
        except User.DoesNotExist:
            raise serializers.ValidationError({'email': 'Usuário não encontrado.'})

        if user.is_active:
            raise serializers.ValidationError({'email': 'Conta já está verificada.'})

        attrs['user'] = user
        return attrs

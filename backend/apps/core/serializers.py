from rest_framework import serializers
from .models import ClientProfile, AuditLog


class ClientProfileSerializer(serializers.ModelSerializer):
    """Serializador para perfil do cliente"""
    
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = ClientProfile
        fields = ['id', 'user_email', 'phone', 'address', 'city', 'state', 'postal_code', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class AuditLogSerializer(serializers.ModelSerializer):
    """Serializador para logs de auditoria"""
    
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = AuditLog
        fields = ['id', 'user_email', 'action', 'model_name', 'object_id', 'description', 'ip_address', 'created_at']
        read_only_fields = ['id', 'created_at']

from django.contrib import admin
from .models import ClientProfile, AuditLog


@admin.register(ClientProfile)
class ClientProfileAdmin(admin.ModelAdmin):
    """Admin para gerenciar perfis de clientes"""
    
    list_display = ['user', 'phone', 'city', 'created_at']
    list_filter = ['city', 'state', 'created_at']
    search_fields = ['user__email', 'phone', 'address']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    """Admin para visualizar logs de auditoria"""
    
    list_display = ['user', 'action', 'model_name', 'created_at']
    list_filter = ['action', 'model_name', 'created_at']
    search_fields = ['user__email', 'description']
    readonly_fields = ['user', 'action', 'model_name', 'object_id', 'description', 'ip_address', 'created_at']
    
    def has_add_permission(self, request):
        return False
    
    def has_delete_permission(self, request, obj=None):
        return False

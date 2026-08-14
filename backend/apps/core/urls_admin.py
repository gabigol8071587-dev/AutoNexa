# Rotas administrativas - requer autenticação e permissões de admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import ClientProfileViewSet, AuditLogViewSet

router = DefaultRouter()
router.register(r'profiles', ClientProfileViewSet, basename='client-profile')
router.register(r'audit-logs', AuditLogViewSet, basename='audit-log')

urlpatterns = [
    path('', include(router.urls)),
    # Adicione aqui mais rotas administrativas
]

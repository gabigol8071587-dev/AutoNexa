from django.urls import path, include

urlpatterns = [
    # Autenticação
    path('auth/', include('apps.users.urls')),
    
    # Rotas públicas (clientes)
    path('public/', include('apps.core.urls_public')),
    
    # Rotas administrativas (admin)
    path('admin/', include('apps.core.urls_admin')),
]

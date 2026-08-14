# Rotas públicas - para clientes
from django.urls import path, include

urlpatterns = [
    path('', include('apps.produtos.urls')),
]

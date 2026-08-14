from django.contrib.auth.models import AnonymousUser
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, AuthenticationFailed

class JWTAuthenticationMiddleware:
    """Middleware para autenticação JWT em rotas da API"""
    
    def __init__(self, get_response):
        self.get_response = get_response
        self.jwt_auth = JWTAuthentication()

    def __call__(self, request):
        # Apenas processa requisições da API
        if request.path.startswith('/api/'):
            try:
                # Tenta autenticar via JWT
                result = self.jwt_auth.authenticate(request)
                if result is not None:
                    user, validated_token = result
                    request.user = user
            except (InvalidToken, AuthenticationFailed):
                # Se falhar, deixa como AnonymousUser
                request.user = AnonymousUser()
            except Exception:
                # Qualquer outro erro, deixa como AnonymousUser
                request.user = AnonymousUser()

        response = self.get_response(request)
        return response

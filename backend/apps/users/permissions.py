from rest_framework.permissions import BasePermission, IsAuthenticated


class IsAdmin(BasePermission):
    """Permissão: usuário deve ser admin"""
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_admin()


class IsClient(BasePermission):
    """Permissão: usuário deve ser cliente"""
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_client()


class IsStaff(BasePermission):
    """Permissão: usuário deve ser staff ou admin"""
    
    def has_permission(self, request, view):
        return (request.user and request.user.is_authenticated 
                and (request.user.is_staff_member() or request.user.is_admin()))


class IsAdminOrReadOnly(BasePermission):
    """Permissão: admin pode fazer tudo, outros só podem ler"""
    
    def has_permission(self, request, view):
        if request.method in ['GET', 'HEAD', 'OPTIONS']:
            return True
        return request.user and request.user.is_authenticated and request.user.is_admin()


class IsOwnerOrAdmin(BasePermission):
    """Permissão: apenas o dono do objeto ou admin pode acessar"""
    
    def has_object_permission(self, request, view, obj):
        if request.user and request.user.is_admin():
            return True
        return obj.user == request.user

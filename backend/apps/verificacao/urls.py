from django.urls import path

from .views import ResendVerificationCodeView, VerifyEmailView

urlpatterns = [
    path('verificar-email/', VerifyEmailView.as_view(), name='verificar-email'),
    path('reenviar-codigo/', ResendVerificationCodeView.as_view(), name='reenviar-codigo'),
]

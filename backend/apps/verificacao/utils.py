import random

from django.conf import settings
from django.core.mail import EmailMultiAlternatives

from .models import CodigoVerificacao


def generate_verification_code() -> str:
    return f'{random.randint(0, 999999):06d}'


def send_verification_email(user, codigo):
    subject = 'Verificação de e-mail AutoNexa'
    from_email = settings.DEFAULT_FROM_EMAIL
    recipient_list = [user.email]

    text_content = (
        f'Olá {user.email},\n\n'
        f'Seu código de verificação é: {codigo}\n\n'
        'Use este código dentro de 10 minutos para ativar sua conta.\n\n'
        'Se você não solicitou este e-mail, ignore esta mensagem.'
    )

    html_content = f'''
    <div style="font-family:Arial,Helvetica,sans-serif;color:#111827;line-height:1.6;">
      <h2 style="color:#5c0000;">Verificação de e-mail AutoNexa</h2>
      <p>Olá {user.email},</p>
      <p>Use o código abaixo para ativar sua conta:</p>
      <div style="display:inline-block;padding:18px 24px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:18px;margin:20px 0;font-size:28px;font-weight:700;letter-spacing:0.2em;color:#111827;">
        {codigo}
      </div>
      <p>O código expira em 10 minutos.</p>
      <p style="margin-top:24px;color:#6b7280;">Se você não solicitou este e-mail, ignore esta mensagem.</p>
    </div>
    '''

    message = EmailMultiAlternatives(subject, text_content, from_email, recipient_list)
    message.attach_alternative(html_content, 'text/html')
    message.send()


def create_verification_code_for_user(user):
    codigo = generate_verification_code()
    verification = CodigoVerificacao.objects.create(user=user, codigo=codigo)
    send_verification_email(user, codigo)
    return verification

from django.conf import settings
from django.core.mail import EmailMessage
from django.db.models import Q
from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import Order, Produto
from .serializers import OrderSerializer, ProdutoSerializer


def send_order_confirmation_email(order: Order):
    subject = f'Confirmação de Pedido #{order.id} - AutoNexa'
    recipient = [order.user.email]
    items_html = ''.join(
        f"<tr style='border-bottom:1px solid #e5e5e5;'>"
        f"<td style='padding:12px 8px;'>{item.product.name}</td>"
        f"<td style='padding:12px 8px;text-align:center;'>{item.quantity}</td>"
        f"<td style='padding:12px 8px;text-align:right;'>R$ {item.price:.2f}</td>"
        f"</tr>"
        for item in order.items.all()
    )
    html_content = f"""
    <html>
      <body style="font-family:Arial, sans-serif; color:#333; margin:0; padding:0; background:#f7f3f2;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:680px; margin:0 auto;">
          <tr>
            <td style="padding:32px 24px;">
              <div style="background:#ffffff; border-radius:24px; overflow:hidden; border:1px solid #e6d8d6;">
                <div style="background:#5c0000; color:#ffffff; padding:32px 24px; text-align:center;">
                  <h1 style="margin:0; font-size:28px;">Pedido confirmado!</h1>
                  <p style="margin:8px 0 0; font-size:16px;">Seu comprovante AutoNexa está abaixo.</p>
                </div>
                <div style="padding:32px 24px;">
                  <p style="margin:0 0 16px; font-size:16px;">Olá {order.user.email},</p>
                  <p style="margin:0 0 24px; font-size:16px;">Seu pedido <strong>#{order.id}</strong> foi processado com sucesso.</p>
                  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-bottom:24px;">
                    <thead>
                      <tr>
                        <th style="padding:12px 8px; text-align:left; font-weight:700;">Produto</th>
                        <th style="padding:12px 8px; text-align:center; font-weight:700;">Quantidade</th>
                        <th style="padding:12px 8px; text-align:right; font-weight:700;">Preço</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items_html}
                    </tbody>
                  </table>
                  <div style="background:#f6ecec; border-radius:20px; padding:20px; margin-bottom:24px;">
                    <p style="margin:0 0 8px; font-size:16px; font-weight:700;">Endereço de entrega</p>
                    <p style="margin:0; font-size:14px; line-height:1.6;">{order.shipping_address}</p>
                  </div>
                  <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px;">
                    <div style="flex:1; min-width:180px; background:#fff4f2; border:1px solid #f2d8d6; border-radius:16px; padding:18px;">
                      <p style="margin:0 0 8px; font-weight:700;">Total do pedido</p>
                      <p style="margin:0; font-size:18px; color:#5c0000;"><strong>R$ {order.total:.2f}</strong></p>
                    </div>
                    <div style="flex:1; min-width:180px; background:#fff4f2; border:1px solid #f2d8d6; border-radius:16px; padding:18px;">
                      <p style="margin:0 0 8px; font-weight:700;">Número do pedido</p>
                      <p style="margin:0; font-size:18px; color:#5c0000;"><strong>#{order.id}</strong></p>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </table>
      </body>
    </html>
    """
    email = EmailMessage(subject=subject, body=html_content, from_email=settings.DEFAULT_FROM_EMAIL, to=recipient)
    email.content_subtype = 'html'
    email.send(fail_silently=True)


class ProdutoViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ProdutoSerializer
    permission_classes = [AllowAny]
    lookup_field = 'pk'

    def get_queryset(self):
        queryset = Produto.objects.filter(in_stock=True)
        search = self.request.query_params.get('search')
        category = self.request.query_params.get('category')

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(description__icontains=search)
                | Q(category__icontains=search)
            )

        if category:
            queryset = queryset.filter(category__iexact=category)

        return queryset


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        queryset = Order.objects.all() if user.is_staff or getattr(user, 'is_admin', lambda: False)() else Order.objects.filter(user=user)
        return queryset.order_by('-created_at')

    def perform_create(self, serializer):
        order = serializer.save()
        send_order_confirmation_email(order)

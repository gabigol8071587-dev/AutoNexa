from rest_framework import serializers
from .models import Order, OrderItem, Produto


class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'price',
            'category',
            'image_url',
            'in_stock',
            'stock_quantity',
            'featured',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source='product.name', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['product', 'product_name', 'quantity', 'price']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    user = serializers.CharField(source='user.email', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'user', 'total', 'status', 'shipping_address', 'is_paid', 'items', 'created_at']
        read_only_fields = ['id', 'user', 'total', 'status', 'is_paid', 'created_at']

    def create(self, validated_data):
        items_data = validated_data.pop('items', [])
        request = self.context['request']
        order = Order.objects.create(user=request.user, status='confirmed', is_paid=True, **validated_data)
        total = 0

        for item_data in items_data:
            product = item_data['product']
            quantity = item_data['quantity']
            if product.stock_quantity < quantity:
                raise serializers.ValidationError({'items': f'Quantidade insuficiente para {product.name}.'})

            product.stock_quantity -= quantity
            product.save()
            price = product.price
            total += price * quantity
            OrderItem.objects.create(order=order, product=product, quantity=quantity, price=price)

        order.total = total
        order.save()
        return order

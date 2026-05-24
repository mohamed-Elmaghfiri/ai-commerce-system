from rest_framework import serializers
from .models import Order, OrderItem
from cart.models import Cart


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product_name', 'unit_price', 'quantity', 'subtotal']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'status', 'status_display',
            'full_name', 'phone', 'address', 'city', 'country',
            'total', 'items', 'created_at'
        ]
        read_only_fields = ['id', 'status', 'total', 'created_at']


class PlaceOrderSerializer(serializers.Serializer):
    full_name = serializers.CharField()
    phone     = serializers.CharField()
    address   = serializers.CharField()
    city      = serializers.CharField()
    country   = serializers.CharField()

    def validate(self, data):
        request = self.context['request']
        try:
            cart = Cart.objects.get(user=request.user)
        except Cart.DoesNotExist:
            raise serializers.ValidationError("Cart is empty.")
        if not cart.items.exists():
            raise serializers.ValidationError("Cart is empty.")
        return data
from rest_framework import serializers

from products.serializers import ProductSerializer
from .models import Wishlist


class WishlistSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = Wishlist
        fields = '__all__'

    def create(self, validated_data):
        user = self.context['request'].user
        product_id = self.context['request'].data.get('product')

        return Wishlist.objects.create(
            user=user,
            product_id=product_id
        )
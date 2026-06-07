from rest_framework import serializers
from .models import Review
from .sentiment import analyze_sentiment

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    product = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = [
            'id',
            'username',
            'product',
            'rating',
            'description',
            'sentiment',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['user', 'sentiment', 'created_at', 'updated_at']

    def validate(self, data):
        request = self.context['request']
        product = data.get('product', None)

        if self.instance is None and product:
            if Review.objects.filter(user=request.user, product=product).exists():
                raise serializers.ValidationError(
                    "You already reviewed this product."
                )

        return data

    def create(self, validated_data):
        request = self.context['request']

        validated_data['user'] = request.user

        # IMPORTANT: product must come from request.data safely
        product = self.context['request'].data.get('product')

        if not product:
            raise serializers.ValidationError("Product is required")

        validated_data['product_id'] = product

        sentiment = analyze_sentiment(validated_data['description'])
        validated_data['sentiment'] = sentiment

        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'description' in validated_data:
            validated_data['sentiment'] = analyze_sentiment(validated_data['description'])
        return super().update(instance, validated_data)

    def get_product(self, obj):
        request = self.context.get('request')

        image_url = obj.product.image.url if obj.product.image else None

        return {
            "id": obj.product.id,
            "name": obj.product.name,
            "image": request.build_absolute_uri(image_url) if image_url else None
        }
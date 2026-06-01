from rest_framework import serializers
from .models import Review
from .sentiment import analyze_sentiment

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'username', 'product', 'rating', 'description', 'sentiment', 'created_at', 'updated_at']
        read_only_fields = ['user', 'sentiment', 'created_at', 'updated_at']

    def validate(self, data):
        request = self.context['request']
        product = data['product']
        # check if user already reviewed this product on create
        if self.instance is None:
            if Review.objects.filter(user=request.user, product=product).exists():
                raise serializers.ValidationError("You already reviewed this product.")
        return data
    
    def create(self, validated_data):
        # auto analyze sentiment on create
        sentiment = analyze_sentiment(validated_data['description'])
        validated_data['sentiment'] = sentiment
        return super().create(validated_data)

    def update(self, instance, validated_data):
        # re-analyze if description changed
        if 'description' in validated_data:
            validated_data['sentiment'] = analyze_sentiment(validated_data['description'])
        return super().update(instance, validated_data)
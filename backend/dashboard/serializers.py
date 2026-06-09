from rest_framework import serializers
from orders.models import Order


class DashboardOrderSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'username',
            'status',
            'created_at',
        ]
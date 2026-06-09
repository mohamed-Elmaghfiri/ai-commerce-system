from rest_framework.response import Response
from django.db.models import Sum, Count, Avg
from orders.models import Order
from orders.serializers import OrderSerializer
from products.models import Product
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from django.contrib.auth.models import User
from rest_framework import status


@api_view(['GET'])
@permission_classes([IsAdminUser])
def dashboard_stats(request):
    try:
        total_orders = Order.objects.count()

        delivered_orders = Order.objects.filter(status='delivered').count()
        pending_orders = Order.objects.filter(status='pending').count()
        cancelled_orders = Order.objects.filter(status='cancelled').count()

        total_users = User.objects.filter(is_active=True).count()

        total_products = Product.objects.count()

        # Serialize recent orders properly
        recent_orders = Order.objects.order_by('-created_at')[:5]
        recent_orders_serializer = OrderSerializer(recent_orders, many=True, context={'request': request})

        return Response({
            'total_orders': total_orders,
            'delivered_orders': delivered_orders,
            'pending_orders': pending_orders,
            'cancelled_orders': cancelled_orders,
            'total_users': total_users,
            'total_products': total_products,
            'recent_orders': recent_orders_serializer.data,
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
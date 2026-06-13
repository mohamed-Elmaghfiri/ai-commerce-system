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


@api_view(['GET'])
@permission_classes([IsAdminUser])
def users_list(request):
    try:
        users = User.objects.all().order_by('-date_joined')
        data = []
        for user in users:
            data.append({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'is_active': user.is_active,
                'is_superuser': user.is_superuser,
                'date_joined': user.date_joined.isoformat() if user.date_joined else None
            })
        return Response(data, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['DELETE', 'PATCH'])
@permission_classes([IsAdminUser])
def manage_user(request, pk):
    try:
        user = User.objects.get(pk=pk)
    except User.DoesNotExist:
        return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        if user == request.user:
            return Response({'error': 'You cannot delete yourself'}, status=status.HTTP_400_BAD_REQUEST)
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    elif request.method == 'PATCH':
        is_active = request.data.get('is_active')
        if is_active is not None:
            user.is_active = is_active
            user.save()
        return Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_active': user.is_active,
            'is_superuser': user.is_superuser
        }, status=status.HTTP_200_OK)
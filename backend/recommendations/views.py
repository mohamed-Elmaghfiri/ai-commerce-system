from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from products.models import Product
from products.serializers import ProductSerializer

from .services import get_recommended_product_ids


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def recommended_products(request):
    product_ids = get_recommended_product_ids(request.user.id)

    print(f"Recommended product IDs for user {request.user.id}: {product_ids}")

    products = Product.objects.filter(
        id__in=product_ids
    )

    serializer = ProductSerializer(
        products,
        many=True
    )

    return Response(serializer.data)
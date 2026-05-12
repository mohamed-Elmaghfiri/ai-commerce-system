from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import CategoryViewSet, ProductViewSet, ProductImageViewSet

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet, basename='product')

urlpatterns = router.urls + [
    path('products/<slug:product_slug>/images/', 
         ProductImageViewSet.as_view({'get': 'list', 'post': 'create'}), 
         name='product-images'),
    path('products/<slug:product_slug>/images/<int:pk>/', 
         ProductImageViewSet.as_view({'delete': 'destroy', 'put': 'update'}), 
         name='product-image-detail'),
]
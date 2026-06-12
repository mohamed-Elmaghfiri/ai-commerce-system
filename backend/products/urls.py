from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import CategoryViewSet, ProductViewSet, ProductImageViewSet, ImageSearchView, SmartSearchView, GetNumberWishlistOfProductView

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet, basename='product')

urlpatterns = [
    path("search-by-image/", ImageSearchView.as_view(), name="search-by-image"), 
      path('search/', SmartSearchView.as_view(), name='smart-search'),
      path('products/<int:product_id>/wishlist/count/', GetNumberWishlistOfProductView.as_view(), name='wishlist-count'),
          
] + router.urls + [
    path('products/<slug:product_slug>/images/', 
         ProductImageViewSet.as_view({'get': 'list', 'post': 'create'}), 
         name='product-images'),
    path('products/<slug:product_slug>/images/<int:pk>/', 
         ProductImageViewSet.as_view({'delete': 'destroy', 'put': 'update'}), 
         name='product-image-detail'),
]
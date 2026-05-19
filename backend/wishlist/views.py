from rest_framework.viewsets import ModelViewSet
from .models import Wishlist
from .serializers import WishlistSerializer


class WishlistViewSet(ModelViewSet):
    serializer_class = WishlistSerializer

    # def get_queryset(self):
    #     return Wishlist.objects.filter(user=self.request.user)
    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user).select_related('product')

    def perform_create(self, serializer):
        product_id = self.request.data.get('product')

        serializer.save(
            user=self.request.user,
            product_id=product_id
    )

# Create your views here.

# Create your views here.

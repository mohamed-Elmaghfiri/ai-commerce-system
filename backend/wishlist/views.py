from rest_framework.viewsets import ModelViewSet
from .models import Wishlist
from .serializers import WishlistSerializer


class WishlistViewSet(ModelViewSet):
    serializer_class = WishlistSerializer

    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
# Create your views here.

# Create your views here.

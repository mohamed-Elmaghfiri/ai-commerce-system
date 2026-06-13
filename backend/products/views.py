from regex import search

from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly , IsAdminUser
from .models import Category, Product , ProductImage
from .serializers import CategorySerializer, ProductSerializer, ProductListSerializer,ProductImageSerializer
from rest_framework.parsers import MultiPartParser, FormParser
from .permissions import IsAdminOrReadOnly
from rest_framework.authentication import BasicAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from .image_search import ImageSearchEngine
from .models import Product
from .serializers import ProductSerializer
from rest_framework.permissions import AllowAny
from products.models import Product
from products.services.smart_search_service import SmartSearchService
from wishlist.models import Wishlist
from orders.models import OrderItem


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'


class ProductViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'

    def get_queryset(self):
        queryset = Product.objects.select_related('category')
        category = self.request.query_params.get('category')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        search = self.request.query_params.get('search')
        ordering = self.request.query_params.get('ordering')

        if category:
            queryset = queryset.filter(category__slug=category)
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        if search:
            queryset = queryset.filter(name__icontains=search)
        if ordering in ['price', '-price', 'created_at', '-created_at']:
            queryset = queryset.order_by(ordering)

        return queryset

    def get_serializer_class(self):
        if self.action == 'list':
            return ProductListSerializer
        return ProductSerializer
    
class GetNumberWishlistOfProductView(APIView):
    permission_classes = [IsAdminOrReadOnly]
    
    def get(self, request, product_id):
        wishlist_count = Wishlist.objects.filter(product_id=product_id).count()
        order_count = OrderItem.objects.filter(product_id=product_id).count()
        return Response(
            {"wishlist_count": wishlist_count, "order_count": order_count},
            status=status.HTTP_200_OK
        )

class ProductImageViewSet(viewsets.ModelViewSet):
    serializer_class = ProductImageSerializer
    permission_classes = [IsAdminOrReadOnly]
    parser_classes = [MultiPartParser, FormParser] 
    serializer_class   = ProductImageSerializer

    def get_queryset(self):
        return ProductImage.objects.filter(product__slug=self.kwargs['product_slug'])

    def perform_create(self, serializer):
        product = Product.objects.get(slug=self.kwargs['product_slug'])
        serializer.save(product=product)
    def get_serializer_context(self):
        return {'request': self.request}
    
  
class ImageSearchView(APIView):
    """
    POST /api/products/search-by-image/
    Upload an image to find visually similar products.
    """
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request, *args, **kwargs):
        image_file = request.FILES.get("image")

        if not image_file:
            return Response(
                {"error": "No image provided. Send a file with key 'image'."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            engine = ImageSearchEngine.get_instance()
            query_image = engine.load_image_from_upload(image_file)

            # Get top_k from query params, default to 5
            top_k = int(request.query_params.get("top_k", 5))

            # Only search among active products that have images
            # products = Product.objects.filter(is_active=True).exclude(image="")
            products = Product.objects.filter(
    is_active=True,
    image__isnull=False
).exclude(image__isnull=True).exclude(image="")
            print("Products count:", products.count())

            results = engine.find_similar_products(query_image, products, top_k=top_k)
            print("Results count:", len(results))

            # Serialize results
            output = []
            for result in results:
                product_data = ProductSerializer(
                    result["product"],
                    context={"request": request}
                ).data
                product_data["similarity_score"] = round(result["score"], 4)
                output.append(product_data)
            print("\n===== IMAGE SEARCH RESULTS =====")

            for result in results:
                print(
                    f"{result['product'].name} -> "
                    f"Similarity score: {result['score']:.4f}"
                )

            print("===============================\n")
                            

            return Response({"results": output}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
# class SmartSearchView(APIView):
#     permission_classes = [AllowAny]
#     def get(self, request):
#         query = request.GET.get("q")

#         results = smart-search(query)

#         serializer = ProductSerializer(results, many=True)

#         return Response(serializer.data)

class SmartSearchView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        query = request.GET.get("q", "")

        service = SmartSearchService()
        query_embedding = service.generate_embedding(query)

        # STEP 1: FILTER DATABASE FIRST
        products = Product.objects.filter(
            name__icontains=query
        ) | Product.objects.filter(
            category__name__icontains=query
        )

        results = []

        # fallback if filter returns nothing
        if not products.exists():
            products = Product.objects.exclude(text_embedding__isnull=True)

        # STEP 2: semantic ranking
        for product in products:
            if not product.text_embedding:
                continue

            score = service.similarity(
                query_embedding,
                product.text_embedding
            )

            if score < 0.35:
                continue

            # Print similarity score in terminal
            print(f"{query} -> {product.name} : {score:.3f}")

            results.append({
                "id": product.id,
                "name": product.name,
                "slug": product.slug,
                "image": request.build_absolute_uri(product.image.url) if product.image else None,
                "score": score
            })

        # sort best results
        results = sorted(results, key=lambda x: x["score"], reverse=True)

        return Response(results)


class ProductWishlistCountView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, product_id):
        try:
            from wishlist.models import Wishlist
            from orders.models import OrderItem
            from django.db.models import Sum

            wishlist_count = Wishlist.objects.filter(product_id=product_id).count()
            
            order_sum = OrderItem.objects.filter(product_id=product_id).aggregate(total=Sum('quantity'))['total']
            order_count = order_sum if order_sum is not None else 0

            return Response({
                'wishlist_count': wishlist_count,
                'order_count': order_count
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

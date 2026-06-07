from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ReviewViewSet, MyReviewsView

router = DefaultRouter()
router.register(r'reviews', ReviewViewSet, basename='review')

urlpatterns = [
    path('', include(router.urls)),
    path('my-reviews/', MyReviewsView.as_view(), name='my-reviews'),
]
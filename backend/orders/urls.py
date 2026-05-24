from django.urls import path
from .views import PlaceOrderView, OrderListView, OrderDetailView, CancelOrderView

urlpatterns = [
    path('orders/',           OrderListView.as_view(),   name='order-list'),
    path('orders/place/',     PlaceOrderView.as_view(),  name='order-place'),
    path('orders/<int:pk>/',  OrderDetailView.as_view(), name='order-detail'),
    path('orders/<int:pk>/cancel/', CancelOrderView.as_view(), name='order-cancel'),
]
from django.urls import path
from .views import recommended_products

urlpatterns = [
    path('recommendations/', recommended_products,),
]
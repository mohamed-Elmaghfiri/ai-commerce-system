from django.urls import path
from .views import dashboard_stats, users_list, manage_user

urlpatterns = [
    path('dashboard/', dashboard_stats),
    path('dashboard/users/', users_list),
    path('dashboard/users/<int:pk>/', manage_user),
]


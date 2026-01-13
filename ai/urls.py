from django.urls import path
from .  import views

urlpatterns = [
    path('improve/', views.improve_text, name='improve_text'),
    path('get-text/', views.get_selected_text, name='get_text'),
    path('test/', views.test_api, name='test_api'),  # Add this line
]

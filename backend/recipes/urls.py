from django.urls import path
from . import views

urlpatterns = [
    path('recipes/', views.recipe_list, name='recipe-list'),
    path('recipes/<int:recipe_id>/', views.recipe_detail, name='recipe-detail'),
    path('saved-recipes/', views.save_recipe, name='save-recipe'),
    path('saved-recipes/list/', views.get_saved_recipes, name='get-saved-recipes'),
    path('saved-recipes/delete/', views.delete_saved_recipe, name='delete-saved-recipe'),
]


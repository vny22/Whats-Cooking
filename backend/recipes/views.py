import requests
import uuid

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .services import (
    find_recipes_by_ingredients,
    get_recipe_information,
    format_recipe_details,
    format_recipe_search
)
from .models import SavedRecipe

@api_view(['GET'])
def recipe_list(request):

    ingredients = request.GET.get('ingredients', '')

    if not ingredients.strip():
        return Response(
            {"error": "Please provide ingredients."},
            status=status.HTTP_400_BAD_REQUEST
        )

    ingredient_list = [
        ingredient.strip()
        for ingredient in ingredients.split(',')
        if ingredient.strip()
    ]

    if not ingredient_list:
        return Response(
            {"error": "Please provide valid ingredients."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        recipes = find_recipes_by_ingredients(ingredient_list)
        
        formatted_recipes = format_recipe_search(recipes)
        
        return Response(formatted_recipes, status=status.HTTP_200_OK)

    except requests.exceptions.HTTPError as error:

        response = error.response
        error_code = response.status_code if response is not None else None

        if error_code in (401, 403):
            message = "Recipe service authentication failed."

        elif error_code == 402:
            message = "Daily recipe search quota exhausted. Please try again later."

        elif error_code == 429:
            message = "Too many requests. Please wait before trying again."

        else:
            message = "The recipe service is temporarily unavailable."

        return Response(
            {"error": message},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

    except requests.exceptions.Timeout:
        return Response(
            {"error": "The recipe service took too long to respond."},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )

    except requests.exceptions.ConnectionError:
        return Response(
            {"error": "Unable to connect to the recipe service. Check your internet connection."},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

    except requests.exceptions.RequestException:
        return Response(
            {"error": "Something went wrong while fetching recipes."},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )


@api_view(['GET'])
def recipe_detail(request, recipe_id):

    try:
        recipe = get_recipe_information(recipe_id)
        
        formatted_recipe = format_recipe_details(recipe)
        
        return Response(formatted_recipe, status=status.HTTP_200_OK)

    except requests.exceptions.HTTPError as error:

        response = error.response
        error_code = response.status_code if response is not None else None

        if error_code == 404:
            return Response(
                {"error": "Recipe not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if error_code == 402:
            message = "Daily recipe search quota exhausted."
        else:
            message = "Unable to fetch recipe details."

        return Response(
            {"error": message},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )

    except requests.exceptions.Timeout:
        return Response(
            {"error": "Recipe service timed out."},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )

    except requests.exceptions.RequestException:
        return Response(
            {"error": "Unable to connect to the recipe service."},
            status=status.HTTP_503_SERVICE_UNAVAILABLE
        )
        
@api_view(['POST'])
def save_recipe(request):

    guest_id = request.data.get('guest_id')
    source = request.data.get('source')
    recipe_id = request.data.get('recipe_id')
    title = request.data.get('title')
    image_url = request.data.get('image_url')

    # Validate guest ID
    try:
        guest_id = uuid.UUID(str(guest_id))
    except (ValueError, TypeError, AttributeError):
        return Response(
            {"error": "Invalid guest ID."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Validate recipe information
    if source not in ['spoonacular', 'local']:
        return Response(
            {"error": "Invalid recipe source."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not recipe_id or not title:
        return Response(
            {"error": "Recipe ID and title are required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Create the saved recipe if it doesn't already exist
    saved_recipe, created = SavedRecipe.objects.get_or_create(
        guest_id=guest_id,
        source=source,
        recipe_id=str(recipe_id),
        defaults={
            'title': title,
            'image_url': image_url
        }
    )

    if created:
        return Response(
            {"message": "Recipe saved successfully."},
            status=status.HTTP_201_CREATED
        )

    return Response(
        {"message": "Recipe is already saved."},
        status=status.HTTP_200_OK
    )

@api_view(['GET'])
def get_saved_recipes(request):

    guest_id = request.GET.get('guest_id')

    # Validate guest ID
    try:
        guest_id = uuid.UUID(str(guest_id))
    except (ValueError, TypeError, AttributeError):
        return Response(
            {"error": "Invalid guest ID."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Retrieve recipes belonging to this guest
    saved_recipes = SavedRecipe.objects.filter(
        guest_id=guest_id
    ).order_by('-created_at')

    # Convert database records into JSON-friendly data
    recipes = [
        {
            "recipe_id": recipe.recipe_id,
            "source": recipe.source,
            "title": recipe.title,
            "image_url": recipe.image_url
        }
        for recipe in saved_recipes
    ]

    return Response(recipes, status=status.HTTP_200_OK)

@api_view(['DELETE'])
def delete_saved_recipe(request):

    guest_id = request.data.get('guest_id')
    source = request.data.get('source')
    recipe_id = request.data.get('recipe_id')

    # Validate guest ID
    try:
        guest_id = uuid.UUID(str(guest_id))
    except (ValueError, TypeError, AttributeError):
        return Response(
            {"error": "Invalid guest ID."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if source not in ['spoonacular', 'local'] or not recipe_id:
        return Response(
            {"error": "Valid recipe source and ID are required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Find the recipe belonging to this guest
    saved_recipe = SavedRecipe.objects.filter(
        guest_id=guest_id,
        source=source,
        recipe_id=str(recipe_id)
    ).first()

    if saved_recipe is None:
        return Response(
            {"error": "Saved recipe not found."},
            status=status.HTTP_404_NOT_FOUND
        )

    saved_recipe.delete()

    return Response(
        {"message": "Recipe removed successfully."},
        status=status.HTTP_200_OK
    )

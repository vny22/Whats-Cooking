import requests
from django.conf import settings


SPOONACULAR_BASE_URL = "https://api.spoonacular.com"


def find_recipes_by_ingredients(ingredients, number=10):

    url = f"{SPOONACULAR_BASE_URL}/recipes/findByIngredients"

    params = {
        "apiKey": settings.SPOONACULAR_API_KEY,
        "ingredients": ",".join(ingredients),
        "number": number,
        "ranking": 1,
        "ignorePantry": True
    }

    response = requests.get(url, params=params, timeout=15)

    response.raise_for_status()

    return response.json()

def get_recipe_information(recipe_id):

    url = f"{SPOONACULAR_BASE_URL}/recipes/{recipe_id}/information"

    params = {
        "apiKey": settings.SPOONACULAR_API_KEY,
        "includeNutrition": True
    }

    response = requests.get(url, params=params, timeout=15)

    response.raise_for_status()

    return response.json()

def format_recipe_details(recipe):

    return {
        "id": recipe.get("id"),
        "title": recipe.get("title"),
        "image": recipe.get("image"),
        "cookingTime": recipe.get("readyInMinutes"),
        "servings": recipe.get("servings"),

        "ingredients": [
            {
                "name": ingredient.get("name"),
                "amount": ingredient.get("amount"),
                "unit": ingredient.get("unit"),
                "original": ingredient.get("original")
            }
            for ingredient in recipe.get("extendedIngredients", [])
        ],

        "instructions": recipe.get("instructions"),

        "nutrition": {
            "calories": next(
                (
                    nutrient.get("amount")
                    for nutrient in recipe.get("nutrition", {}).get("nutrients", [])
                    if nutrient.get("name") == "Calories"
                ),
                None
            ),
            "protein": next(
                (
                    nutrient.get("amount")
                    for nutrient in recipe.get("nutrition", {}).get("nutrients", [])
                    if nutrient.get("name") == "Protein"
                ),
                None
            ),
            "carbs": next(
                (
                    nutrient.get("amount")
                    for nutrient in recipe.get("nutrition", {}).get("nutrients", [])
                    if nutrient.get("name") == "Carbohydrates"
                ),
                None
            ),
            "fat": next(
                (
                    nutrient.get("amount")
                    for nutrient in recipe.get("nutrition", {}).get("nutrients", [])
                    if nutrient.get("name") == "Fat"
                ),
                None
            )
        }
    }

def format_recipe_search(recipes):

    formatted_recipes = []

    for recipe in recipes:
        formatted_recipes.append({
            "id": recipe.get("id"),
            "title": recipe.get("title"),
            "image": recipe.get("image"),

            "usedIngredients": [
                ingredient.get("name")
                for ingredient in recipe.get("usedIngredients", [])
            ],

            "missedIngredients": [
                ingredient.get("name")
                for ingredient in recipe.get("missedIngredients", [])
            ]
        })

    return formatted_recipes

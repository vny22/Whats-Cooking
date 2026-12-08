from django.db import models
import uuid

class Recipe(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    cooking_time = models.PositiveIntegerField()
    difficulty = models.CharField(max_length=20)
    instructions = models.TextField()
    image_url = models.URLField(blank=True, null=True)
    ingredients = models.ManyToManyField('Ingredient', related_name='recipes', blank=True)

    # Nutritional information (per serving)
    calories = models.PositiveIntegerField()
    protein = models.DecimalField(max_digits=6, decimal_places=2)
    carbs = models.DecimalField(max_digits=6, decimal_places=2)
    fat = models.DecimalField(max_digits=6, decimal_places=2)

    def __str__(self):
        return self.name

class Ingredient(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50)

    def __str__(self):
        return self.name

class SavedRecipe(models.Model):
    SOURCE_CHOICES = [
        ('spoonacular', 'Spoonacular'),
        ('local', 'Local'),
    ]

    guest_id = models.UUIDField()
    source = models.CharField(
        max_length=20,
        choices=SOURCE_CHOICES
    )
    recipe_id = models.CharField(max_length=50)
    title = models.CharField(max_length=200)
    image_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['guest_id', 'source', 'recipe_id'],
                name='unique_guest_saved_recipe'
            )
        ]

    def __str__(self):
        return self.title

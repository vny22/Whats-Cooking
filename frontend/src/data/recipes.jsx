import curryImage from '../assets/recipes/tomato-potato-curry.png'
import sandwichImage from '../assets/recipes/vegetable-sandwich.png'
import potatoesImage from '../assets/recipes/masala-potatoes.png'
import soupImage from '../assets/recipes/tomato-soup.png'

const recipes = [
  {
    name: 'Tomato Potato Curry',
    description: 'A comforting, flavourful curry with tender potatoes and fresh tomatoes.',
    time: '30 minutes',
    cookingTime: 30,
    servings: 2,
    image: curryImage,

    ingredients: ['tomato', 'potato', 'onion', 'oil'],

    detailedIngredients: [
      { original: '2 medium potatoes, peeled and diced' },
      { original: '2 medium tomatoes, finely chopped' },
      { original: '1 medium onion, finely chopped' },
      { original: '1 tablespoon cooking oil' },
      { original: '1/2 teaspoon cumin seeds' },
      { original: '1/2 teaspoon turmeric powder' },
      { original: '1 teaspoon coriander powder' },
      { original: 'Salt to taste' },
      { original: '1 cup water' },
      { original: 'Fresh coriander for garnishing' }
    ],

    instructions: [
      'Heat oil in a pan. Add cumin seeds and let them sizzle.',
      'Add chopped onions and sauté until they turn golden.',
      'Add chopped tomatoes, turmeric, coriander powder and salt. Cook until the tomatoes soften.',
      'Add diced potatoes and mix until they are coated with the masala.',
      'Pour in water, cover the pan and cook for 15–20 minutes until the potatoes become tender.',
      'Garnish with fresh coriander and serve hot with rice or roti.'
    ],

    nutrition: {
      calories: 230,
      protein: 5,
      carbs: 39,
      fat: 7
    }
  },

  {
    name: 'Vegetable Sandwich',
    description: 'A crispy, cheesy sandwich packed with fresh vegetables.',
    time: '15 minutes',
    cookingTime: 15,
    servings: 2,
    image: sandwichImage,

    ingredients: ['bread', 'tomato', 'onion', 'cheese'],

    detailedIngredients: [
      { original: '4 slices of bread' },
      { original: '1 small tomato, thinly sliced' },
      { original: '1 small onion, thinly sliced' },
      { original: '2 cheese slices' },
      { original: '1 tablespoon butter' },
      { original: '1/2 small capsicum, thinly sliced' },
      { original: 'Salt and black pepper to taste' },
      { original: '1/4 teaspoon oregano' }
    ],

    instructions: [
      'Spread a little butter on one side of each bread slice.',
      'Arrange tomato, onion and capsicum on two slices.',
      'Add cheese, salt, black pepper and oregano.',
      'Cover with the remaining bread slices, keeping the buttered side outside.',
      'Heat a pan and toast the sandwiches on medium heat until golden and crispy on both sides.',
      'Cut diagonally and serve warm.'
    ],

    nutrition: {
      calories: 310,
      protein: 12,
      carbs: 35,
      fat: 14
    }
  },

  {
    name: 'Masala Potatoes',
    description: 'Golden potatoes tossed in aromatic Indian spices.',
    time: '25 minutes',
    cookingTime: 25,
    servings: 2,
    image: potatoesImage,

    ingredients: ['potato', 'oil', 'salt', 'spices'],

    detailedIngredients: [
      { original: '3 medium potatoes, boiled and cubed' },
      { original: '1 tablespoon cooking oil' },
      { original: '1/2 teaspoon cumin seeds' },
      { original: '1/2 teaspoon turmeric powder' },
      { original: '1 teaspoon red chilli powder' },
      { original: '1 teaspoon coriander powder' },
      { original: '1/2 teaspoon garam masala' },
      { original: 'Salt to taste' },
      { original: '1 teaspoon lemon juice' },
      { original: 'Fresh coriander for garnishing' }
    ],

    instructions: [
      'Boil the potatoes until just tender. Peel and cut them into cubes.',
      'Heat oil in a pan and add cumin seeds.',
      'Add turmeric, red chilli powder and coriander powder. Stir briefly.',
      'Add the potato cubes and gently toss until evenly coated with the spices.',
      'Cook on medium heat for 8–10 minutes, turning occasionally until the potatoes become golden and slightly crispy.',
      'Sprinkle garam masala, salt and lemon juice.',
      'Garnish with fresh coriander and serve hot.'
    ],

    nutrition: {
      calories: 260,
      protein: 5,
      carbs: 42,
      fat: 9
    }
  },

  {
    name: 'Tomato Soup',
    description: 'A warm and creamy tomato soup with a hint of garlic.',
    time: '20 minutes',
    cookingTime: 20,
    servings: 2,
    image: soupImage,

    ingredients: ['tomato', 'onion', 'garlic', 'butter'],

    detailedIngredients: [
      { original: '4 medium ripe tomatoes, chopped' },
      { original: '1 small onion, chopped' },
      { original: '2 garlic cloves, minced' },
      { original: '1 tablespoon butter' },
      { original: '1 cup water or vegetable stock' },
      { original: '2 tablespoons fresh cream' },
      { original: 'Salt to taste' },
      { original: '1/4 teaspoon black pepper' },
      { original: '1/2 teaspoon sugar (optional)' }
    ],

    instructions: [
      'Melt butter in a saucepan over medium heat.',
      'Add chopped onions and garlic. Sauté until fragrant and translucent.',
      'Add chopped tomatoes, salt and sugar. Cook for 5–7 minutes until the tomatoes soften.',
      'Add water or vegetable stock and simmer for another 5 minutes.',
      'Allow the mixture to cool slightly, then blend until smooth.',
      'Strain the soup if you prefer a smoother texture.',
      'Return it to the saucepan, stir in cream and black pepper, and heat gently.',
      'Serve warm with toasted bread or croutons.'
    ],

    nutrition: {
      calories: 145,
      protein: 3,
      carbs: 14,
      fat: 9
    }
  }
]

export default recipes

# What's Cooking? 🍳

**What's Cooking?** is a full-stack recipe discovery application that helps users find recipes based on the ingredients they already have.

Instead of wondering what to cook, users can enter available ingredients, discover matching recipes, explore cooking instructions, and save their favourite recipes for later.

## 🌐 Live Demo

**[Visit What's Cooking?](https://whats-cooking-ten.vercel.app/)**

## Features

- **Ingredient-Based Recipe Search:** Find recipes using ingredients available in your kitchen.
- **Recipe Discovery:** Explore a collection of locally stored sample recipes.
- **Recipe Details:** View ingredients, cooking instructions, preparation time, servings, and nutritional information.
- **Save Favourite Recipes:** Save and remove recipes from your personal saved list.
- **Persistent Storage:** Saved recipes remain available even after refreshing the application.
- **Responsive Design:** Enjoy the application across desktop and mobile devices.
- **Error Handling:** Clear feedback for loading issues and unsuccessful requests.

## Screenshots

<img width="958" height="496" alt="image" src="https://github.com/user-attachments/assets/0c8a8d3f-6c34-46e3-a6cf-08cadd1ca25d" />

<img width="946" height="498" alt="image" src="https://github.com/user-attachments/assets/362c50c8-de41-499d-8f52-ddbdad3fc6ae" />

<img width="947" height="499" alt="image" src="https://github.com/user-attachments/assets/c00219eb-5760-45af-8f18-cf8ffc91386a" />


## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| JavaScript | Application logic |
| Vite | Frontend build tool |
| CSS | Styling and responsive design |
| Python | Backend programming language |
| Django | Backend framework |
| Django REST Framework | REST API development |
| TiDB Cloud | Cloud database |
| Spoonacular API | External recipe data |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Project Structure

```text
whats-cooking/
│
├── backend/
│   ├── config/
│   ├── recipes/
│   └── manage.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## API Integration

What's Cooking? uses the [Spoonacular API](https://spoonacular.com/food-api) to retrieve recipe information based on user-provided ingredients.

The Django backend communicates with the external API and provides the frontend with the required recipe data through REST endpoints.

## Recipe Data Attribution

External recipe data is provided by [Spoonacular](https://spoonacular.com/food-api).

## Future Scope

-**Dietary Categorisation:** Introduce filters to categorize recipes into vegetarian and non-vegetarian options, making it easier for users to find recipes based on their dietary preferences.
- User authentication and individual accounts.
- Advanced recipe filtering.
- More personalised recipe recommendations.
- Additional cooking and meal-planning features.

  
---

## Author

**Vanya Srivastava**

B.Tech Computer Science and Engineering

[GitHub](https://github.com/vny22)

---

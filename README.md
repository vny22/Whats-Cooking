
# What's Cooking?

**What's Cooking?** is a full-stack recipe discovery application that helps users find recipes based on the ingredients they already have.

Instead of wondering what to cook, users can enter available ingredients, discover matching recipes, explore cooking instructions, and save their favourite recipes for later.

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
| CSS | Styling and responsive design |
| Django | Backend |
| Django REST Framework | REST API development |
| MySQL | Database |
| Spoonacular API | External recipe data |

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

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/vny22/Whats-Cooking.git
cd Whats-Cooking
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
pip install django djangorestframework django-cors-headers PyMySQL python-dotenv requests
```

### 3. Environment Variables

Create a `.env` file inside the `backend` directory using the root `.env.example` file as a template.

The environment file contains the configuration required for:

- Django secret key
- MySQL database credentials
- Spoonacular API key

Fill in your own credentials. 

### 4. Database Setup

Make sure MySQL is installed and running.

Create a database named:

```sql
CREATE DATABASE whats_cooking;
```

Configure your database credentials in the backend `.env` file.

Run the migrations:

```bash
python manage.py migrate
```

### 5. Start the Backend Server

```bash
python manage.py runserver
```

The backend will run at:

`http://127.0.0.1:8000/`

### 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## API Integration

What's Cooking? uses the [Spoonacular API](https://spoonacular.com/food-api) to retrieve recipe information based on user-provided ingredients.

The Django backend communicates with the external API and provides the frontend with the required recipe data through REST endpoints.

## Recipe Data Attribution

External recipe data is provided by [Spoonacular](https://spoonacular.com/food-api).

## Future Scope

- User authentication and individual accounts
- Advanced recipe filtering
- More personalised recipe recommendations
- Additional cooking and meal-planning features

---

## Author

**Vanya Srivastava**

B.Tech Computer Science and Engineering

[GitHub](https://github.com/vny22)

---

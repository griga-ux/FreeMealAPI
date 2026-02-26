const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const mealsContainer = document.getElementById("mealsContainer");

async function fetchMeals() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        mealsContainer.innerHTML = "Please enter a meal name.";
        return;
    }

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`);
        const data = await response.json();

        mealsContainer.innerHTML = "";

        if (!data.meals) {
            mealsContainer.innerHTML = "No meals found.";
            return;
        }

        for (let i = 0; i < data.meals.length; i++) {

            const meal = data.meals[i];

            const mealCard = document.createElement("div");
            mealCard.className = "meal-card";

            mealCard.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <p>Category: ${meal.strCategory}</p>
                <p>Area: ${meal.strArea}</p>
            `;

            mealsContainer.appendChild(mealCard);
        }

    } catch (error) {
        mealsContainer.innerHTML = "Error loading meals.";
    }
}

searchBtn.onclick = fetchMeals;

const API = "https://www.themealdb.com/api/json/v1/1/search.php";

const loadMeals = (url) => {
    fetch(url)
        .then((res) => {
            if (!res.ok) throw new Error("Network response was not ok.");
            return res.json();
        })
        .then((data) => {
            showMeals(data.meals);
        })
        .catch((err) => {
            console.log("Fetching Failed :", err.message);
        });
};

const showMeals = (meals) => {
    meals.forEach((meal) => {
        const mealContainer = document.getElementById("meal-container");

        const div = document.createElement("div");
        div.className = "col-md-6 col-lg-4";
        div.innerHTML = `
    <div class="card mt-3 shadow">
      <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
      <div class="card-body">
        <h5 class="card-title fw-bold">${meal.strMeal}</h5>
        <p class="card-text">
        <span class="tags">${meal.strCategory}</span>
        <span class="tags">${meal.strCountry}</span>
        </p>
        <p class="card-text text-secondary">${meal.strInstructions.slice(0, 30)}...</p>
        <button type="button" class="btn add-btn btn-sm">Add to plan</button>
        <button type="button" class="btn details-btn btn-sm">Details</button>
      </div>
    </div>
    `;
        div.querySelector(".add-btn").addEventListener("click", (e) => {
            addMeal(meal);
        });
        
        mealContainer.append(div);
    });
};

const addMeal = (meal) => {
    const mealPlan = document.getElementById("meal-plan");
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = `
                  <div class="added-meal d-flex gap-2 align-items-center">
                    <img class="rounded-circle group-image" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h6>${meal.strMeal}</h6>
                  </div>
                  <button class="btn-close remove" type="button"></button>
  `;
    mealPlan.addEventListener("click", (e) =>{
        if(e.target.classList.contains("remove")){
            e.target.closest("li").remove();
        }
    });
    mealPlan.append(li);
};

loadMeals(API + "?s=chicken");

const API = "https://www.themealdb.com/api/json/v1/1/search.php";

let mealCount = 0;
const maxMeal = 5;
document.getElementById("max-meal").textContent = maxMeal;

const search = () => {
  const text = document.getElementById("search").value.trim();
  if (text === "") {
    loadMeals(API + "?s=chicken");
  } else if (text.length === 1) {
    loadMeals(API + "?f=" + text);
  } else {
    loadMeals(API + "?s=" + text);
  }
};
document.getElementById("button-addon1").addEventListener("click", search);
document.getElementById("button-addon1").addEventListener("keydown", (e) => {
  if (e.key === "Enter") search();
});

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
  const mealContainer = document.getElementById("meal-container");
  const notFound = document.getElementById("not-found");
  mealContainer.innerHTML = "";
  if (!Array.isArray(meals)) {
    notFound.classList.remove("d-none");
    return;
  }
  notFound.classList.add("d-none");
  meals.forEach((meal) => {
    const div = document.createElement("div");
    div.className = "mt-3 col-md-6 col-lg-4";
    div.innerHTML = `
    <div class="card h-100 shadow">
      <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title fw-bold">${meal.strMeal}</h5>
        <p class="card-text">
        <span class="tags">${meal.strCategory}</span>
        <span class="tags">${meal.strCountry}</span>
        </p>
        <p class="card-text text-secondary">${meal.strInstructions.slice(0, 30)}...</p>
        <div class="btns mt-auto">
        <button type="button" class="btn add-btn btn-sm">Add to plan</button>
        <button type="button" class="btn details-btn btn-sm" data-bs-toggle="modal" data-bs-target="#details-modal">Details</button>
        </div>
      </div>
    </div>
    `;

    div.querySelector(".add-btn").addEventListener("click", (e) => {
      if (mealCount === maxMeal) {
        alert("You already selected maximum meals.");
        return;
      }
      e.target.textContent = "Added";
      e.target.disabled = true;
      addMeal(meal, e.target);
    });
    div
      .querySelector(".details-btn")
      .addEventListener("click", () => mealDetails(meal));
    mealContainer.append(div);
  });
};

// adding meal to the plan

const addMeal = (meal, addBtn) => {
  mealCount++;
  document.getElementById("selected-meal").textContent = `${mealCount}`;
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
  mealPlan.append(li);

  li.querySelector(".remove").addEventListener("click", () => {
    addBtn.disabled = false;
    addBtn.textContent = "Add to plan";
  });
};

// removing meal from plan

document.getElementById("meal-plan").addEventListener("click", (e) => {
  if (e.target.classList.contains("remove")) {
    e.target.closest("li").remove();
    mealCount--;
    document.getElementById("selected-meal").textContent = `${mealCount}`;
  }
});

const mealDetails = (meal) => {
  document.getElementById("exampleModalLabel").textContent = `${meal.strMeal}`;
  document.getElementById("modal-body").innerHTML = `
  <img src="${meal.strMealThumb}" class="img-fluid rounded mb-3" alt="${meal.strMeal}">
    <p><b>Category:</b> ${meal.strCategory}</p>
    <p><b>Area:</b> ${meal.strArea}</p>
    <p><b>Country:</b> ${meal.strCountry}</p>
    <p><b>Ingredient 1:</b> ${meal.strIngredient1}</p>
    <p><b>Ingredient 2:</b> ${meal.strIngredient2}</p>
    <p><b>Instructions:</b> ${meal.strInstructions}</p>
  `;
};

loadMeals(API + "?s=chicken");

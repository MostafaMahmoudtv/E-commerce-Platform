// home.js
import { createProductCard } from "./productCard.js";

// Globals
let currentPage = 1;
let currentType = "pizza"; // default
const recipesPerPage = 6;
let allRecipes = [];
const isAdmin = true;

// DOM Elements
const grid = document.getElementById("productGrid");
const paginationBtns = document.querySelectorAll(".pagination__btn");
const categoryFilters = document.getElementById("categoryFilters");

// Supported Categories
const categories = ["Pizza", "Pasta", "Salad", "Beef"];

// Render category filters dynamically
function renderCategoryFilters() {
  for (const category of categories) {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" value="${category.toLowerCase()}" ${
      category.toLowerCase() === currentType ? "checked" : ""
    } /> ${category}
    `;
    categoryFilters.appendChild(label);
  }

  categoryFilters.addEventListener("change", (e) => {
    if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
      const selected = Array.from(
        categoryFilters.querySelectorAll("input:checked")
      ).map((input) => input.value);

      currentType = selected[0] || "pizza"; // Pick first selected or fallback
      getData(currentType);
    }
  });
}

// Fetch recipe data via XMLHttpRequest
function getData(type) {
  currentType = type;
  grid.innerHTML = "";
  allRecipes = [];

  const xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://forkify-api.herokuapp.com/api/v2/recipes?search=${type}`
  );
  xhr.onload = function () {
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.responseText);
      allRecipes = response.data.recipes;
      currentPage = 1;
      updatePagination();
      displayPage(currentPage);
    } else {
      grid.innerHTML = "<p class='error'>Error loading recipes.</p>";
    }
  };
  xhr.onerror = function () {
    grid.innerHTML = "<p class='error'>Request failed.</p>";
  };
  xhr.send();
}

// Display paginated recipe cards
function displayPage(page) {
  grid.innerHTML = "";
  const start = (page - 1) * recipesPerPage;
  const end = start + recipesPerPage;
  const recipes = allRecipes.slice(start, end);

  for (const recipe of recipes) {
    const card = createProductCard(recipe, isAdmin);
    grid.appendChild(card);
  }
}

// Pagination logic
for (const btn of paginationBtns) {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    const maxPages = Math.ceil(allRecipes.length / recipesPerPage);

    if (page === "prev" && currentPage > 1) {
      currentPage--;
    } else if (page === "next" && currentPage < maxPages) {
      currentPage++;
    } else if (!isNaN(page)) {
      currentPage = +page;
    }

    updatePagination();
    displayPage(currentPage);
  });
}

// Highlight active page
function updatePagination() {
  for (const btn of paginationBtns) {
    btn.classList.remove("pagination__btn--active");
    if (btn.dataset.page == currentPage) {
      btn.classList.add("pagination__btn--active");
    }
  }
}

// 🚀 Init
renderCategoryFilters();
getData(currentType);

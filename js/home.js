// home.js
import { createProductCard } from "./productCard.js";
import { renderPagination } from "./pagination.js";
import { startSpinner, stopSpinner } from "./spinner.js";


// Globals
var currentPage = 1;
var currentType = "pizza"; // default
var recipesPerPage = 8;
var allRecipes = [];
let storedUser = JSON.parse(localStorage.getItem("user"));
let isAdmin = storedUser.isAdmin === true;

// DOM Elements
var grid = document.getElementById("productGrid");
var categoryFilters = document.getElementById( "categoryFilters" );


// Supported Categories
var categories = ["Pizza", "Pasta", "Salad", "Beef"];

// Render category filters dynamically
function renderCategoryFilters() {
  for (var category of categories) {
    var label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" value="${category.toLowerCase()}" ${
      category.toLowerCase() === currentType ? "checked" : ""
    } /> ${category}
    `;
    categoryFilters.appendChild(label);
  }
  // Listen for checkbox changes
  categoryFilters.addEventListener("change", applyFilters);
}

//Handle search + category filtering together
function applyFilters() {
  //itirate through checkboxes to get selected categories
  var selectedCategories = Array.from(
    categoryFilters.querySelectorAll("input:checked")
  ).map((input) => input.value);

  currentType = selectedCategories.length ? selectedCategories.join(",") : "pizza";

  // Trigger fetch with combined logic
  getData(currentType);
}

// Fetch recipe data via XMLHttpRequest
function getData(type, query = "") {
  grid.innerHTML = "";
  allRecipes = [];

  startSpinner();

  // check input query length
  var searchTerm = query.length >= 2 ? query : type;

  var xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchTerm}`
  );
  xhr.onload = function () {
    if (xhr.status === 200) {
      var response = JSON.parse(xhr.responseText);
      allRecipes = response.data.recipes;
      currentPage = 1;

      displayPage(currentPage);
    } else {
      document.getElementById("paginationContainer").innerHTML = "";
      grid.innerHTML = "<p class='error'>Error loading recipes.</p>";
      stopSpinner();
    }
  };
  xhr.onerror = function () {
    document.getElementById("paginationContainer").innerHTML = "";
    grid.innerHTML = "<p class='error'>Request failed.</p>";
    stopSpinner();
  };
  xhr.send();
}

// Display paginated recipe cards
function displayPage(page) {
  currentPage = page;

  startSpinner();

  grid.classList.add("fade-out");

  // Wait for animation to finish (150ms)
  setTimeout(() => {
    grid.innerHTML = ""; // Clear old content
    grid.classList.remove( "fade-out" ); // Reset opacity for new content
    
    var start = (page - 1) * recipesPerPage;
    var end = start + recipesPerPage;
    var recipes = allRecipes.slice(start, end);

    for (var recipe of recipes) {
      var card = createProductCard(recipe, isAdmin);
      grid.appendChild(card);
    }
    // Stop spinner after content is loaded
    stopSpinner();

    var totalPages = Math.ceil(allRecipes.length / recipesPerPage);
    if ( totalPages <= 1 ) return;
    
    renderPagination(
      "paginationContainer",
      totalPages,
      currentPage,
      (newPage) => {
        currentPage = newPage;
        displayPage(newPage);
      }
    );
  }, 150); // match CSS transition duration
}

// Initialize filters and fetch data
renderCategoryFilters();
getData(currentType);

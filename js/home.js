// home.js
import { createProductCard } from "./productCard.js";
import { renderPagination } from "./pagination.js";
import { startSpinner, stopSpinner } from "./spinner.js";
import { db, collection, getDocs } from "./firebase-config.js";
import {deleteDoc, doc} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { updateWishlistCounter } from "./firebaseWishlist.js";
import { addToCart, updateCartCounter } from "./firebaseCart.js";

// Globals
var currentPage = 1;
var currentType = "beef"; // default
var recipesPerPage = 8;
var allRecipes = [];
let storedUser = JSON.parse(localStorage.getItem("currentUser"));
let isAdmin = storedUser?.isAdmin === true;

// let storedUser = JSON.parse(localStorage.getItem("currentUser"));

// if (storedUser) {
//   let isAdmin = storedUser.isAdmin === true;

//   if (isAdmin) {
//     console.log("Admin is logged in");
//     // Do admin-only tasks here
//   } else {
//     console.log("Normal user is logged in");
//     // Do user-only tasks here
//   }
// }

// DOM Elements
var grid = document.getElementById("productGrid");
var fetchedCountEl = document.getElementById("fetchedCount");
var totalCountEl = document.getElementById("totalCount");
var categoryFilters = document.getElementById( "categoryFilters" );


// Supported Categories
var categories = ["Beef", "Dessert", "Pizza", "Pasta", "Salad", "Chicken"];//"Pizza","Pasta", "Salad", "Beef", "Chicken", 

// Render category filters dynamically
async function renderCategoryFilters() {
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

  currentType = selectedCategories.length ? selectedCategories : ["pizza"];

  // Trigger fetch with combined logic
  getData(currentType);
}

// Fetch recipe data via XMLHttpRequest
function getData(category) {
  grid.innerHTML = "";
  allRecipes = [];

  startSpinner();

  var colRef = collection(db, "products");

  getDocs(colRef)
    .then(function (snapshot) {
      var total=0
      snapshot.forEach(function (doc) {
        var data = doc.data();
        if (category.includes(data.category.toLowerCase())) {
          data.id = doc.id;
          allRecipes.push(data);
        }
        total++;
      });

      fetchedCountEl.textContent = allRecipes.length;
      totalCountEl.textContent = total;
      currentPage = 1;

      displayPage(currentPage);
    }).catch(function () {
      document.getElementById("paginationContainer").innerHTML = "";
      grid.innerHTML = "<p class='error'>Error loading recipes.</p>";
      stopSpinner();
    });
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

    if (isAdmin) {
      bindAdminActions(); //recipe.id
    }else {
      bindAddToCart();//recipe.id
    }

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
await renderCategoryFilters();
updateWishlistCounter();
getData( currentType );

function bindAdminActions() {
    var deleteButtons = document.querySelectorAll(
      ".product-card__btn--delete"
    );
    for ( var i = 0; i < deleteButtons.length; i++ ) {
      deleteButtons[ i ].addEventListener( "click", function () {
        var id = this.getAttribute( "data-id" );

      // Delete the product using Firebase SDK
      var docRef = doc(db, "products", id);
      deleteDoc(docRef)
        .then(function () {
          alert("Deleted successfully");
          getData(currentType); // refresh data
        })
        .catch(function (error) {
          alert("Delete failed: " + error.message);
        });
      } );
  }

    var updateButtons = document.querySelectorAll(
      ".product-card__btn--update"
    );
    for ( var j = 0; j < updateButtons.length; j++ ) {
      updateButtons[ j ].addEventListener( "click", function () {
      var id = this.getAttribute("data-id");
      window.location.href = `../admin/updateProduct.html?id=${id}`;
      } );
  }
}

// Add to Cart functionality
function bindAddToCart() {
  var addToCartButtons = document.querySelectorAll(
    ".product-card__btn--primary"
  );
  for (var k = 0; k < addToCartButtons.length; k++) {
    addToCartButtons[k].addEventListener("click", async function () {
      const product = {
        id: this.getAttribute("data-id"),
        name: this.getAttribute("data-name"),
        price: parseFloat(this.getAttribute("data-price")),
        image: this.getAttribute("data-image"),
      };

      await addToCart(product);
      await updateCartCounter();

      window.location.href = "/customer/cart.html";
    });
  }
}

async function fetchProductsWithoutCategory() {
  const querySnapshot = await getDocs(collection(db, "products"));
  const productsWithoutCategory = [];

  querySnapshot.forEach((doc) => {
    const data = doc.data();
    if (!data.category) {
      productsWithoutCategory.push({ id: doc.id, ...data });
    }
  });

  console.log(
    "Products with missing/undefined category:",
    productsWithoutCategory
  );
}
// fetchProductsWithoutCategory();
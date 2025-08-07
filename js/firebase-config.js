import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  updateDoc,
  collection,
  getDocs,
  addDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase config
// var firebaseConfig = {
//   apiKey: "AIzaSyBya5BOpLeSwQl5fMxpyxkf_j-5avxYY6U",
//   authDomain: "iti-ecommerceapp.firebaseapp.com",
//   projectId: "iti-ecommerceapp",
//   storageBucket: "iti-ecommerceapp.firebasestorage.app",
//   messagingSenderId: "216043827911",
//   appId: "1:216043827911:web:205694d94ce4fa651984e2",
//   measurementId: "G-61GLJXD5YC",
// };
// const firebaseConfig = {
//   apiKey: "AIzaSyB3DRh_34mRaJMqzsTT6rKOUCfwYr5Vajk",
//   authDomain: "iti-ecommerceapp-31b65.firebaseapp.com",
//   projectId: "iti-ecommerceapp-31b65",
//   storageBucket: "iti-ecommerceapp-31b65.firebasestorage.app",
//   messagingSenderId: "776409788872",
//   appId: "1:776409788872:web:4999febeeac8c8d57d10fd",
//   measurementId: "G-QN3H8XXNDZ",
// };
// const firebaseConfig = {
//   apiKey: "AIzaSyAJeHcaawXAhHRdDp03yTyLJ1kuJsYaxSY",
//   authDomain: "iti-ecommerce-e5e1f.firebaseapp.com",
//   projectId: "iti-ecommerce-e5e1f",
//   storageBucket: "iti-ecommerce-e5e1f.firebasestorage.app",
//   messagingSenderId: "795677307558",
//   appId: "1:795677307558:web:55062d3c7343ac8e0afa67",
//   measurementId: "G-N32WD3CQBG",
// };
const firebaseConfig = {
  apiKey: "AIzaSyDOnAceKChPkzk6CxHRQgOItlwlyYir170",
  authDomain: "iti-ecommerce-c70e1.firebaseapp.com",
  projectId: "iti-ecommerce-c70e1",
  storageBucket: "iti-ecommerce-c70e1.firebasestorage.app",
  messagingSenderId: "376169647541",
  appId: "1:376169647541:web:2dd075d0d247165cbf9dfc",
  measurementId: "G-NCQYZ9Y8Q1",
};
var app = initializeApp(firebaseConfig);
var db = getFirestore(app);
// Categories to fetch
var categories = ["pizza", "pasta", "salad", "beef", "chicken", "dessert"];

// Loop over categories
function saveAllCategories() {
  for (var i = 0; i < categories.length; i++) {
    fetchAndSaveCategory(categories[i]);
  }
}
// Fetch from Forkify and save into Firestore
function fetchAndSaveCategory(category) {
  var xhr = new XMLHttpRequest();
   xhr.open("GET", "https://forkify-api.herokuapp.com/api/v2/recipes?search=" + category, true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      var response = JSON.parse(xhr.responseText);
      var recipes = response.data.recipes;

      var colRef = collection(db, "products");

      for (var i = 0; i < recipes.length; i++) {
        var recipe = recipes[i];

        var product = {
          title: recipe.title,
          image_url: recipe.image_url,
          id: recipe.id,
          publisher: recipe.publisher,
          category: category.toLowerCase(),
          price: (Math.random() * 50 + 10).toFixed(2),
          describtion: "No description available",
          stock:10
        };

        addDoc(colRef, product)
          .then(function () {
            console.log("Saved:", product.title);
          })
          .catch(function (error) {
            console.error("Error saving:", error);
          });
      }

      alert("Recipes saved to Firebase.");
    } else {
      alert("Failed to fetch Forkify recipes.");
    }
  };
  xhr.onerror = function () {
    console.error("XHR Error for category:", category);
  };
  xhr.send();
}

// Run this once on page load for testing
// saveAllCategories();

function deleteAllProducts() {
  const colRef = collection(db, "products");

  getDocs(colRef)
    .then((snapshot) => {
      snapshot.forEach((docSnap) => {
        deleteDoc(doc(db, "products", docSnap.id))
          .then(() => {
            console.log("Deleted:", docSnap.id);
          })
          .catch((err) => {
            console.error("Error deleting:", err);
          });
      });

      alert("All products deleted.");
    })
    .catch((err) => {
      console.error("Failed to fetch documents:", err);
    });
}

// Call it ONCE (remove or comment it after running!)
// deleteAllProducts();
export { deleteDoc, db, collection, getDocs, addDoc, getDoc, doc, updateDoc,setDoc };

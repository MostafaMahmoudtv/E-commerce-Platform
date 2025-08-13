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

// const firebaseConfig = {
//   apiKey: "AIzaSyCGZgt5763lGkKHNZmRcNNYTeeVgExWbLM",
//   authDomain: "e-commerce-5d352.firebaseapp.com",
//   projectId: "e-commerce-5d352",
//   storageBucket: "e-commerce-5d352.firebasestorage.app",
//   messagingSenderId: "608731347229",
//   appId: "1:608731347229:web:f6c7d8998ac666292449f4",
//   measurementId: "G-ZK5JPC3KF0"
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

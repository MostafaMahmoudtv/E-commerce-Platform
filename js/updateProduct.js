import { db, doc, getDoc, updateDoc } from "./firebase-config.js";

// Get ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const form = document.getElementById("updateForm");

// Fetch existing data
async function fetchData() {
  const ref = doc(db, "products", productId);
  const snapshot = await getDoc(ref);
  if (snapshot.exists()) {
    const data = snapshot.data();
    document.getElementById("title").value = data.title;
    document.getElementById("category").value = data.category;
    document.getElementById("publisher").value = data.publisher;
    document.getElementById("price").value = Number(data.price).toFixed(4);
  }
}

fetchData();

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const updatedData = {
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    publisher: document.getElementById("publisher").value,
    publisher: document.getElementById("price").value,
  };
  const ref = doc(db, "products", productId);
  await updateDoc(ref, updatedData);
  alert("Product updated!");
  window.location.href = "../customer/home.html"; // go back to home
});

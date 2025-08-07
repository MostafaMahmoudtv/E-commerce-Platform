import {
  db,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  collection,
} from "./firebase-config.js";

const currentUser = JSON.parse(localStorage.getItem("currentUser") || "guest");
const getUserId = currentUser.userId;

export async function firebaseAddToWishlist(product) {
  const userId = getUserId;
  const productRef = doc(db, "wishlist", userId, "items", product.id);
  await setDoc(productRef, product);
}

export async function firebaseRemoveFromWishlist(productId) {
  const userId = getUserId;
  const productRef = doc(db, "wishlist", userId, "items", productId);
  await deleteDoc(productRef);
}

export async function firebaseGetWishlistItems() {
  const userId = getUserId;
  const snapshot = await getDocs(collection(db, "wishlist", userId, "items"));
  return snapshot.docs.map((doc) => doc.data());
}

export async function updateWishlistCounter() {
  const userId = getUserId;
  let counterEl = document.getElementById("wishlist-count");
  console.log("userId:", userId);
  console.log("counterEl exists?", !!counterEl);

  if (!counterEl) return;

  try {
    const ref = collection(db, "wishlist", userId, "items");
    const snapshot = await getDocs(ref);
    let total = snapshot.size;
    console.log("Wishlist items:", total);
    counterEl.textContent = total;
  } catch (error) {
    console.error("Failed to count wishlist items:", error);
    counterEl.textContent = "0";
  }
}

export async function firebaseIsInWishlist(productId) {
  const userId = getUserId;
  const productRef = doc(db, "wishlist", userId, "items", productId);
  const snapshot = await getDoc(productRef);
  return snapshot.exists();
}

import { db, collection, doc, setDoc, deleteDoc, getDocs, updateDoc } from "./firebase-config.js";

const currentUser = JSON.parse(localStorage.getItem("currentUser") || "guest");
const getUserId = currentUser.userId;

export async function addToCart(product) {
  const userId = getUserId;
  const productRef = doc(db, "cart", userId, "items", product.id);
  await setDoc(productRef, { ...product, quantity: 1 });
}

export async function removeFromCart(productId) {
  const userId = getUserId;
  const productRef = doc(db, "cart", userId, "items", productId);
  await deleteDoc(productRef);
}

export async function getCartItems() {
  const userId = getUserId;
  const snapshot = await getDocs(collection(db, "cart", userId, "items"));
  return snapshot.docs.map((doc) => doc.data());
}

export async function updateCartCounter() {
  const userId = getUserId;
  const el = document.getElementById("cart-count");
  if (!el) return;

  try {
    const ref = collection(db, "cart", userId, "items");
    const snapshot = await getDocs(ref);
    el.textContent = snapshot.size;
  } catch (error) {
    console.error("Cart count error:", error);
    el.textContent = "0";
  }
}

export async function updateCartItemQuantity(itemId, quantity) {
  const userId = getUserId;
  const itemRef = doc(db, "cart", userId, "items", itemId);
  await updateDoc(itemRef, { quantity: quantity });
}
// cartStorage.js
export function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product already in cart
  const exists = cart.find((item) => item.id === product.id);
  if (!exists) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
  }
}

export function getCartItems() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

export function updateCartCounter() {
  const cart = getCartItems();
  const counter = document.querySelector(".cart-counter");
  if (counter) counter.textContent = cart.length;
}

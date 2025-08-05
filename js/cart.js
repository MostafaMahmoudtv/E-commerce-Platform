import {
  getCartItems,
  removeFromCart,
  updateCartCounter,
  updateCartItemQuantity,
} from "./firebaseCart.js";

window.addEventListener("DOMContentLoaded", async () => {
  const cartContainer = document.getElementById("my__products");
  const cartTitle = document.getElementById("cart__title");
  const fullProcess = document.getElementById("full__Process");
  const orderTotalEl = document.getElementById("order-total");

  const cartItems = await getCartItems();
  // if the cart is empty
  if (!cartItems || cartItems.length === 0) {
    cartTitle.textContent = "Your cart is empty";
    fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
    return;
  }

  cartContainer.innerHTML = "";

  cartItems.forEach((product) => {
    let quantity = product.quantity || 1;
    const basePrice = parseFloat(product.price);

    const card = document.createElement("div");
    card.classList.add("cart__item");

    card.innerHTML = `
      <img src="${product.image_url}" alt="${product.title}" />
      <div class="product__name">${product.title}</div>
      <div class="price">Unit Price: ${basePrice} LE</div>
      <div class="total">Total: <span class="total-price">${(
        basePrice * quantity
      ).toFixed(2)}</span> LE</div>
      <div class="actions">
        <div class="quantity">
          <button class="decrease">-</button>
          <span class="qty">${quantity}</span>
          <button class="increase">+</button>
        </div>
        <button class="remove__btn">Remove</button>
      </div>
    `;

    const qtyEl = card.querySelector(".qty");
    const totalPriceEl = card.querySelector(".total-price");

    async function updateQuantity(newQty) {
      quantity = newQty;
      qtyEl.textContent = quantity;
      totalPriceEl.textContent = (quantity * basePrice).toFixed(2);
      await updateCartItemQuantity(product.id, quantity);
      updateOrderTotal();
    }

    card.querySelector(".increase").addEventListener("click", () => {
      updateQuantity(quantity + 1);
    });

    card.querySelector(".decrease").addEventListener("click", () => {
      if (quantity > 1) updateQuantity(quantity - 1);
    });
    // remove function
    card.querySelector(".remove__btn").addEventListener("click", async () => {
      card.remove();
      updateOrderTotal();
      await removeFromCart(product.id);
      updateCartCounter();
      const remaining = cartContainer.querySelectorAll(".cart__item").length;
      if (!remaining) {
        cartTitle.textContent = "Your cart is empty";
        fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
      }
      updateOrderTotal();
    });

    cartContainer.appendChild(card);
  });

  function updateOrderTotal() {
    let total = 0;

    const allItems = document.querySelectorAll(".cart__item");

    allItems.forEach((item) => {
      const price = parseFloat(
        item.querySelector(".price").textContent.replace(/[^\d.]/g, "")
      );
      const quantity = parseInt(item.querySelector(".qty").textContent);
      total += price * quantity;
    });

    orderTotalEl.textContent = `LE ${total.toFixed(2)}`;
  }

  updateOrderTotal();
});

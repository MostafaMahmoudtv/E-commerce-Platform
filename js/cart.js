import {
  getCartItems,
  removeFromCart,
  updateCartCounter,
  updateCartItemQuantity,
} from "./firebaseCart.js";
import {
  db,
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  updateDoc,
} from "./firebase-config.js";
window.addEventListener("DOMContentLoaded", async () => {
  const cartContainer = document.getElementById("my__products");
  const cartTitle = document.getElementById("cart__title");
  const fullProcess = document.getElementById("full__Process");
  const orderTotalEl = document.getElementById("order-total");

  const cartItems = await getCartItems();
  // if the cart is empty
  if (!cartItems || cartItems.length === 0) {
    if (cartTitle) {
      cartTitle.textContent = "Your cart is empty";
    }
    if (fullProcess) {
      fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
    }
    return;
  }

  cartContainer.innerHTML = "";

  cartItems.forEach((product) => {
    let quantity = product.quantity || 1;
    const basePrice = parseFloat(product.price);

    const card = document.createElement("div");
    card.classList.add("cart__item");

    card.innerHTML = `
      <img src="${product.image_url}" alt="product image" />
      <div class="product__name">${product.title}</div>
      <div class="price">Unit Price: ${basePrice} LE</div>
      <div class="stock">Available Meals: ${product.stock}</div>
      <div class="total">Total: <span class="total-price">${(
        basePrice * quantity
      ).toFixed(2)}</span> LE</div>
      <div class="actions">
        <div class="quantity">
          <button class="decrease">-</button>
          <span class="qty">${quantity}</span>
          <button class="increase">+</button>
        </div>
        <button class="remove__btn" id="remove__btn">Remove</button>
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

  const completeBtn = document.querySelector(".complete__process__btn");
  if (!completeBtn) return;

  completeBtn.addEventListener("click", async () => {
    const userId = getUserId;
    const cartItems = await getCartItems();
    console.log("cartItems", cartItems);
    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderTotal = document.getElementById("order-total").textContent;

    const orderData = {
      userId: userId,
      items: cartItems,
      total: orderTotal,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      // Show loading state
      document.querySelector(".complete__process__btn").textContent =
        "Processing...";
      document.querySelector(".complete__process__btn").disabled = true;

      // Save order to Firebase
      await saveOrder(orderData);

      // Clear the cart
      await clearCart(userId);

      // Update UI
      document.getElementById("my__products").innerHTML = "";
      document.getElementById("cart__title").textContent =
        "Order Placed Successfully!";
      document.getElementById("full__Process").innerHTML = `
      <div class="order-success">
        <p>Your order is being processed. You can view your order history in your account.</p>
        <a class="cart_isempty_btn" href="/customer/home.html">Back to Home</a>
      </div>
    `;

      // Update cart counter
      updateCartCounter();
    } catch (error) {
      console.error("Error completing order:", error);
      alert("There was an error processing your order. Please try again.");
      document.querySelector(".complete__process__btn").textContent =
        "Complete Process";
      document.querySelector(".complete__process__btn").disabled = false;
    }
  });
});

async function saveOrder(orderData) {
  const ordersRef = collection(db, "orders");
  await addDoc(ordersRef, orderData);
}

async function clearCart(userId) {
  const cartItemsRef = collection(db, "cart", userId, "items");
  const snapshot = await getDocs(cartItemsRef);

  const deletePromises = [];
  snapshot.forEach((doc) => {
    deletePromises.push(deleteDoc(doc.ref));
  });

  await Promise.all(deletePromises);
}

const currentUser = JSON.parse(localStorage.getItem("currentUser") || "guest");
const getUserId = currentUser?.userId;

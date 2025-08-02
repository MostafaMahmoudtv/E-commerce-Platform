window.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("my__products");
  const cartTitle = document.getElementById("cart__title");
  const fullProcess = document.getElementById("full__Process");
  const orderTotalEl = document.getElementById("order-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartTitle.textContent = "Your cart is empty";
    fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
    return;
  }

  cartContainer.innerHTML = "";

  cart.forEach((product, index) => {
    let quantity = product.quantity || 1;
    const basePrice = parseFloat(product.price);

    const card = document.createElement("div");
    card.classList.add("cart__item");

    card.innerHTML = `
      <img src="${product.image_url}" alt="${product.title}" />
      <div class="product__name">${product.title}</div>
      <div class="price">Unit Price: ${basePrice} LE</div>
      <div class="total">Total: <span class="total-price">${(basePrice * quantity).toFixed(2)}</span> LE</div>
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

    function updateTotal() {
      const total = basePrice * quantity;
      totalPriceEl.textContent = total.toFixed(2);
      cart[index].quantity = quantity;
      localStorage.setItem("cart", JSON.stringify(cart));
      updateOrderTotal();
    }

    // زيادة الكمية
    card.querySelector(".increase").addEventListener("click", () => {
      quantity++;
      qtyEl.textContent = quantity;
      updateTotal();
    });

    // تقليل الكمية
    card.querySelector(".decrease").addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        qtyEl.textContent = quantity;
        updateTotal();
      }
    });

    // حذف المنتج
    card.querySelector(".remove__btn").addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      card.remove();
      updateOrderTotal();

      if (cart.length === 0) {
        cartTitle.textContent = "Your cart is empty";
        fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
      }
    });

    cartContainer.appendChild(card);
  });

  function updateOrderTotal() {
    let total = 0;
    cart.forEach(item => {
      const price = parseFloat(item.price);
      const qty = item.quantity || 1;
      total += price * qty;
    });
    orderTotalEl.textContent = `LE ${total.toFixed(2)}`;
  }

  updateOrderTotal();
});

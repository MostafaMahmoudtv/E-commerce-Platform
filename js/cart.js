window.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("my__products");
  const cartTitle = document.getElementById("cart__title");
  const fullProcess = document.getElementById("full__Process");
  const orderTotalEl = document.getElementById("order-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let quantities = []; // نخزن الكميات لكل منتج

  if (cart.length === 0) {
    cartTitle.textContent = "Your cart is empty";
    fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
    return;
  }

  cartContainer.innerHTML = "";

  cart.forEach((product, index) => {
    let quantity = 1;
    quantities[index] = quantity;

    let basePrice = parseFloat(product.price);
    let totalPrice = basePrice * quantity;

    const card = document.createElement("div");
    card.classList.add("cart__item");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="product__name">${product.title}</div>
      <div class="price">Unit Price: ${basePrice} LE</div>
      <div class="total">Total: <span class="total-price">${totalPrice.toFixed(2)}</span> LE</div>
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

    // تحديث السعر الإجمالي للمنتج
    function updateTotal() {
      totalPrice = basePrice * quantity;
      totalPriceEl.textContent = totalPrice.toFixed(2);
      quantities[index] = quantity;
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
      quantities.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      location.reload();
    });

    cartContainer.appendChild(card);
  });

  // تحديث إجمالي الطلب النهائي
  function updateOrderTotal() {
    let total = 0;
    cart.forEach((product, i) => {
      const unitPrice = parseFloat(product.price);
      total += unitPrice * quantities[i];
    });

    orderTotalEl.textContent = `LE ${total.toFixed(2)}`;
  }

  // أول مرة نحسب الإجمالي
  updateOrderTotal();
});

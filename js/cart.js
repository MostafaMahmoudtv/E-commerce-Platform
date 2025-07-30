window.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("my__products");
  const cartTitle = document.getElementById("cart__title");
  const fullProcess = document.getElementById("full__Process");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartTitle.textContent = "Your cart is empty";
    fullProcess.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
    return;
  }

  cartContainer.innerHTML = ""; // امسح المحتوى القديم

  cart.forEach((product, index) => {
    let quantity = 1;

    const card = document.createElement("div");
    card.classList.add("cart__item");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="product__name">${product.title}</div>
      <div class="price">Price: ${product.price} LE</div>
      <div class="actions">
        <div class="quantity">
          <button class="decrease">-</button>
          <span class="qty">${quantity}</span>
          <button class="increase">+</button>
        </div>
        <button class="remove__btn">Remove</button>
      </div>
    `;

    // زيادة الكمية
    card.querySelector(".increase").addEventListener("click", () => {
      quantity++;
      card.querySelector(".qty").textContent = quantity;
    });

    // تقليل الكمية
    card.querySelector(".decrease").addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        card.querySelector(".qty").textContent = quantity;
      }
    });

    // حذف المنتج
    card.querySelector(".remove__btn").addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      location.reload();
    });

    cartContainer.appendChild(card);
  });
});

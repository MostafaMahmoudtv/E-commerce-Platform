let full__Process = document.getElementById("full__Process");
let cart__title = document.getElementById("cart__title");
let cart_item = document.getElementById("cart__item");
let e = 1;

function renderCart() {
  cart_item.innerHTML = `
    <img src="../assets/product.png" alt="" />
    <div class="product__name">Premium Smartwatch Pro</div>
    <div class="price">Price: $299.99</div>
    <div class="actions">
      <div class="quantity">
        <button id="decrease">-</button>
        <span id="qty">${e}</span>
        <button id="increase">+</button>
      </div>
      <button id="remove__btn" class="remove__btn">Remove</button>
    </div>
  `;

  document.getElementById("increase").addEventListener("click", () => {
    e++;
    document.getElementById("qty").textContent = e;
  });

  document.getElementById("decrease").addEventListener("click", () => {
    if (e > 1) {
      e--;
      document.getElementById("qty").textContent = e;
    }
  });
}

renderCart();

document.getElementById("remove__btn").addEventListener("click", () => {
  cart__title.innerHTML = "Your cart is empty ";
  full__Process.innerHTML = `
         <a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>
`;
});

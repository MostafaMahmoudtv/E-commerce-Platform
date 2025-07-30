window.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".wishlist__products__container");
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const error = document.getElementById("error__btn");
  if (wishlist.length === 0) {
    container.innerHTML = `<p >Your wishlist is empty.</p>

    `;
    error.innerHTML = `             <a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>
`;
    return;
  }

  wishlist.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-card__image-wrapper">
        <img src="${product.image}" alt="${product.title}" class="product-card__image" />
      </div>

      <div class="product-card__content">
        <p class="product-card__category">${product.publisher}</p>
        <h2 class="product-card__name">${product.title}</h2>
        <p class="product-card__price">LE ${product.price}</p>
      </div>

      <div class="product-card__actions">
        <button class="product-card__btn product-card__btn--delete">🗑️ Remove</button>
        <button class="product-card__btn product-card__btn--primary">🛒 Go to Cart</button>
      </div>
    `;

    card
      .querySelector(".product-card__btn--delete")
      .addEventListener("click", () => {
        const updatedWishlist = wishlist.filter(
          (item) => item.id !== product.id
        );
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
        location.reload();
      });

    card
      .querySelector(".product-card__btn--primary")
      .addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const alreadyInCart = cart.some((item) => item.id === product.id);
        if (!alreadyInCart) {
          cart.push(product);
          localStorage.setItem("cart", JSON.stringify(cart));
        }

        const updatedWishlist = wishlist.filter(
          (item) => item.id !== product.id
        );
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
        location.href = "./cart.html";
      });

    container.appendChild(card);
  });

  document.querySelector(
    ".wishlist__container__title"
  ).textContent = `Your Wishlist (${wishlist.length} items)`;
});

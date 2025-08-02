import {
  firebaseGetWishlistItems,
  firebaseRemoveFromWishlist,
} from "./firebaseWishlist.js";
import { addToCart, updateCartCounter } from "./cartStorage.js";
window.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector(".wishlist__products__container");
  const error = document.getElementById("error__btn");
  const title = document.querySelector(".wishlist__container__title");

  try {
    const wishlist = await firebaseGetWishlistItems();

    if (!wishlist || wishlist.length === 0) {
      container.innerHTML = `<p>Your wishlist is empty.</p>`;
      error.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
      if (title) title.textContent = `Your Wishlist (0 items)`;
      return;
    }

    wishlist.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";

      if (!product.id) {
        console.warn("Product without ID:", product);
        return;
      }

      card.innerHTML = `
        <div class="product-card__image-wrapper">
          <img src="${product.image_url}" alt="${
        product.title
      }" class="product-card__image" />
        </div>

        <div class="product-card__content">
          <p class="product-card__category">${
            product.publisher || "Unknown Publisher"
          }</p>
          <h2 class="product-card__name">${product.title}</h2>
          <p class="product-card__price">LE ${product.price || "N/A"}</p>
        </div>

        <div class="product-card__actions">
          <button class="product-card__btn product-card__btn--delete">🗑️ Remove</button>
          <button class="product-card__btn product-card__btn--primary">🛒 Go to Cart</button>
        </div>
      `;

      card
        .querySelector(".product-card__btn--delete")
        .addEventListener("click", async () => {
          // delet direct
          card.remove();
          // update  url after delete
          const count = document.querySelectorAll(".product-card").length;
          document.querySelector(
            ".wishlist__container__title"
          ).textContent = `Your Wishlist (${count} items)`;

          if (count === 0) {
            container.innerHTML = `<p>Your wishlist is empty.</p>`;
            error.innerHTML = `<a class="cart__is__empty__btn" href="/customer/home.html">Back to Home</a>`;
          }

          firebaseRemoveFromWishlist(product.id)
            .then(() => {
              if (typeof updateWishlistCounter === "function") {
                updateWishlistCounter();
              }
            })
            .catch((err) => {
              console.error("Failed to remove from Firebase:", err);
            });
        });

      card
        .querySelector(".product-card__btn--primary")
        .addEventListener("click", async () => {
          addToCart(product); // أضف المنتج إلى cart
          updateCartCounter(); // حدّث العداد
          await firebaseRemoveFromWishlist(product.id); // احذفه من الويش ليست
          location.href = "./cart.html";
        });

      container.appendChild(card);
    });

    if (title) title.textContent = `Your Wishlist (${wishlist.length} items)`;
  } catch (err) {
    console.error("Failed to load wishlist:", err);
    container.innerHTML = `<p>Failed to load your wishlist.</p>`;
  }
});

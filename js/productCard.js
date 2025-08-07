import {
  updateWishlistCounter,
  firebaseIsInWishlist,
  firebaseAddToWishlist,
  firebaseRemoveFromWishlist,
} from "./firebaseWishlist.js";

import { addToCart, updateCartCounter } from "./firebaseCart.js";

export function createProductCard(recipe, isAdmin = false) {
  const card = document.createElement("article");
  card.className = "product-card";

  const productId = recipe.id;

  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img src="${recipe.image_url}" alt="${recipe.title}" class="product-card__image" />
    </div> 

    <i class="fa fa-heart-o fa-2x Heart__icon"></i>

    <div class="product-card__content">
      <p class="product-card__category">${recipe.publisher}</p>
      <h2 class="product-card__name">${recipe.title}</h2>
      <p class="product-card__price">LE ${recipe.price}</p>
    </div>

    <div class="product-card__actions">
      ${
        isAdmin
          ? `<button class="product-card__btn product-card__btn--update" data-id="${productId}">🖉 Update</button>
             <button class="product-card__btn product-card__btn--delete" data-id="${productId}">🗑️ Delete</button>`
          : `<button class="product-card__btn product-card__btn--primary" data-id="${productId}"  data-image="${recipe.image_url}" data-name="${recipe.title}" data-price="${recipe.price}" data-stock="${recipe.stock}">
              <img src="/assets/cart-icon.png" alt="Cart Icon" class="product-card__btn-icon"/>
              Add to Cart
            </button>`
      }
    </div>
  `;

  if (!isAdmin) {
    const heartIcon = card.querySelector(".Heart__icon");

    firebaseIsInWishlist(productId).then((exists) => {
      heartIcon.classList.toggle("fa-heart", exists);
      heartIcon.classList.toggle("fa-heart-o", !exists);
    });

    heartIcon.addEventListener("click", async () => {
      const isActive = heartIcon.classList.contains("fa-heart");
      heartIcon.classList.toggle("fa-heart-o", isActive);
      heartIcon.classList.toggle("fa-heart", !isActive);

      if (!isActive) {
        await firebaseAddToWishlist(recipe);
      } else {
        await firebaseRemoveFromWishlist(productId);
      }
      await updateWishlistCounter();
    });

    const addToCartBtn = card.querySelector(".product-card__btn--primary");
    addToCartBtn.addEventListener("click", async() => {
      await updateCartCounter();
      await addToCart( recipe );
    });
  }
  return card;
}

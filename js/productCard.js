// productCard.js

export function createProductCard(recipe, isAdmin = false) {
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img src="${recipe.image_url}" alt="${
    recipe.title
  }" class="product-card__image" />
    </div>
    <div class="product-card__content">
      <p class="product-card__category">${recipe.publisher}</p>
      <h2 class="product-card__name">${recipe.title}</h2>
      <p class="product-card__price">$${(Math.random() * 50 + 10).toFixed(
        2
      )}</p>
    </div>
    <section class="product-card__actions">
      ${
        isAdmin
          ? `<button class="product-card__btn product-card__btn--update">🖉 Update</button>
             <button class="product-card__btn product-card__btn--delete">🗑️ Delete</button>`
          : `<button class="product-card__btn product-card__btn--primary">
               <img src="assets/cart-icon.png" alt="Cart Icon" class="product-card__btn-icon" />
               Add to Cart
             </button>`
      }
    </section>
  `;

  return card;
}

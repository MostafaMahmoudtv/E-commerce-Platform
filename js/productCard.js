// productCard.js


export function createProductCard(recipe, isAdmin = false) {
  
  var card = document.createElement("article");
  card.className = "product-card";

  var price = (Math.random() * 50 + 10).toFixed(2);

  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img src="${recipe.image_url}" alt="${
    recipe.title
  }" class="product-card__image" />

    </div> 
     <i class="fa fa-heart-o fa-2x Heart__icon"></i>

    <div class="product-card__content">
      <p class="product-card__category">${recipe.publisher}</p>
      <h2 class="product-card__name">${recipe.title}</h2>
      <p class="product-card__price">LE ${price}</p>
    </div>
    <div class="product-card__actions">
      ${
        isAdmin
          ? `<button class="product-card__btn product-card__btn--update">🖉 Update</button>
             <button class="product-card__btn product-card__btn--delete">🗑️ Delete</button>`
          : `<button class="product-card__btn product-card__btn--primary">
            <img src="/assets/cart-icon.png" alt="Cart Icon" class="product-card__btn-icon" />
            Add to Cart
             </button>`
      }
    </div>
  `;
  const heartIcon = card.querySelector(".Heart__icon");
  heartIcon.addEventListener("click", () => {
    heartIcon.classList.toggle("fa-heart-o");
    heartIcon.classList.toggle("fa-heart");

    const counterEl = document.getElementById("wishlist-count");
    let count = parseInt(counterEl.textContent);

    if (heartIcon.classList.contains("fa-heart")) {
      count++;
    } else {
      count = Math.max(0, count - 1);
    }

    counterEl.textContent = count;
  });

  return card;
}

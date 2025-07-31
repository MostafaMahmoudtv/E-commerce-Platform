export function createProductCard(recipe, isAdmin = false) {
  var card = document.createElement("article");
  card.className = "product-card";

  const productId = recipe.id; console.log("Clicked update, ID:", recipe.id);
  card.innerHTML = `
    <div class="product-card__image-wrapper">
      <img src="${recipe.image_url}" alt="${recipe.title}" class="product-card__image" />
    </div> 

    <i class="fa fa-heart-o fa-2x Heart__icon"></i>

    <div class="product-card__content">
      <p class="product-card__category">${recipe.publisher}</p>
      <h2 class="product-card__name">${recipe.title}</h2>
      <p class="product-card__price">LE ${recipe.Price}</p>
    </div>

    <div class="product-card__actions">
      ${
        isAdmin 
          ? `<button class="product-card__btn product-card__btn--update" data-id="${productId}">🖉 Update</button>
             <button class="product-card__btn product-card__btn--delete" data-id="${productId}">🗑️ Delete</button>`
          : `<button class="product-card__btn product-card__btn--primary" data-id="${productId}">
              <img src="/assets/cart-icon.png" alt="Cart Icon" class="product-card__btn-icon"/>
              Add to Cart
            </button>`
      }
    </div>
  `;

  const heartIcon = card.querySelector(".Heart__icon");
  const addToCartBtn = card.querySelector(".product-card__btn--primary");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const productId = recipe.recipe_id || recipe.id;
      const existing = cart.find(item => item.id === productId);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          id: productId,
          title: recipe.title,
          image: recipe.image_url,
          price: parseFloat(price),
          quantity: 1
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCounter();
    });
  }

  function updateCartCounter() {
    const counterEl = document.getElementById("cart-count");
    if (!counterEl) return;
    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = 0;
    cart.forEach(item => totalItems += item.quantity);
    counterEl.textContent = totalItems;
  }

  updateCartCounter();

  heartIcon.addEventListener("click", () => {
    heartIcon.classList.toggle("fa-heart-o");
    heartIcon.classList.toggle("fa-heart");

    const counterEl = document.getElementById("wishlist-count");
    let count = parseInt(counterEl.textContent);

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const product = {
      id: recipe.recipe_id || recipe.id,
      title: recipe.title,
      image: recipe.image_url,
      publisher: recipe.publisher,
      price: recipe.price,
    };

    if (heartIcon.classList.contains("fa-heart")) {
      const exists = wishlist.some((item) => item.id === product.id);
      if (!exists) {
        wishlist.push(product);
        count++;
      }
    } else {
      wishlist = wishlist.filter((item) => item.id !== product.id);
      count = Math.max(0, count - 1);
    }

    counterEl.textContent = count;
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  });

  return card;
}

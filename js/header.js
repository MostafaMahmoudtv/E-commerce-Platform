//use Immediately Invoked Function Expression (IIFE), to avoid polluting the global scope
import { updateWishlistCounter } from "./firebaseWishlist.js";
import { updateCartCounter } from "./firebaseCart.js";
( async function initHeader() {

  var navItems = [
    {
      href: "../customer/whishlist.html",
      customHTML: `
      <a href="../customer/whishlist.html" class="wishlist__icon-wrapper">
        <i class="fa fa-heart-o fa-lg"></i>
        <span id="wishlist-count" class="wishlist__badge">0</span>
      </a>
    `,
    },
    {
      href: "../customer/cart.html",
      role: ["user"],
      customHTML: `
      <a href="../customer/cart.html">
        <i class="fa fa-shopping-cart fa-lg" aria-hidden="true"></i>
        <span id="cart-count" class="cart__badge">0</span>
      </a>
    `,
    },
    {
      label: "Orders",
      href: "../admin/dashboard.html",
      role: ["admin"],
    },
  ];

  // Try to get either "user" or "admin" from localStorage
  let currentUser =
    JSON.parse(localStorage.getItem("currentUser")) ||
    JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser && currentUser.role) {
    console.log("Role is:", currentUser.role); // "user" or "admin"
  } else {
    console.log("No user is logged in or role not found.");
  }

  const navList = document.querySelector(".header__nav-list");
  if (navList) {
    navList.innerHTML = "";
    
    for (const item of navItems) {
      if (!item.role || item.role.includes(currentUser?.role)) {
        const li = document.createElement("li");
        li.className = "header__nav-item";

        if (item.customHTML) {
          li.innerHTML = item.customHTML; // Render icon/badge content
        } else {
          const a = document.createElement("a");
          a.href = item.href;
          a.textContent = item.label;
          li.appendChild(a);
        }

        navList.appendChild(li);
      }
    }
    await updateWishlistCounter();
    await updateCartCounter();
  }

  var logoutBtn = document.querySelector(".header__logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("currentUser");
      alert("Logged out!");
      window.location.href = "../register.html";
    });
  }
})();

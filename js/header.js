//use Immediately Invoked Function Expression (IIFE), to avoid polluting the global scope
import { updateWishlistCounter } from "./firebaseWishlist.js";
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
      roles: ["user"],
      customHTML: `
      <a href="../customer/cart.html">
        <i class="fa fa-shopping-cart fa-lg" aria-hidden="true"></i>
      </a>
    `,
    },
    {
      label: "Orders",
      href: "../admin/dashboard.html",
      roles: ["admin"],
    },
  ];

  const userRole = localStorage.getItem("role"); // 'user' or 'admin'

  const navList = document.querySelector(".header__nav-list");
  if (navList) {
    navList.innerHTML = "";

    for (const item of navItems) {
      if (!item.roles || item.roles.includes(userRole)) {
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
  }

  var searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      var query = e.target.value.trim().toLowerCase();
      console.log("Search query:", query);
    });
  }

  var logoutBtn = document.querySelector(".header__logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("role");
      alert("Logged out!");
      location.reload();
    });
  }
})();

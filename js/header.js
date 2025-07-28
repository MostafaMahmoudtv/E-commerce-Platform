//use Immediately Invoked Function Expression (IIFE), to avoid polluting the global scope
( function initHeader() {
  const userRole = localStorage.getItem("role") || "user";

  const navItems = [
    { label: "Home", href: "../customer/home.html" },
    { label: "Wishlist", href: "../customer/whishlist.html" },
    { label: "Cart", href: "../customer/cart.html", roles: ["user"] },
    { label: "Orders", href: "../admin/dashboard.html", roles: ["admin"] },
  ];

  const navList = document.querySelector(".header__nav-list");
  if (navList) {
    navList.innerHTML = "";

    for (var item of navItems) {
      if (!item.roles || item.roles.includes(userRole)) {
        var li = document.createElement("li");
        li.className = "header__nav-item";

        var a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.label;

        li.appendChild(a);
        navList.appendChild(li);
      }
    }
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

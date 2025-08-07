import {
  db,
  collection,
  getDocs,
  updateDoc,
  doc,
  getDoc,
} from "./firebase-config.js";
// DOM Elements
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const arrowIcon = document.getElementById("arrowIcon");
const mainContent = document.getElementById("mainContent");
const sectionLinks = document.querySelectorAll(".dashboard__sidebar-link");
const sections = document.querySelectorAll(".dashboard-section");
const users = JSON.parse(localStorage.getItem("users")) || [];console.log(users);
// Customer Management Elements
const customersTable = document.getElementById("customersTable");
const customerSearch = document.querySelector(".dashboard__filters-search");
const customerStatusFilter = document.getElementById("customerStatusFilter");
const refreshBtn = document.querySelector(".dashboard__filter-btn");

// Initialize the dashboard
document.addEventListener("DOMContentLoaded", function () {
  // Toggle sidebar
  sidebarToggle.addEventListener("click", toggleSidebar);

  // Handle section navigation
  sectionLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const section = this.getAttribute("data-section");
      showSection(section);

      // Update active link
      sectionLinks.forEach((l) =>
        l.classList.remove("dashboard__sidebar-link--active")
      );
      this.classList.add("dashboard__sidebar-link--active");

      // Load customers when switching to customers section
      if (section === "customers") {
        loadCustomers();
      }
    });
  });

  // Customer management event listeners
  if (customerSearch) customerSearch.addEventListener("input", filterCustomers);
  if (customerStatusFilter)
    customerStatusFilter.addEventListener("change", filterCustomers);
  if (refreshBtn) refreshBtn.addEventListener("click", loadCustomers);

  // Show products section by default
  showSection("products");
});

// Toggle sidebar
function toggleSidebar() {
  sidebar.classList.toggle("collapsed");
  arrowIcon.classList.toggle("fa-chevron-left");
  arrowIcon.classList.toggle("fa-chevron-right");
}

// Show specific section
function showSection(section) {
  sections.forEach((sec) => {
    if (sec.getAttribute("data-section-content") === section) {
      sec.style.display = "block";
    } else {
      sec.style.display = "none";
    }
  });
}

/* CUSTOMER MANAGEMENT FUNCTIONS */

// Load customers from localStorage
function loadCustomers() {
  const customers = users.filter((user) => !user.isAdmin);

  displayCustomers(customers);
}

// Display customers in the table
function displayCustomers(customers) {
  if (!customersTable) return;

  customersTable.innerHTML = "";

  if (customers.length === 0) {
    customersTable.innerHTML = `
      <tr>
        <td colspan="7" class="dashboard__empty-state">No customers found</td>
      </tr>
    `;
    return;
  }

  customers.forEach((customer) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${customer.userName}</td>
      <td>${customer.email}</td>
      <td>${customer.phoneNumber}</td>
      <td>0</td>
      <td>$0.00</td>
      <td>-</td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="viewCustomerDetails('${customer.email}')">
          <i class="fas fa-eye"></i> View
        </button>
        <button class="dashboard__action-btn dashboard__action-btn--danger" onclick="deleteCustomer('${customer.email}')">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    customersTable.appendChild(row);
  });
}

// Filter customers based on search and status
function filterCustomers() {
  const searchTerm = customerSearch.value.toLowerCase();
  const statusFilter = customerStatusFilter.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  let filteredCustomers = users.filter((user) => !user.isAdmin);

  // Apply search filter
  if (searchTerm) {
    filteredCustomers = filteredCustomers.filter(
      (customer) =>
        customer.userName.toLowerCase().includes(searchTerm) ||
        customer.email.toLowerCase().includes(searchTerm) ||
        customer.phoneNumber.includes(searchTerm)
    );
  }

  // Apply status filter
  if (statusFilter !== "all") {
    filteredCustomers = filteredCustomers.filter(
      (customer) => customer.status === statusFilter
    );
  }

  displayCustomers(filteredCustomers);
}

// View customer details
function viewCustomerDetails(email) {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const customer = users.find((user) => user.email === email);

  if (!customer) return;

  // Populate modal with customer details
  document.getElementById("customerName").textContent = customer.userName;
  document.getElementById("customerEmail").textContent = customer.email;
  document.getElementById("customerPhone").textContent = customer.phoneNumber;
  document.getElementById("customerJoinDate").textContent = new Date(
    customer.registrationDate || Date.now()
  ).toLocaleDateString();
  document.getElementById("customerStatus").textContent =
    customer.status || "active";

  // Generate avatar based on name
  const avatarImg = document.getElementById("customerAvatar");
  if (avatarImg) {
    avatarImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      customer.userName
    )}&background=random`;
  }

  // Open modal
  document.getElementById("customerModal").classList.add("active");
}

// Delete customer
function deleteCustomer(email) {
  if (confirm("Are you sure you want to delete this customer?")) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.filter((user) => user.email !== email);

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    loadCustomers();
    showToast("Customer deleted successfully!", "success");
  }
}

// Close modal
function closeModal() {
  document.getElementById("customerModal").classList.remove("active");
}

// Show toast notification
function showToast(message, type = "success") {
  Toastify({
    text: message,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    background: type === "success" ? "#28a745" : "#dc3545",
    stopOnFocus: true,
  }).showToast();
}

// Make functions available globally
window.viewCustomerDetails = viewCustomerDetails;
window.deleteCustomer = deleteCustomer;
window.closeModal = closeModal;

/**Orders* * */
// Fetch and display all orders

async function loadOrders() {
  const ordersContainer = document.getElementById("my__products");
  ordersContainer.innerHTML = "";

  const ordersSnapshot = await getDocs(collection(db, "orders"));
  const orders = [];
  ordersSnapshot.forEach((docSnap) => {
    const data = docSnap.data();
    data.id = docSnap.id;
    orders.push(data);
  });

  if (orders.length === 0) {
    ordersContainer.innerHTML = `
      <div class="empty-cart-message">
        <i class="fas fa-cart-arrow-down"></i>
        <p>There are no orders</p>
        <a href="/customer/home.html" class="btn-primary">Start Shopping</a>
      </div>
    `;
    return;
  }

  orders.forEach( ( order ) => {
    const matchedUser = users.find((user) => user.userId === order.userId);
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <br>
      <div class="order-item-details">
        <h3>User: ${matchedUser?.userName} (${matchedUser?.email})</h3>
        <ul style="margin: 10px 0; padding-left: 20px;">
          ${order.items
            .map(
              (item) => `
            <img src=${item.image_url} alt="Product name" width= 20px  l>
            <li>${item.title} - Qty: ${item.quantity} - Price: LE ${item.price} - Price: LE ${item.price} </li>
            <li>Available Meals :${item.stock}</li><br>
          `
            )
            .join("")}
        </ul>
        <p><strong>Total:</strong> ${order.total}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <button onclick="approveOrder('${
          order.id
        }')" class="dashboard__action-btn dashboard__action-btn--primary">Approve</button>
        <button onclick="rejectOrder('${
          order.id
        }')" class="dashboard__action-btn dashboard__action-btn--danger">Reject</button>
      </div><br><hr>
    `;
    ordersContainer.appendChild(div);
  });
}

//Approve order
window.approveOrder = approveOrder;
window.rejectOrder = rejectOrder;
async function approveOrder(orderId) {
  try {
    const orderRef = doc( db, "orders", orderId );
    const orderSnap = await getDoc(orderRef);
    if (!orderSnap.exists()) {
      showToast("Order not found!", "error");
      return;
    }

    const orderData = orderSnap.data();
    const items = orderData.items || [];
    // Loop through items and update product stock
    for (const item of items) {
      const productRef = doc(db, "products", item.id);
      const productSnap = await getDoc(productRef);
      console.log("productSnap", productSnap);

      if (!productSnap.exists()) {
        showToast(`Product not found: ${item.title}`, "error");
        continue;
      }

      const productData = productSnap.data();
      const currentStock = productData.stock || 0;
      const newStock = currentStock - item.quantity;
      console.log("productData", productData);
      if (newStock < 0) {
        showToast(`Not enough stock for ${productData.title}`, "error");
        continue;
      }

      await updateDoc(productRef, { stock: newStock });
    }

    // update order status
    await updateDoc(orderRef, { status: "approved" });
    showToast("Order approved and stock updated!", "success");
    loadOrders();
  } catch (error) {
    console.error("Error approving order:", error);
    showToast("An error occurred while approving the order", "error");
  }
}

//Reject order
async function rejectOrder(orderId) {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, { status: "rejected" });
  showToast("Order rejected!", "error");
  loadOrders();
}

document.addEventListener("DOMContentLoaded", () => {
  loadOrders();
});

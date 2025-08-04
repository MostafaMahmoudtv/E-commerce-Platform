// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const arrowIcon = document.getElementById('arrowIcon');
const mainContent = document.getElementById('mainContent');
const sectionLinks = document.querySelectorAll('.dashboard__sidebar-link');
const sections = document.querySelectorAll('.dashboard-section');
const productModal = document.getElementById('productModal');
const addProductBtn = document.getElementById('addProductBtn');
const productForm = document.getElementById('productForm');
const productImage = document.getElementById('productImage');
const productImagePreview = document.getElementById('productImagePreview');
const categoryModal = document.getElementById('categoryModal');
const addCategoryBtn = document.getElementById('addCategoryBtn');
const categoryForm = document.getElementById('categoryForm');
const categoryImage = document.getElementById('categoryImage');
const categoryImagePreview = document.getElementById('categoryImagePreview');
const orderModal = document.getElementById('orderModal');
const customerModal = document.getElementById('customerModal');
const modalCloseButtons = document.querySelectorAll('.dashboard__modal-close');

// Sample Data (in a real app, this would come from an API)
const sampleProducts = [
  { id: 1, name: 'Margherita Pizza', description: 'Classic pizza with tomato sauce and mozzarella', price: 12.99, stock: 50, category: 'Pizza', status: 'published', image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Pepperoni Pizza', description: 'Pizza with tomato sauce, mozzarella and pepperoni', price: 14.99, stock: 45, category: 'Pizza', status: 'published', image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Chicken Burger', description: 'Juicy chicken burger with lettuce and mayo', price: 9.99, stock: 30, category: 'Burgers', status: 'published', image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Veggie Burger', description: 'Vegetarian burger with fresh vegetables', price: 8.99, stock: 25, category: 'Burgers', status: 'published', image: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Caesar Salad', description: 'Fresh salad with chicken, croutons and Caesar dressing', price: 7.99, stock: 20, category: 'Salads', status: 'published', image: 'https://via.placeholder.com/150' },
  { id: 6, name: 'Chocolate Cake', description: 'Rich chocolate cake with chocolate frosting', price: 5.99, stock: 15, category: 'Desserts', status: 'published', image: 'https://via.placeholder.com/150' },
];

const sampleCategories = [
  { id: 1, name: 'Pizza', description: 'Various types of pizzas', status: 'active', productCount: 12, image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Burgers', description: 'Delicious burgers', status: 'active', productCount: 8, image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Salads', description: 'Fresh and healthy salads', status: 'active', productCount: 5, image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Desserts', description: 'Sweet treats', status: 'active', productCount: 7, image: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Drinks', description: 'Cold and hot beverages', status: 'active', productCount: 10, image: 'https://via.placeholder.com/150' },
];

const sampleOrders = [
  { id: 1001, customer: 'John Doe', items: 3, total: 36.97, status: 'pending', date: '2023-05-15' },
  { id: 1002, customer: 'Jane Smith', items: 2, total: 22.98, status: 'processing', date: '2023-05-14' },
  { id: 1003, customer: 'Robert Johnson', items: 5, total: 45.95, status: 'shipped', date: '2023-05-14' },
  { id: 1004, customer: 'Emily Davis', items: 1, total: 12.99, status: 'delivered', date: '2023-05-13' },
  { id: 1005, customer: 'Michael Wilson', items: 4, total: 38.96, status: 'cancelled', date: '2023-05-12' },
];

const sampleCustomers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '(123) 456-7890', orders: 5, totalSpent: 125.50, lastOrder: '2023-05-15', status: 'active', avatar: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '(123) 456-7891', orders: 3, totalSpent: 78.25, lastOrder: '2023-05-14', status: 'active', avatar: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Robert Johnson', email: 'robert@example.com', phone: '(123) 456-7892', orders: 8, totalSpent: 210.75, lastOrder: '2023-05-14', status: 'active', avatar: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Emily Davis', email: 'emily@example.com', phone: '(123) 456-7893', orders: 2, totalSpent: 45.99, lastOrder: '2023-05-13', status: 'active', avatar: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Michael Wilson', email: 'michael@example.com', phone: '(123) 456-7894', orders: 6, totalSpent: 150.30, lastOrder: '2023-05-12', status: 'inactive', avatar: 'https://via.placeholder.com/150' },
];

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
  // Toggle sidebar
  sidebarToggle.addEventListener('click', toggleSidebar);
  
  // Handle section navigation
  sectionLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      showSection(section);
      
      // Update active link
      sectionLinks.forEach(l => l.classList.remove('dashboard__sidebar-link--active'));
      this.classList.add('dashboard__sidebar-link--active');
    });
  });
  
  // Close modals
  modalCloseButtons.forEach(button => {
    button.addEventListener('click', closeAllModals);
  });
  
  // Product form handling
  addProductBtn.addEventListener('click', () => openProductModal());
  productForm.addEventListener('submit', handleProductFormSubmit);
  productImage.addEventListener('change', handleImageUpload);
  
  // Category form handling
  addCategoryBtn.addEventListener('click', () => openCategoryModal());
  categoryForm.addEventListener('submit', handleCategoryFormSubmit);
  categoryImage.addEventListener('change', handleCategoryImageUpload);
  
  // Initialize dashboard stats
  updateDashboardStats();
  
  // Load initial data
  loadRecentOrders();
  loadProducts();
  loadCategories();
  loadOrders();
  loadCustomers();
  
  // Show dashboard section by default
  showSection('dashboard');
});

// Toggle sidebar
function toggleSidebar() {
  sidebar.classList.toggle('collapsed');
  arrowIcon.classList.toggle('fa-chevron-left');
  arrowIcon.classList.toggle('fa-chevron-right');
}

// Show specific section
function showSection(section) {
  sections.forEach(sec => {
    if (sec.getAttribute('data-section-content') === section) {
      sec.style.display = 'block';
    } else {
      sec.style.display = 'none';
    }
  });
}

// Update dashboard stats
function updateDashboardStats() {
  document.getElementById('totalProducts').textContent = sampleProducts.length;
  document.getElementById('pendingOrders').textContent = sampleOrders.filter(o => o.status === 'pending').length;
  document.getElementById('activeCustomers').textContent = sampleCustomers.filter(c => c.status === 'active').length;
  
  // Calculate today's revenue (sample data)
  const todayRevenue = sampleOrders
    .filter(o => o.date === '2023-05-15') // Assuming today is May 15, 2023
    .reduce((sum, order) => sum + order.total, 0);
  
  document.getElementById('todaysRevenue').textContent = `$${todayRevenue.toFixed(2)}`;
}

// Load recent orders
function loadRecentOrders() {
  const tableBody = document.getElementById('recentOrdersTable');
  tableBody.innerHTML = '';
  
  // Sort by date (newest first) and get first 5
  const recentOrders = [...sampleOrders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
  
  if (recentOrders.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="dashboard__empty-state">No recent orders found</td></tr>';
    return;
  }
  
  recentOrders.forEach(order => {
    const row = document.createElement('tr');
    
    // Status badge
    let statusClass = '';
    switch(order.status) {
      case 'pending': statusClass = 'dashboard__status-badge--warning'; break;
      case 'processing': statusClass = 'dashboard__status-badge--primary'; break;
      case 'shipped': statusClass = 'dashboard__status-badge--info'; break;
      case 'delivered': statusClass = 'dashboard__status-badge--success'; break;
      case 'cancelled': statusClass = 'dashboard__status-badge--danger'; break;
    }
    
    row.innerHTML = `
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.items}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><span class="dashboard__status-badge ${statusClass}">${order.status}</span></td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="viewOrderDetails(${order.id})">
          <i class="fas fa-eye"></i> View
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// View order details
function viewOrderDetails(orderId) {
  const order = sampleOrders.find(o => o.id === orderId);
  if (!order) return;
  
  // Populate order details
  document.getElementById('orderId').textContent = order.id;
  document.getElementById('orderCustomerName').textContent = order.customer;
  document.getElementById('orderCustomerEmail').textContent = `${order.customer.toLowerCase().replace(' ', '.')}@example.com`;
  document.getElementById('orderCustomerPhone').textContent = '(123) 456-7890';
  document.getElementById('orderShippingAddress').textContent = '123 Main St, Anytown, USA';
  document.getElementById('orderPaymentMethod').textContent = 'Credit Card';
  document.getElementById('orderPaymentStatus').textContent = 'Paid';
  document.getElementById('orderStatusSelect').value = order.status;
  
  // Sample order items
  const orderItems = [
    { product: 'Margherita Pizza', price: 12.99, quantity: 2, subtotal: 25.98 },
    { product: 'Chicken Burger', price: 9.99, quantity: 1, subtotal: 9.99 },
    { product: 'Chocolate Cake', price: 5.99, quantity: 1, subtotal: 5.99 },
  ];
  
  // Populate order items table
  const itemsTable = document.getElementById('orderItemsTable');
  itemsTable.innerHTML = '';
  
  orderItems.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.product}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>${item.quantity}</td>
      <td>$${item.subtotal.toFixed(2)}</td>
    `;
    itemsTable.appendChild(row);
  });
  
  // Update totals
  const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 5.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  
  document.getElementById('orderSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('orderShipping').textContent = `$${shipping.toFixed(2)}`;
  document.getElementById('orderTax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('orderTotal').textContent = `$${total.toFixed(2)}`;
  
  // Open modal
  orderModal.classList.add('active');
}

// Load products
function loadProducts() {
  const tableBody = document.getElementById('productsTable');
  tableBody.innerHTML = '';
  
  if (sampleProducts.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="dashboard__empty-state">No products found</td></tr>';
    return;
  }
  
  // Populate category filter
  const categoryFilter = document.getElementById('productCategoryFilter');
  const uniqueCategories = [...new Set(sampleProducts.map(p => p.category))];
  
  // Clear existing options except "All Categories"
  while (categoryFilter.options.length > 1) {
    categoryFilter.remove(1);
  }
  
  // Add category options
  uniqueCategories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
  
  // Populate products table
  sampleProducts.forEach(product => {
    const row = document.createElement('tr');
    
    // Status badge
    let statusClass = '';
    switch(product.status) {
      case 'published': statusClass = 'dashboard__status-badge--success'; break;
      case 'draft': statusClass = 'dashboard__status-badge--warning'; break;
      case 'archived': statusClass = 'dashboard__status-badge--secondary'; break;
    }
    
    row.innerHTML = `
      <td><img src="${product.image}" alt="${product.name}" width="50"></td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock}</td>
      <td><span class="dashboard__status-badge ${statusClass}">${product.status}</span></td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="editProduct(${product.id})">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="dashboard__action-btn dashboard__action-btn--danger" onclick="deleteProduct(${product.id})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Open product modal for adding new product
function openProductModal(product = null) {
  const modalTitle = document.getElementById('productModalTitle');
  const productId = document.getElementById('productId');
  const productName = document.getElementById('productName');
  const productDescription = document.getElementById('productDescription');
  const productPrice = document.getElementById('productPrice');
  const productStock = document.getElementById('productStock');
  const productCategory = document.getElementById('productCategory');
  const productStatus = document.getElementById('productStatus');
  
  // Clear form
  productForm.reset();
  productImagePreview.innerHTML = '';
  
  // Populate category dropdown
  productCategory.innerHTML = '';
  sampleCategories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.name;
    option.textContent = category.name;
    productCategory.appendChild(option);
  });
  
  if (product) {
    // Edit mode
    modalTitle.textContent = 'Edit Product';
    productId.value = product.id;
    productName.value = product.name;
    productDescription.value = product.description;
    productPrice.value = product.price;
    productStock.value = product.stock;
    productCategory.value = product.category;
    productStatus.value = product.status;
    
    // Display image preview if exists
    if (product.image) {
      productImagePreview.innerHTML = `<img src="${product.image}" alt="Product Preview">`;
    }
  } else {
    // Add mode
    modalTitle.textContent = 'Add New Product';
    productId.value = '';
  }
  
  // Show modal
  productModal.classList.add('active');
}

// Handle product form submission
function handleProductFormSubmit(e) {
  e.preventDefault();
  
  const productId = document.getElementById('productId').value;
  const productName = document.getElementById('productName').value;
  const productDescription = document.getElementById('productDescription').value;
  const productPrice = parseFloat(document.getElementById('productPrice').value);
  const productStock = parseInt(document.getElementById('productStock').value);
  const productCategory = document.getElementById('productCategory').value;
  const productStatus = document.getElementById('productStatus').value;
  
  // Validate form
  let isValid = true;
  
  if (!productName) {
    document.getElementById('productNameError').textContent = 'Product name is required';
    document.getElementById('productNameError').style.display = 'block';
    isValid = false;
  } else {
    document.getElementById('productNameError').style.display = 'none';
  }
  
  if (!productPrice || productPrice <= 0) {
    document.getElementById('productPriceError').textContent = 'Price must be greater than 0';
    document.getElementById('productPriceError').style.display = 'block';
    isValid = false;
  } else {
    document.getElementById('productPriceError').style.display = 'none';
  }
  
  if (!productStock || productStock < 0) {
    document.getElementById('productStockError').textContent = 'Stock must be 0 or more';
    document.getElementById('productStockError').style.display = 'block';
    isValid = false;
  } else {
    document.getElementById('productStockError').style.display = 'none';
  }
  
  if (!productCategory) {
    document.getElementById('productCategoryError').textContent = 'Category is required';
    document.getElementById('productCategoryError').style.display = 'block';
    isValid = false;
  } else {
    document.getElementById('productCategoryError').style.display = 'none';
  }
  
  if (!isValid) return;
  
  // Create or update product
  if (productId) {
    // Update existing product
    const index = sampleProducts.findIndex(p => p.id === parseInt(productId));
    if (index !== -1) {
      sampleProducts[index] = {
        ...sampleProducts[index],
        name: productName,
        description: productDescription,
        price: productPrice,
        stock: productStock,
        category: productCategory,
        status: productStatus
      };
      
      showToast('Product updated successfully!', 'success');
    }
  } else {
    // Add new product
    const newProduct = {
      id: Math.max(...sampleProducts.map(p => p.id)) + 1,
      name: productName,
      description: productDescription,
      price: productPrice,
      stock: productStock,
      category: productCategory,
      status: productStatus,
      image: 'https://via.placeholder.com/150'
    };
    
    sampleProducts.push(newProduct);
    showToast('Product added successfully!', 'success');
  }
  
  // Reload products and close modal
  loadProducts();
  closeAllModals();
  updateDashboardStats();
}

// Edit product
function editProduct(productId) {
  const product = sampleProducts.find(p => p.id === productId);
  if (product) {
    openProductModal(product);
  }
}

// Delete product
function deleteProduct(productId) {
  if (confirm('Are you sure you want to delete this product?')) {
    const index = sampleProducts.findIndex(p => p.id === productId);
    if (index !== -1) {
      sampleProducts.splice(index, 1);
      showToast('Product deleted successfully!', 'success');
      loadProducts();
      updateDashboardStats();
    }
  }
}

// Handle image upload
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(event) {
    productImagePreview.innerHTML = `<img src="${event.target.result}" alt="Product Preview">`;
  };
  reader.readAsDataURL(file);
}

// Load categories
function loadCategories() {
  const tableBody = document.getElementById('categoriesTable');
  tableBody.innerHTML = '';
  
  if (sampleCategories.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="5" class="dashboard__empty-state">No categories found</td></tr>';
    return;
  }
  
  sampleCategories.forEach(category => {
    const row = document.createElement('tr');
    
    // Status badge
    let statusClass = category.status === 'active' 
      ? 'dashboard__status-badge--success' 
      : 'dashboard__status-badge--secondary';
    
    row.innerHTML = `
      <td>${category.name}</td>
      <td>${category.description}</td>
      <td>${category.productCount}</td>
      <td><span class="dashboard__status-badge ${statusClass}">${category.status}</span></td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="editCategory(${category.id})">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="dashboard__action-btn dashboard__action-btn--danger" onclick="deleteCategory(${category.id})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Open category modal for adding/editing
function openCategoryModal(category = null) {
  const modalTitle = document.getElementById('categoryModalTitle');
  const categoryId = document.getElementById('categoryId');
  const categoryName = document.getElementById('categoryName');
  const categoryDescription = document.getElementById('categoryDescription');
  const categoryStatus = document.getElementById('categoryStatus');
  
  // Clear form
  categoryForm.reset();
  categoryImagePreview.innerHTML = '';
  
  if (category) {
    // Edit mode
    modalTitle.textContent = 'Edit Category';
    categoryId.value = category.id;
    categoryName.value = category.name;
    categoryDescription.value = category.description;
    categoryStatus.value = category.status;
    
    // Display image preview if exists
    if (category.image) {
      categoryImagePreview.innerHTML = `<img src="${category.image}" alt="Category Preview">`;
    }
  } else {
    // Add mode
    modalTitle.textContent = 'Add New Category';
    categoryId.value = '';
  }
  
  // Show modal
  categoryModal.classList.add('active');
}

// Handle category form submission
function handleCategoryFormSubmit(e) {
  e.preventDefault();
  
  const categoryId = document.getElementById('categoryId').value;
  const categoryName = document.getElementById('categoryName').value;
  const categoryDescription = document.getElementById('categoryDescription').value;
  const categoryStatus = document.getElementById('categoryStatus').value;
  
  // Validate form
  if (!categoryName) {
    document.getElementById('categoryNameError').textContent = 'Category name is required';
    document.getElementById('categoryNameError').style.display = 'block';
    return;
  } else {
    document.getElementById('categoryNameError').style.display = 'none';
  }
  
  // Create or update category
  if (categoryId) {
    // Update existing category
    const index = sampleCategories.findIndex(c => c.id === parseInt(categoryId));
    if (index !== -1) {
      sampleCategories[index] = {
        ...sampleCategories[index],
        name: categoryName,
        description: categoryDescription,
        status: categoryStatus
      };
      
      showToast('Category updated successfully!', 'success');
    }
  } else {
    // Add new category
    const newCategory = {
      id: Math.max(...sampleCategories.map(c => c.id)) + 1,
      name: categoryName,
      description: categoryDescription,
      status: categoryStatus,
      productCount: 0,
      image: 'https://via.placeholder.com/150'
    };
    
    sampleCategories.push(newCategory);
    showToast('Category added successfully!', 'success');
  }
  
  // Reload categories and close modal
  loadCategories();
  closeAllModals();
  
  // Also reload products to reflect any category changes
  loadProducts();
}

// Handle category image upload
function handleCategoryImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(event) {
    categoryImagePreview.innerHTML = `<img src="${event.target.result}" alt="Category Preview">`;
  };
  reader.readAsDataURL(file);
}

// Edit category
function editCategory(categoryId) {
  const category = sampleCategories.find(c => c.id === categoryId);
  if (category) {
    openCategoryModal(category);
  }
}

// Delete category
function deleteCategory(categoryId) {
  if (confirm('Are you sure you want to delete this category?')) {
    const index = sampleCategories.findIndex(c => c.id === categoryId);
    if (index !== -1) {
      sampleCategories.splice(index, 1);
      showToast('Category deleted successfully!', 'success');
      loadCategories();
      
      // Also reload products to reflect category deletion
      loadProducts();
    }
  }
}

// Load orders
function loadOrders() {
  const tableBody = document.getElementById('ordersTable');
  tableBody.innerHTML = '';
  
  if (sampleOrders.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="dashboard__empty-state">No orders found</td></tr>';
    return;
  }
  
  sampleOrders.forEach(order => {
    const row = document.createElement('tr');
    
    // Status badge
    let statusClass = '';
    switch(order.status) {
      case 'pending': statusClass = 'dashboard__status-badge--warning'; break;
      case 'processing': statusClass = 'dashboard__status-badge--primary'; break;
      case 'shipped': statusClass = 'dashboard__status-badge--info'; break;
      case 'delivered': statusClass = 'dashboard__status-badge--success'; break;
      case 'cancelled': statusClass = 'dashboard__status-badge--danger'; break;
    }
    
    row.innerHTML = `
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.date}</td>
      <td>${order.items}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><span class="dashboard__status-badge ${statusClass}">${order.status}</span></td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="viewOrderDetails(${order.id})">
          <i class="fas fa-eye"></i> View
        </button>
        <button class="dashboard__action-btn dashboard__action-btn--danger" onclick="deleteOrder(${order.id})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Delete order
function deleteOrder(orderId) {
  if (confirm('Are you sure you want to delete this order?')) {
    const index = sampleOrders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      sampleOrders.splice(index, 1);
      showToast('Order deleted successfully!', 'success');
      loadOrders();
      loadRecentOrders();
      updateDashboardStats();
    }
  }
}

// Load customers
function loadCustomers() {
  const tableBody = document.getElementById('customersTable');
  tableBody.innerHTML = '';
  
  if (sampleCustomers.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="dashboard__empty-state">No customers found</td></tr>';
    return;
  }
  
  sampleCustomers.forEach(customer => {
    const row = document.createElement('tr');
    
    // Status badge
    let statusClass = customer.status === 'active' 
      ? 'dashboard__status-badge--success' 
      : 'dashboard__status-badge--secondary';
    
    row.innerHTML = `
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.phone}</td>
      <td>${customer.orders}</td>
      <td>$${customer.totalSpent.toFixed(2)}</td>
      <td>${customer.lastOrder}</td>
      <td>
        <button class="dashboard__action-btn dashboard__action-btn--secondary" onclick="viewCustomerDetails(${customer.id})">
          <i class="fas fa-eye"></i> View
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// View customer details
function viewCustomerDetails(customerId) {
  const customer = sampleCustomers.find(c => c.id === customerId);
  if (!customer) return;
  
  // Populate customer details
  document.getElementById('customerName').textContent = customer.name;
  document.getElementById('customerEmail').textContent = customer.email;
  document.getElementById('customerPhone').textContent = customer.phone;
  document.getElementById('customerJoinDate').textContent = '2023-01-01'; // Sample data
  document.getElementById('customerStatus').textContent = customer.status;
  document.getElementById('customerTotalOrders').textContent = customer.orders;
  document.getElementById('customerTotalSpent').textContent = `$${customer.totalSpent.toFixed(2)}`;
  document.getElementById('customerLastOrder').textContent = customer.lastOrder;
  document.getElementById('customerAvatar').src = customer.avatar;
  
  // Sample addresses
  const addresses = [
    {
      type: 'Billing Address',
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '12345',
      country: 'USA'
    },
    {
      type: 'Shipping Address',
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '12345',
      country: 'USA'
    }
  ];
  
  // Populate addresses
  const addressesContainer = document.getElementById('customerAddresses');
  addressesContainer.innerHTML = '';
  
  addresses.forEach(address => {
    const addressElement = document.createElement('div');
    addressElement.className = 'dashboard__address-item';
    addressElement.innerHTML = `
      <p>${address.type}</p>
      <p>${address.street}</p>
      <p>${address.city}, ${address.state} ${address.zip}</p>
      <p>${address.country}</p>
    `;
    addressesContainer.appendChild(addressElement);
  });
  
  // Open modal
  customerModal.classList.add('active');
}

// Close all modals
function closeAllModals() {
  document.querySelectorAll('.dashboard__modal').forEach(modal => {
    modal.classList.remove('active');
  });
}

// Show toast notification
function showToast(message, type = 'success') {
  Toastify({
    text: message,
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    backgroundColor: type === 'success' ? "#28a745" : type === 'error' ? "#dc3545" : "#17a2b8",
    stopOnFocus: true,
  }).showToast();
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
  if (e.target.classList.contains('dashboard__modal')) {
    closeAllModals();
  }
});
document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements with BEM class names
  const sidebar = document.getElementById('sidebar');
  const toggleButton = document.getElementById('sidebarToggle');
  const itemCountSelect = document.querySelector('.dashboard__filter.item-count');
  const productList = document.getElementById('productList');
  const searchInput = document.querySelector('.dashboard__filters-search');
  const categoryFilter = document.querySelector('.dashboard__filter.category-filter');
  const refreshBtn = document.querySelector('.dashboard__filter-btn');
  const selectedItemsList = document.getElementById('selectedItemsList');
  const subtotalEl = document.getElementById('subtotal');
  const deliveryCostEl = document.getElementById('deliveryCost');
  const discountAmountEl = document.getElementById('discountAmount');
  const totalBudgetEl = document.getElementById('totalBudget');
  const checkoutTotalEl = document.getElementById('checkoutTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const promoCodeInput = document.getElementById('promoCode');
  const applyPromoBtn = document.getElementById('applyPromo');
  const deliveryTimeEl = document.getElementById('deliveryTime');

  // App State
  const state = {
    products: [],
    selectedProducts: new Map(),
    categories: ["pizza", "pasta", "salad", "beef", "chicken", "dessert"],
    currentCategory: 'all',
    currentCount: 5,
    searchTerm: '',
    promoCode: '',
    discountApplied: false,
    deliveryCost: 0,
    distributionCenter: { lat: 29.0725, lng: 31 }, // ITI Beni Suef coordinates
    userLocation: null,
    map: null,
    distributionMarker: null,
    userMarker: null
  };

  // Initialize the app
  init();

  // Event Listeners
  toggleButton.addEventListener('click', toggleSidebar);
  itemCountSelect.addEventListener('change', handleCountChange);
  categoryFilter.addEventListener('change', handleCategoryChange);
  refreshBtn.addEventListener('click', refreshProducts);
  searchInput.addEventListener('input', handleSearch);
  applyPromoBtn.addEventListener('click', applyPromoCode);
  checkoutBtn.addEventListener('click', handleCheckout);

  // Functions
  function init() {
    populateCategoryFilter();
    loadProducts();
    setupResponsiveBehavior();
    initMap();
  }

  function toggleSidebar() {
    sidebar.classList.toggle('dashboard__sidebar--collapsed');
  }

  function populateCategoryFilter() {
    state.categories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
      categoryFilter.appendChild(option);
    });
  }

  async function loadProducts() {
    try {
      showLoadingState();
      
      if (state.currentCategory === 'all') {
        // Load from all categories
        const productPromises = state.categories.map(cat => 
          fetchProductsFromAPI(cat, state.currentCount)
        );
        const productsByCategory = await Promise.all(productPromises);
        state.products = productsByCategory.flat()
          .sort(() => 0.5 - Math.random())
          .slice(0, state.currentCount);
      } else {
        // Load from specific category
        state.products = await fetchProductsFromAPI(state.currentCategory, state.currentCount);
      }

      displayProducts();
      updateBudgetDisplay();
    } catch (error) {
      console.error("Error loading products:", error);
      showErrorState();
    }
  }

  async function fetchProductsFromAPI(category, count) {
    const response = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${category}`);
    const data = await response.json();
    
    if (data.data?.recipes) {
      return data.data.recipes.slice(0, count).map(recipe => ({
        id: recipe.id,
        name: recipe.title,
        category: category,
        stock: getRandomStockStatus(),
        price: parseFloat((Math.random() * 50 + 10).toFixed(2)),
        status: getRandomStatus(),
        image_url: recipe.image_url,
        publisher: recipe.publisher,
        quantity: 1
      }));
    }
    return [];
  }

  function getRandomStockStatus() {
    const statuses = ['In Stock', 'Low Stock', 'Out of Stock'];
    return statuses[Math.floor(Math.random() * statuses.length)];
  }

  function getRandomStatus() {
    const statuses = ['Published', 'Draft', 'Inactive'];
    return statuses[Math.floor(Math.random() * statuses.length)];
  }

  function displayProducts() {
    if (state.products.length === 0) {
      showEmptyState();
      return;
    }

    // Filter products based on search term
    const filteredProducts = state.products.filter(product => 
      product.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(state.searchTerm.toLowerCase())
    );

    if (filteredProducts.length === 0) {
      showNoResultsState();
      return;
    }

    productList.innerHTML = filteredProducts.map(product => `
      <tr class="dashboard__table-row ${state.selectedProducts.has(product.id) ? 'dashboard__table-row--selected' : ''}" 
          data-id="${product.id}">
        <td>
          <input type="checkbox" class="dashboard__product-checkbox" 
                 ${state.selectedProducts.has(product.id) ? 'checked' : ''}>
        </td>
        <td>
          <img src="${product.image_url || 'https://via.placeholder.com/40'}" 
               alt="${product.name}" width="40" height="40">
          ${product.name}
        </td>
        <td>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</td>
        <td class="dashboard__stock-status dashboard__stock-status--${getStockStatusClass(product.stock)}">
          ${product.stock}
        </td>
        <td class="dashboard__product-price">$${product.price.toFixed(2)}</td>
        <td>
          <span class="dashboard__status dashboard__status--${product.status.toLowerCase()}">${product.status}</span>
        </td>
        <td>
          <div class="dashboard__action-menu">
            <button class="dashboard__action-btn" title="Edit"><i class="fas fa-edit"></i></button>
            <button class="dashboard__action-btn" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');

    // Add event listeners to checkboxes
    document.querySelectorAll('.dashboard__product-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', handleProductSelection);
    });
  }

  function getStockStatusClass(stockStatus) {
    switch(stockStatus) {
      case 'In Stock': return 'in';
      case 'Low Stock': return 'low';
      case 'Out of Stock': return 'out';
      default: return '';
    }
  }

  function handleProductSelection(e) {
    const checkbox = e.target;
    const row = checkbox.closest('tr');
    const productId = row.dataset.id;
    const product = state.products.find(p => p.id === productId);

    if (checkbox.checked) {
      state.selectedProducts.set(productId, {...product, quantity: 1});
      row.classList.add('dashboard__table-row--selected');
    } else {
      state.selectedProducts.delete(productId);
      row.classList.remove('dashboard__table-row--selected');
    }

    updateSelectedItemsList();
    updateBudgetDisplay();
  }

  function updateSelectedItemsList() {
    if (state.selectedProducts.size === 0) {
      selectedItemsList.innerHTML = '<div class="dashboard__empty-state">No items selected</div>';
      return;
    }

    selectedItemsList.innerHTML = Array.from(state.selectedProducts.values()).map(product => `
      <div class="dashboard__selected-item" data-id="${product.id}">
        <span class="dashboard__item-name">${product.name}</span>
        <div class="dashboard__item-qty">
          <input type="number" min="1" value="${product.quantity}" 
                 class="dashboard__qty-input" data-id="${product.id}">
        </div>
        <span class="dashboard__item-price">$${(product.price * product.quantity).toFixed(2)}</span>
      </div>
    `).join('');

    // Add event listeners to quantity inputs
    document.querySelectorAll('.dashboard__qty-input').forEach(input => {
      input.addEventListener('change', handleQuantityChange);
    });
  }

  function handleQuantityChange(e) {
    const newQuantity = parseInt(e.target.value);
    const productId = e.target.dataset.id;
    
    if (newQuantity > 0 && state.selectedProducts.has(productId)) {
      const product = state.selectedProducts.get(productId);
      product.quantity = newQuantity;
      state.selectedProducts.set(productId, product);
      updateBudgetDisplay();
      updateSelectedItemsList();
    } else if (newQuantity <= 0) {
      e.target.value = 1;
    }
  }

  function updateBudgetDisplay() {
    let subtotal = 0;
    state.selectedProducts.forEach(product => {
      subtotal += product.price * product.quantity;
    });

    // Apply discount if promo code is valid
    let discount = 0;
    if (state.discountApplied) {
      discount = subtotal * 0.3; // 30% discount
    }

    const total = subtotal + state.deliveryCost - discount;

    // Update DOM
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    deliveryCostEl.textContent = `$${state.deliveryCost.toFixed(2)}`;
    discountAmountEl.textContent = `-$${discount.toFixed(2)}`;
    totalBudgetEl.textContent = `$${total.toFixed(2)}`;
    checkoutTotalEl.textContent = total.toFixed(2);

    // Update checkout button state
    checkoutBtn.disabled = state.selectedProducts.size === 0;
  }

  function initMap() {
    // Initialize map centered on ITI Beni Suef
    state.map = L.map('deliveryMap').setView([state.distributionCenter.lat, state.distributionCenter.lng], 14);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(state.map);

    // Custom distribution center marker
    state.distributionMarker = L.marker(
      [state.distributionCenter.lat, state.distributionCenter.lng],
      {
        icon: L.divIcon({
          className: 'dashboard__distribution-icon',
          html: '<i class="fas fa-warehouse" style="color: #e74c3c; font-size: 24px;"></i>',
          iconSize: [30, 30]
        })
      }
    ).addTo(state.map)
     .bindPopup('ITI Beni Suef Distribution Center');

    // User location marker (initially hidden)
    state.userMarker = L.marker(
      [state.distributionCenter.lat, state.distributionCenter.lng],
      {
        icon: L.divIcon({
          className: 'dashboard__user-icon',
          html: '<i class="fas fa-map-marker-alt" style="color: #3498db; font-size: 24px;"></i>',
          iconSize: [30, 30]
        })
      }
    );

    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          state.userLocation = { lat: userLat, lng: userLng };
          
          // Update user marker
          state.userMarker
            .setLatLng([userLat, userLng])
            .addTo(state.map)
            .bindPopup('Your Location');

          // Draw line between locations
          const line = L.polyline(
            [
              [state.distributionCenter.lat, state.distributionCenter.lng],
              [userLat, userLng]
            ],
            { color: '#7f8c8d', dashArray: '5,5' }
          ).addTo(state.map);

          // Fit map to show both locations
          state.map.fitBounds(line.getBounds());

          // Calculate delivery cost
          calculateDeliveryCost();
        },
        error => {
          console.error("Error getting location:", error);
          state.map.setView([state.distributionCenter.lat, state.distributionCenter.lng], 14);
        }
      );
    }
  }

  function calculateDeliveryCost() {
    if (!state.userLocation) {
      state.deliveryCost = 5.00; // Default cost
      deliveryTimeEl.textContent = "30-45 mins";
      return;
    }

    // Haversine formula for distance calculation
    const R = 6371; // Earth's radius in km
    const dLat = (state.userLocation.lat - state.distributionCenter.lat) * Math.PI / 180;
    const dLon = (state.userLocation.lng - state.distributionCenter.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(state.distributionCenter.lat * Math.PI / 180) * 
      Math.cos(state.userLocation.lat * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c; // Distance in km

    // Determine delivery cost based on distance
    if (distance <= 5) {
      state.deliveryCost = 5.00;
      deliveryTimeEl.textContent = "20-30 mins";
    } else if (distance <= 10) {
      state.deliveryCost = 8.00;
      deliveryTimeEl.textContent = "30-45 mins";
    } else if (distance <= 20) {
      state.deliveryCost = 12.00;
      deliveryTimeEl.textContent = "45-60 mins";
    } else {
      state.deliveryCost = 15.00;
      deliveryTimeEl.textContent = "60+ mins";
    }

    updateBudgetDisplay();
  }

  function applyPromoCode() {
    const code = promoCodeInput.value.trim();
    if (code === "FOOD30") {
      state.discountApplied = true;
      state.promoCode = code;
      alert("Promo code applied! 30% discount added to your order.");
      updateBudgetDisplay();
    } else {
      state.discountApplied = false;
      alert("Invalid promo code. Please try again.");
    }
  }

  function handleCheckout() {
    if (state.selectedProducts.size === 0) return;

    const subtotal = Array.from(state.selectedProducts.values())
      .reduce((sum, product) => sum + (product.price * product.quantity), 0);
    const discount = state.discountApplied ? subtotal * 0.3 : 0;
    const total = subtotal + state.deliveryCost - discount;

    const confirmation = confirm(`Confirm checkout for ${state.selectedProducts.size} items totaling $${total.toFixed(2)}?`);

    if (confirmation) {
      console.log('Checkout data:', {
        items: Array.from(state.selectedProducts.values()),
        subtotal: subtotal,
        delivery: state.deliveryCost,
        discount: discount,
        total: total,
        deliveryLocation: state.userLocation,
        promoCode: state.promoCode
      });

      alert('Order placed successfully!');
      
      // Reset selections
      state.selectedProducts.clear();
      state.discountApplied = false;
      promoCodeInput.value = '';
      
      // Update UI
      displayProducts();
      updateSelectedItemsList();
      updateBudgetDisplay();
      
      // Uncheck all checkboxes
      document.querySelectorAll('.dashboard__product-checkbox').forEach(checkbox => {
        checkbox.checked = false;
        checkbox.closest('tr').classList.remove('dashboard__table-row--selected');
      });
    }
  }

  function handleCountChange(e) {
    state.currentCount = e.target.value === 'all' ? Infinity : parseInt(e.target.value);
    state.selectedProducts.clear();
    state.discountApplied = false;
    promoCodeInput.value = '';
    loadProducts();
  }

  function handleCategoryChange(e) {
    state.currentCategory = e.target.value;
    state.selectedProducts.clear();
    state.discountApplied = false;
    promoCodeInput.value = '';
    loadProducts();
  }

  function refreshProducts() {
    state.selectedProducts.clear();
    state.discountApplied = false;
    promoCodeInput.value = '';
    loadProducts();
  }

  function handleSearch(e) {
    state.searchTerm = e.target.value;
    displayProducts();
  }

  function showLoadingState() {
    productList.innerHTML = `
      <tr class="dashboard__loading-state">
        <td colspan="7">
          <div class="dashboard__loading-spinner"></div>
          <p>Loading delicious recipes...</p>
        </td>
      </tr>
    `;
  }

  function showEmptyState() {
    productList.innerHTML = `
      <tr class="dashboard__empty-state">
        <td colspan="7">
          <i class="fas fa-box-open dashboard__empty-state-icon"></i>
          <h3>No products available</h3>
          <p>Try refreshing or changing your filters</p>
        </td>
      </tr>
    `;
  }

  function showNoResultsState() {
    productList.innerHTML = `
      <tr class="dashboard__empty-state">
        <td colspan="7">
          <i class="fas fa-search dashboard__empty-state-icon"></i>
          <h3>No matching products found</h3>
          <p>Try a different search term</p>
        </td>
      </tr>
    `;
  }

  function showErrorState() {
    productList.innerHTML = `
      <tr class="dashboard__error-state">
        <td colspan="7">
          <i class="fas fa-exclamation-triangle dashboard__error-state-icon"></i>
          <h3>Error loading products</h3>
          <p>Please try again later</p>
        </td>
      </tr>
    `;
  }

  function setupResponsiveBehavior() {
    function handleResize() {
      if (window.innerWidth < 768) {
        sidebar.classList.add('dashboard__sidebar--collapsed');
      } else {
        sidebar.classList.remove('dashboard__sidebar--collapsed');
      }
    }

    // Initial check
    handleResize();
    // Add resize listener
    window.addEventListener('resize', handleResize);
  }
});
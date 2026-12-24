// Core Storefront, Cart & Order History Engine
let currentCategory = "All";
let cart = JSON.parse(localStorage.getItem("novamart_cart")) || [];
let orders = JSON.parse(localStorage.getItem("novamart_orders")) || [];
let discountApplied = false;

function init() {
  renderProducts(products);
  updateCartUI();
  updateAuthUI();
  updateOrderBadge();
}

function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#636e72;">No products matched your search. Try another keyword!</p>`;
    return;
  }

  grid.innerHTML = list.map(product => `
    <div class="product-card">
      <div class="product-banner" style="background: ${product.gradient};">
        <span class="category-tag">${product.category}</span>
        <span class="rating-tag">⭐ ${product.rating}</span>
        <span>${product.emoji}</span>
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <span class="price">₹${product.price.toLocaleString("en-IN")}</span>
          <button class="add-cart-btn" onclick="addToCart(${product.id})">+ Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function setCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".pill").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  filterProducts();
}

function resetFilters() {
  currentCategory = "All";
  document.getElementById("searchInput").value = "";
  document.getElementById("sortSelect").value = "featured";
  document.querySelectorAll(".pill").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === 0);
  });
  renderProducts(products);
}

function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const sortType = document.getElementById("sortSelect").value;

  let filtered = products.filter(p => {
    const matchesCat = currentCategory === "All" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (sortType === "low-high") filtered.sort((a, b) => a.price - b.price);
  if (sortType === "high-low") filtered.sort((a, b) => b.price - a.price);
  if (sortType === "rating") filtered.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));

  renderProducts(filtered);
}

function addToCart(productId) {
  const item = products.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  saveCart();
  showToast(`Added "${item.name}" to cart!`);
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  }
  saveCart();
}

function saveCart() {
  localStorage.setItem("novamart_cart", JSON.stringify(cart));
  updateCartUI();
}

function applyPromoCode() {
  const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
  const msg = document.getElementById("promoMessage");

  if (code === "NOVA20") {
    discountApplied = true;
    msg.style.color = "#00b894";
    msg.textContent = "✅ Promo NOVA20 applied! 20% discount unlocked.";
  } else {
    discountApplied = false;
    msg.style.color = "#d63031";
    msg.textContent = "❌ Invalid code. Try NOVA20 for 20% off!";
  }
  updateCartUI();
}

function updateCartUI() {
  const container = document.getElementById("cartItems");
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = totalCount;

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#636e72; margin-top:40px;">Your cart is empty. Start adding colorful goodies! 🛍️</p>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div style="font-size:1.8rem;">${item.emoji}</div>
        <div style="flex:1;">
          <h4 style="font-size:0.92rem;">${item.name}</h4>
          <p style="font-size:0.85rem; color:#6c5ce7; font-weight:700;">₹${(item.price * item.qty).toLocaleString("en-IN")}</p>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const taxable = subtotal - discount;
  const tax = Math.round(taxable * 0.18);
  const total = taxable + tax;

  document.getElementById("subtotalText").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("discountRow").style.display = discount > 0 ? "flex" : "none";
  document.getElementById("discountText").textContent = `-₹${discount.toLocaleString("en-IN")}`;
  document.getElementById("taxText").textContent = `₹${tax.toLocaleString("en-IN")}`;
  document.getElementById("totalText").textContent = `₹${total.toLocaleString("en-IN")}`;
}

function checkout() {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  if (!currentUser) {
    closeAllModals();
    openAuthModal();
    showToast("Please sign in to place your order!");
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount + Math.round((subtotal - discount) * 0.18);

  const newOrder = {
    orderId: "NM-" + Math.floor(100000 + Math.random() * 900000),
    userEmail: currentUser.email,
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    items: [...cart],
    totalAmount: total,
    status: "Confirmed & Processing"
  };

  orders.unshift(newOrder);
  localStorage.setItem("novamart_orders", JSON.stringify(orders));

  cart = [];
  discountApplied = false;
  document.getElementById("promoCodeInput").value = "";
  document.getElementById("promoMessage").textContent = "";
  saveCart();
  updateOrderBadge();
  closeAllModals();
  showToast(`🎉 Order ${newOrder.orderId} placed successfully!`);
}

function openOrdersModal() {
  closeAllModals();
  const container = document.getElementById("ordersContainer");

  if (!currentUser) {
    container.innerHTML = `<p style="padding:20px; text-align:center;">Please <strong>Sign In</strong> to view your order history.</p>`;
  } else {
    const userOrders = orders.filter(o => o.userEmail === currentUser.email);
    if (userOrders.length === 0) {
      container.innerHTML = `<p style="padding:20px; text-align:center; color:#636e72;">No orders placed yet. Grab something from the store!</p>`;
    } else {
      container.innerHTML = userOrders.map(order => `
        <div class="order-card">
          <div class="order-top">
            <span>Order #${order.orderId}</span>
            <span class="status-pill">${order.status}</span>
          </div>
          <p style="font-size:0.82rem; color:#636e72; margin-bottom:8px;">Placed on ${order.date}</p>
          <p style="font-size:0.9rem;">${order.items.map(i => `${i.emoji} ${i.name} (×${i.qty})`).join(", ")}</p>
          <p style="margin-top:8px; font-weight:800; color:#6c5ce7;">Total Paid: ₹${order.totalAmount.toLocaleString("en-IN")}</p>
        </div>
      `).join("");
    }
  }

  document.getElementById("overlay").classList.add("active");
  document.getElementById("ordersModal").classList.add("active");
}

function updateOrderBadge() {
  const count = currentUser ? orders.filter(o => o.userEmail === currentUser.email).length : 0;
  document.getElementById("orderBadge").textContent = count;
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("overlay");
  const isOpen = drawer.classList.contains("open");
  closeAllModals();
  if (!isOpen) {
    drawer.classList.add("open");
    overlay.classList.add("active");
  }
}

function closeAllModals() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("authModal").classList.remove("active");
  document.getElementById("ordersModal").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2800);
}

init();

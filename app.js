/* ===== DRAPE — E-COMMERCE JS ===== */

// ===== PRODUCT DATA =====
const products = [
  // Regular Wear
  { id: 1, name: "Classic Cotton Tee", category: "regular", price: 24.99, rating: 4.5, reviews: 128, emoji: "👕", badge: "new", sizes: ["XS","S","M","L","XL"], age: "adults", desc: "Premium 100% cotton everyday tee. Soft, breathable, and built to last through every wash.", colors: ["#1a1a1a","#f5f0eb","#2471a3"] },
  { id: 2, name: "Relaxed Linen Shirt", category: "regular", price: 39.99, rating: 4.3, reviews: 87, emoji: "👔", badge: null, sizes: ["S","M","L","XL"], age: "adults", desc: "Light linen weave ideal for warm days. Relaxed fit with button-through collar.", colors: ["#e8c4a2","#f5f0eb","#27ae60"] },
  { id: 3, name: "Kids Denim Shorts", category: "regular", price: 19.99, originalPrice: 29.99, rating: 4.7, reviews: 56, emoji: "🩳", badge: "sale", sizes: ["Kids S","Kids M","Kids L"], age: "kids", desc: "Durable denim shorts for active kids. Reinforced knees and adjustable waistband.", colors: ["#2471a3","#1a1a1a"] },
  { id: 4, name: "Stripe Polo Shirt", category: "regular", price: 32.99, rating: 4.2, reviews: 44, emoji: "👕", badge: null, sizes: ["S","M","L","XL","XXL"], age: "adults", desc: "Classic polo with modern stripe pattern. Moisture-wicking fabric keeps you fresh all day.", colors: ["#1a1a1a","#c0392b","#2471a3"] },

  // Traditional Wear
  { id: 5, name: "Embroidered Kurta Set", category: "traditional", price: 59.99, rating: 4.8, reviews: 203, emoji: "🥻", badge: "trending", sizes: ["S","M","L","XL"], age: "adults", desc: "Hand-embroidered kurta with matching bottom. Celebrates heritage craftsmanship in every stitch.", colors: ["#d4ac0d","#c0392b","#8e44ad"] },
  { id: 6, name: "Kids Ethnic Dress", category: "traditional", price: 34.99, rating: 4.6, reviews: 89, emoji: "👘", badge: "new", sizes: ["Kids S","Kids M","Kids L"], age: "kids", desc: "Vibrant festive dress with traditional prints. Perfect for celebrations and cultural events.", colors: ["#c0392b","#d4ac0d"] },
  { id: 7, name: "Sherwani Jacket", category: "traditional", price: 89.99, rating: 4.9, reviews: 61, emoji: "🎽", badge: null, sizes: ["S","M","L","XL","XXL"], age: "adults", desc: "Luxurious sherwani-style jacket with intricate brocade detail. Statement piece for weddings and events.", colors: ["#d4ac0d","#1a1a1a","#8e44ad"] },
  { id: 8, name: "Anarkali Suit", category: "traditional", price: 74.99, originalPrice: 99.99, rating: 4.7, reviews: 142, emoji: "🥻", badge: "sale", sizes: ["XS","S","M","L","XL"], age: "adults", desc: "Flowing Anarkali suit in rich fabric with dupatta. An ensemble that commands presence.", colors: ["#c0392b","#8e44ad","#d4ac0d"] },

  // Night Wear
  { id: 9, name: "Cozy Sleep Set", category: "nightwear", price: 44.99, rating: 4.6, reviews: 176, emoji: "🌙", badge: "new", sizes: ["XS","S","M","L","XL","XXL"], age: "adults", desc: "Ultra-soft modal fabric pajama set. Temperature-regulating for a perfect night's sleep.", colors: ["#e8c4a2","#f5f0eb","#2471a3"] },
  { id: 10, name: "Kids Dino PJ Set", category: "nightwear", price: 22.99, rating: 4.9, reviews: 234, emoji: "🦕", badge: "trending", sizes: ["Kids S","Kids M","Kids L"], age: "kids", desc: "Fun dinosaur print pajamas in super-soft cotton. Kids will actually want to go to bed!", colors: ["#27ae60","#d4ac0d"] },
  { id: 11, name: "Satin Robe", category: "nightwear", price: 38.99, rating: 4.4, reviews: 93, emoji: "🛁", badge: null, sizes: ["S","M","L","XL"], age: "adults", desc: "Silky satin morning robe with belt. Elegant loungewear that makes mornings feel luxurious.", colors: ["#8e44ad","#c0392b","#1a1a1a"] },
  { id: 12, name: "Fleece Nightgown", category: "nightwear", price: 29.99, rating: 4.5, reviews: 67, emoji: "😴", badge: null, sizes: ["XS","S","M","L"], age: "adults", desc: "Warm fleece nightgown for cold nights. Long length, cozy collar, and deep pockets.", colors: ["#e8c4a2","#f5f0eb"] },

  // Formal Wear
  { id: 13, name: "Classic Blazer", category: "formal", price: 119.99, rating: 4.8, reviews: 145, emoji: "🧥", badge: null, sizes: ["S","M","L","XL","XXL"], age: "adults", desc: "Tailored wool-blend blazer with sharp lapels. A wardrobe cornerstone that never goes out of style.", colors: ["#1a1a1a","#2471a3","#c0392b"] },
  { id: 14, name: "Pencil Skirt", category: "formal", price: 54.99, rating: 4.5, reviews: 88, emoji: "👗", badge: "new", sizes: ["XS","S","M","L","XL"], age: "adults", desc: "Sleek mid-length pencil skirt in stretch fabric. Professional elegance from boardroom to dinner.", colors: ["#1a1a1a","#2471a3","#c0392b"] },
  { id: 15, name: "Oxford Dress Shirt", category: "formal", price: 49.99, rating: 4.7, reviews: 112, emoji: "👔", badge: null, sizes: ["S","M","L","XL","XXL"], age: "adults", desc: "Crisp Oxford weave dress shirt. Easy-iron fabric stays presentable throughout the longest days.", colors: ["#f5f0eb","#2471a3","#1a1a1a"] },
  { id: 16, name: "Tailored Trousers", category: "formal", price: 69.99, originalPrice: 89.99, rating: 4.6, reviews: 77, emoji: "👖", badge: "sale", sizes: ["S","M","L","XL"], age: "adults", desc: "High-waisted tailored trousers with a clean straight cut. Versatile enough for office or evening.", colors: ["#1a1a1a","#7a6f65","#2471a3"] },

  // Trending Fashion
  { id: 17, name: "Oversized Graphic Tee", category: "trending", price: 34.99, rating: 4.7, reviews: 389, emoji: "✨", badge: "trending", sizes: ["XS","S","M","L","XL","XXL"], age: "teens", desc: "Viral-worthy oversized tee with bold graphic print. The drop everyone's been waiting for.", colors: ["#1a1a1a","#f5f0eb","#c0392b"] },
  { id: 18, name: "Wide-Leg Cargo Pants", category: "trending", price: 64.99, rating: 4.8, reviews: 256, emoji: "👖", badge: "trending", sizes: ["XS","S","M","L","XL"], age: "teens", desc: "Trending wide-leg cargo pants with oversized pockets. Utility meets street style.", colors: ["#1a1a1a","#7a6f65","#27ae60"] },
  { id: 19, name: "Wrap Crop Top", category: "trending", price: 28.99, rating: 4.5, reviews: 187, emoji: "👚", badge: "new", sizes: ["XS","S","M","L"], age: "teens", desc: "Chic wrap-front crop top in fluid fabric. Style it high-waisted or tucked in.", colors: ["#c0392b","#d4ac0d","#8e44ad"] },
  { id: 20, name: "Y2K Denim Jacket", category: "trending", price: 79.99, rating: 4.9, reviews: 312, emoji: "🧥", badge: "trending", sizes: ["XS","S","M","L","XL"], age: "teens", desc: "Retro-inspired denim jacket with modern detailing. The throwback piece your wardrobe needs.", colors: ["#2471a3","#1a1a1a"] },

  // Hoodies & Sweatshirts
  { id: 21, name: "Essential Zip Hoodie", category: "hoodies", price: 54.99, rating: 4.8, reviews: 445, emoji: "🧥", badge: null, sizes: ["XS","S","M","L","XL","XXL"], age: "adults", desc: "Heavyweight cotton-fleece zip hoodie with kangaroo pocket. Built for every season.", colors: ["#1a1a1a","#7a6f65","#2471a3","#27ae60"] },
  { id: 22, name: "Kids Rainbow Hoodie", category: "hoodies", price: 32.99, rating: 4.9, reviews: 178, emoji: "🌈", badge: "new", sizes: ["Kids S","Kids M","Kids L"], age: "kids", desc: "Bright rainbow-stripe hoodie in super-soft brushed fleece. Keeps kids warm and stylish.", colors: ["#c0392b","#d4ac0d","#27ae60"] },
  { id: 23, name: "Crewneck Sweatshirt", category: "hoodies", price: 44.99, originalPrice: 59.99, rating: 4.7, reviews: 267, emoji: "👕", badge: "sale", sizes: ["S","M","L","XL","XXL"], age: "adults", desc: "Classic crewneck in premium fleece. A timeless staple available in a range of neutral tones.", colors: ["#e8c4a2","#7a6f65","#1a1a1a"] },
  { id: 24, name: "Oversized Quarter-Zip", category: "hoodies", price: 62.99, rating: 4.6, reviews: 134, emoji: "🧥", badge: "trending", sizes: ["XS","S","M","L","XL"], age: "adults", desc: "On-trend oversized quarter-zip sweatshirt in brushed-back fleece. Layer it any way you like.", colors: ["#f5f0eb","#e8c4a2","#2471a3"] },
];

// ===== STATE =====
let cart = [];
let currentCategory = 'all';
let currentView = 'grid';
let displayedCount = 12;

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  initSizeBtns();
  initSizeModal();
});

// ===== PRODUCT RENDERING =====
function renderProducts(cat, count = 12) {
  const grid = document.getElementById('productGrid');
  let filtered = cat === 'all' ? products : products.filter(p => p.category === cat);

  // Sort
  const sortVal = document.getElementById('sortSelect').value;
  if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortVal === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sortVal === 'newest') filtered.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));

  const shown = filtered.slice(0, count);
  displayedCount = count;

  document.getElementById('productCount').textContent = `Showing ${shown.length} of ${filtered.length} items`;

  grid.innerHTML = shown.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.04}s" onclick="openModal(${p.id})">
      <div class="product-img">
        <div class="product-img-placeholder">${p.emoji}</div>
        <div class="product-badges">
          ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'new' ? 'New' : p.badge === 'sale' ? 'Sale' : p.badge === 'trending' ? '🔥 Hot' : '🌿 Eco'}</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="product-action-btn" title="Wishlist" onclick="event.stopPropagation(); toggleWishlist(this)">♡</button>
          <button class="product-action-btn" title="Quick View" onclick="event.stopPropagation(); openModal(${p.id})">👁</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${catLabel(p.category)}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-meta">
          <span class="product-rating">${stars(p.rating)} <span class="product-reviews">(${p.reviews})</span></span>
        </div>
        <p class="product-sizes">Sizes: ${p.sizes.join(', ')}</p>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="product-price${p.originalPrice ? ' sale' : ''}">$${p.price.toFixed(2)}</span>
            ${p.originalPrice ? `<span class="original-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">+ Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function catLabel(cat) {
  const map = {
    regular: 'Regular Wear',
    traditional: 'Traditional Wear',
    nightwear: 'Night Wear',
    formal: 'Formal Wear',
    trending: 'Trending Fashion',
    hoodies: 'Hoodies & Sweatshirts'
  };
  return map[cat] || cat;
}

function stars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

// ===== FILTER =====
function filterCategory(cat, el) {
  currentCategory = cat;
  displayedCount = 12;

  // Update sidebar links
  document.querySelectorAll('.cat-link').forEach(l => l.classList.remove('active'));
  if (el) el.classList.add('active');
  else {
    const match = document.querySelector(`[data-cat="${cat}"]`);
    if (match) match.classList.add('active');
  }

  // Update section title
  const titles = { all: 'All Products', regular: 'Regular Wear', traditional: 'Traditional Wear', nightwear: 'Night Wear', formal: 'Formal Wear', trending: 'Trending Fashion', hoodies: 'Hoodies & Sweatshirts' };
  document.getElementById('sectionTitle').textContent = titles[cat] || 'Products';

  renderProducts(cat, 12);

  // Scroll to products on mobile
  const section = document.querySelector('.products-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });

  closeSidebar();
  return false;
}

function sortProducts() {
  renderProducts(currentCategory, displayedCount);
}

function loadMore() {
  displayedCount += 8;
  renderProducts(currentCategory, displayedCount);
}

// ===== VIEW TOGGLE =====
function setView(v) {
  currentView = v;
  const grid = document.getElementById('productGrid');
  document.getElementById('gridView').classList.toggle('active', v === 'grid');
  document.getElementById('listView').classList.toggle('active', v === 'list');
  grid.classList.toggle('list-view', v === 'list');
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);

  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p>Your cart is empty</p>
        <span>Add some items to get started</span>
      </div>`;
    footer.style.display = 'none';
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-sub">${catLabel(item.category)}</p>
          <div class="cart-item-controls">
            <div class="qty-ctrl">
              <button onclick="changeQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
          <span class="remove-item" onclick="removeFromCart(${item.id})">Remove</span>
        </div>
      </div>
    `).join('');

    const grandTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('cartTotal').textContent = `$${grandTotal.toFixed(2)}`;
    footer.style.display = 'flex';
  }
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const open = drawer.classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show', open);
}

// ===== WISHLIST =====
let wishlistCount = 0;
function toggleWishlist(btn) {
  const active = btn.style.color === 'rgb(201, 98, 42)';
  btn.style.color = active ? '' : 'var(--accent)';
  btn.textContent = active ? '♡' : '♥';
  wishlistCount += active ? -1 : 1;
  const badge = document.getElementById('wishlistBadge');
  badge.textContent = wishlistCount;
  badge.classList.toggle('show', wishlistCount > 0);
}

// ===== PRODUCT MODAL =====
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img">${p.emoji}</div>
    <div class="modal-details">
      <p class="modal-cat">${catLabel(p.category)}</p>
      <h2 class="modal-name">${p.name}</h2>
      <p class="modal-rating">${stars(p.rating)} <span style="color:var(--text-muted);font-size:0.8rem">(${p.reviews} reviews)</span></p>
      <p class="modal-price">
        ${p.originalPrice ? `<span style="color:#e74c3c">$${p.price.toFixed(2)}</span> <span style="text-decoration:line-through;color:var(--text-light);font-size:1rem">$${p.originalPrice.toFixed(2)}</span>` : `$${p.price.toFixed(2)}`}
      </p>
      <p class="modal-desc">${p.desc}</p>
      <p class="modal-size-label">Select Size</p>
      <div class="modal-sizes">
        ${p.sizes.map((s, i) => `<button class="modal-size-btn ${i === 0 ? 'active' : ''}" onclick="selectModalSize(this)">${s}</button>`).join('')}
      </div>
      <div style="margin-bottom:16px">
        <p class="modal-size-label" style="margin-bottom:8px">Color</p>
        <div style="display:flex;gap:8px">
          ${p.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" style="background:${c}" onclick="selectSwatch(this)"></button>`).join('')}
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-primary" onclick="addToCart(${p.id}); closeModal()">Add to Cart — $${p.price.toFixed(2)}</button>
        <button class="btn-outline" onclick="toggleWishlist(this)" style="display:flex;align-items:center;justify-content:center;gap:8px"><span>♡</span> Save to Wishlist</button>
      </div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function selectModalSize(btn) {
  btn.closest('.modal-sizes').querySelectorAll('.modal-size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function selectSwatch(btn) {
  btn.closest('div').querySelectorAll('.swatch').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== SIDEBAR =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('show');
});

document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
document.getElementById('overlay').addEventListener('click', () => {
  closeSidebar();
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
});

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  const cartOpen = document.getElementById('cartDrawer').classList.contains('open');
  if (!cartOpen) document.getElementById('overlay').classList.remove('show');
}

// ===== SEARCH =====
document.getElementById('searchToggle').addEventListener('click', () => {
  const bar = document.getElementById('searchBar');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) document.getElementById('searchInput').focus();
});
document.getElementById('closeSearch').addEventListener('click', () => {
  document.getElementById('searchBar').classList.remove('open');
});
document.getElementById('cartToggle').addEventListener('click', toggleCart);

// ===== SIZE BUTTONS =====
function initSizeBtns() {
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('active');
    });
  });
}

function initSizeModal() {
  // Swatches in sidebar
  document.querySelectorAll('.color-swatches .swatch').forEach(s => {
    s.addEventListener('click', function () {
      document.querySelectorAll('.color-swatches .swatch').forEach(x => x.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// ===== PRICE RANGE =====
function updatePrice(val) {
  document.getElementById('priceVal').textContent = `$${val}`;
}

// ===== STICKY HEADER SHADOW =====
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(28,24,20,0.12)' : '0 2px 16px rgba(28,24,20,0.08)';
});

// ===== CLEAR FILTERS =====
document.querySelector('.clear-filters').addEventListener('click', () => {
  document.querySelectorAll('.filter-list input').forEach(i => {
    if (i.type === 'checkbox') i.checked = i.parentElement.textContent.trim().startsWith('All');
  });
  document.getElementById('priceRange').value = 150;
  document.getElementById('priceVal').textContent = '$150';
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.color-swatches .swatch').forEach(s => s.classList.remove('active'));
  filterCategory('all');
});

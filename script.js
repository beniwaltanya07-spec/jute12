document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navbar = document.getElementById('navbar');
  const searchBtn = document.getElementById('searchBtn');
  const closeSearch = document.getElementById('closeSearch');
  const searchOverlay = document.getElementById('searchOverlay');
  const cartBtn = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartBadge = document.getElementById('cartBadge');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');
  const toast = document.getElementById('toast');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Product Data
  const products = {
    kurtis: [
      { id: 'k1', name: 'Cotton Block Print Kurti', price: 1299, image: 'https://images.unsplash.com/photo-1583391733958-d25e07fac044?q=80&w=800&auto=format&fit=crop', category: 'cotton', badge: 'New' },
      { id: 'k2', name: 'Embroidered Silk Kurti', price: 2499, image: 'https://images.unsplash.com/photo-1617260029749-0d12e6988220?q=80&w=800&auto=format&fit=crop', category: 'silk', badge: '' },
      { id: 'k3', name: 'Floral Printed Kurti', price: 1099, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop', category: 'printed', badge: 'Bestseller' },
      { id: 'k4', name: 'Chanderi Silk Solid Kurti', price: 1899, image: 'https://images.unsplash.com/photo-1583391265882-99042b4b4556?q=80&w=800&auto=format&fit=crop', category: 'silk', badge: '' }
    ],
    lehengas: [
      { id: 'l1', name: 'Bridal Red Zari Lehenga', price: 15999, image: 'https://images.unsplash.com/photo-1610030469179-8dcab2801452?q=80&w=800&auto=format&fit=crop', category: 'bridal', badge: 'Premium' },
      { id: 'l2', name: 'Festive Pastel Lehenga', price: 4599, image: 'https://images.unsplash.com/photo-1599026771092-23c8e4d3db2e?q=80&w=800&auto=format&fit=crop', category: 'festive', badge: '' },
      { id: 'l3', name: 'Party Wear Sequin Lehenga', price: 6999, image: 'https://images.unsplash.com/photo-1585848245367-bece89a81836?q=80&w=800&auto=format&fit=crop', category: 'party', badge: 'Trending' },
      { id: 'l4', name: 'Embroidered Silk Lehenga', price: 8999, image: 'https://images.unsplash.com/photo-1594953931168-3d14ab521598?q=80&w=800&auto=format&fit=crop', category: 'bridal', badge: '' }
    ],
    jeans: [
      { id: 'j1', name: 'High-Waist Skinny Jeans', price: 1499, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop', category: 'skinny', badge: '' },
      { id: 'j2', name: 'Vintage Wide Leg Jeans', price: 1899, image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?q=80&w=800&auto=format&fit=crop', category: 'wide-leg', badge: 'New' },
      { id: 'j3', name: 'Distressed Boyfriend Jeans', price: 1699, image: 'https://images.unsplash.com/photo-1604176467026-64d4ec6d67fb?q=80&w=800&auto=format&fit=crop', category: 'distressed', badge: 'Sale' },
      { id: 'j4', name: 'Classic Flared Jeans', price: 1599, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop', category: 'flared', badge: '' }
    ],
    tops: [
      { id: 't1', name: 'Floral Ruffle Crop Top', price: 899, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop', category: 'crop', badge: '' },
      { id: 't2', name: 'Off-Shoulder Ribbed Top', price: 999, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop', category: 'off-shoulder', badge: 'Trending' },
      { id: 't3', name: 'Solid Satin Wrap Top', price: 1299, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop', category: 'solid', badge: '' },
      { id: 't4', name: 'Printed Peplum Top', price: 1199, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800&auto=format&fit=crop', category: 'floral', badge: 'New' }
    ]
  };

  const cart = [];

  // Scroll Effect for Navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Search Overlay
  searchBtn.addEventListener('click', () => searchOverlay.classList.add('active'));
  closeSearch.addEventListener('click', () => searchOverlay.classList.remove('active'));

  // Cart Sidebar
  cartBtn.addEventListener('click', openCart);
  closeCart.addEventListener('click', closeCartSidebar);
  cartOverlay.addEventListener('click', closeCartSidebar);

  function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    renderCart();
  }

  function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
  }

  // Render Product Cards
  function createProductCard(product) {
    return `
      <div class="product-card" data-category="${product.category}">
        <div class="product-img-wrap">
          <img src="${product.image}" loading="lazy" alt="${product.name}" class="product-img">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
          <div class="product-actions">
            <button class="action-btn add-to-wishlist" title="Wishlist">❤️</button>
            <button class="action-btn add-to-cart" onclick="addToCart('${product.id}')" title="Add to Cart">🛒</button>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">₹${product.price.toLocaleString()}</p>
        </div>
      </div>
    `;
  }

  function renderGrid(containerId, sectionKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = products[sectionKey].map(createProductCard).join('');
  }

  renderGrid('kurti-grid', 'kurtis');
  renderGrid('lehenga-grid', 'lehengas');
  renderGrid('jeans-grid', 'jeans');
  renderGrid('tops-grid', 'tops');

  // Filter Buttons
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      const filter = e.target.getAttribute('data-filter');
      const siblings = e.target.parentElement.querySelectorAll('.filter-btn');
      siblings.forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      const grid = e.target.parentElement.nextElementSibling;
      const cards = grid.querySelectorAll('.product-card');

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Cart Logic
  window.addToCart = function(productId) {
    let product;
    // Find the product
    for (const category in products) {
      const found = products[category].find(p => p.id === productId);
      if (found) { product = found; break; }
    }

    if (product) {
      const existingItem = cart.find(item => item.id === productId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      updateCartCount();
      showToast('Added to Cart!');
    }
  };

  function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
    cartBadge.textContent = count;
  }

  function renderCart() {
    if (cart.length === 0) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <p>🛍️ Your cart is empty</p>
          <button onclick="document.getElementById('closeCart').click()" class="btn btn-primary">Start Shopping</button>
        </div>
      `;
      cartFooter.style.display = 'none';
      return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
      total += item.price * item.quantity;
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>₹${item.price.toLocaleString()}</p>
            <div class="cart-item-qty">
              <button onclick="changeQty(${index}, -1)">-</button>
              <span>${item.quantity}</span>
              <button onclick="changeQty(${index}, 1)">+</button>
            </div>
          </div>
          <button onclick="removeItem(${index})" class="remove-item">✕</button>
        </div>
      `;
    }).join('');

    cartTotal.textContent = \`₹\${total.toLocaleString()}\`;
    cartFooter.style.display = 'block';
  }

  window.changeQty = function(index, delta) {
    if (cart[index]) {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
      updateCartCount();
      renderCart();
    }
  };

  window.removeItem = function(index) {
    if (cart[index]) {
      cart.splice(index, 1);
      updateCartCount();
      renderCart();
      showToast('Item removed');
    }
  };

  // Toast Notification
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
});

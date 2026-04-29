/* ============================================================
   app.js – Threads & Co Clothing Website
   Full interactivity: Products, Cart, Modal, Filters, Search
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===========================================================
  // PRODUCT DATA
  // ===========================================================
  const PRODUCTS = {
    kurtis: [
      {
        id: 'k1', name: 'Cotton Block Print Kurti', brand: 'EthnicWear Co',
        price: 1299, origPrice: 1799, discount: '28% off',
        image: 'https://images.unsplash.com/photo-1583391265882-99042b4b4556?w=600&auto=format&fit=crop',
        category: 'cotton', badge: 'New', badgeType: 'badge-new',
        colors: ['#E8C5A0','#A0C8E8','#C8A0E8'], sizes: ['XS','S','M','L','XL'],
        rating: 4.5, reviews: 128,
        desc: 'Elegant hand-block printed cotton kurti with intricate floral motif. Perfect for daily wear and casual outings.'
      },
      {
        id: 'k2', name: 'Embroidered Silk Kurti', brand: 'Naksha',
        price: 2499, origPrice: 3200, discount: '22% off',
        image: 'https://images.unsplash.com/photo-1617260029749-0d12e6988220?w=600&auto=format&fit=crop',
        category: 'silk', badge: '', badgeType: '',
        colors: ['#D4A853','#5C1A50','#1A3D5C'], sizes: ['S','M','L','XL','XXL'],
        rating: 4.8, reviews: 95,
        desc: 'Opulent pure silk kurti adorned with delicate zari embroidery. Ideal for festive occasions and parties.'
      },
      {
        id: 'k3', name: 'Floral Printed Kurti', brand: 'Rang Milan',
        price: 1099, origPrice: 1399, discount: '21% off',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop',
        category: 'printed', badge: 'Bestseller', badgeType: 'badge-best',
        colors: ['#FF9FB0','#A3E0B0','#FFFACD'], sizes: ['XS','S','M','L'],
        rating: 4.3, reviews: 214,
        desc: 'Vibrant all-over floral print on breathable rayon. Cheerful everyday styling at its best.'
      },
      {
        id: 'k4', name: 'Chanderi Silk Solid Kurti', brand: 'Weaves of India',
        price: 1899, origPrice: 2600, discount: '27% off',
        image: 'https://images.unsplash.com/photo-1610030469179-8dcab2801452?w=600&auto=format&fit=crop',
        category: 'silk', badge: '', badgeType: '',
        colors: ['#FAD6A5','#B5D8EB','#D8B5EB'], sizes: ['S','M','L','XL'],
        rating: 4.6, reviews: 78,
        desc: 'Lightweight Chanderi silk in solid hues. Timeless silhouette with golden border detailing.'
      },
      {
        id: 'k5', name: 'Anarkali Floor Length Kurti', brand: 'Dastaan',
        price: 3499, origPrice: 4500, discount: '22% off',
        image: 'https://images.unsplash.com/photo-1585848245367-bece89a81836?w=600&auto=format&fit=crop',
        category: 'anarkali', badge: 'Hot', badgeType: 'badge-hot',
        colors: ['#8B0000','#00416A','#2E4A1E'], sizes: ['S','M','L','XL','XXL'],
        rating: 4.9, reviews: 192,
        desc: 'Majestic floor-length Anarkali with full circle flare and thread embroidery on the yoke.'
      },
      {
        id: 'k6', name: 'Mirror Work Cotton Kurti', brand: 'Kutch Craft',
        price: 1699, origPrice: 2100, discount: '19% off',
        image: 'https://images.unsplash.com/photo-1594953931168-3d14ab521598?w=600&auto=format&fit=crop',
        category: 'embroidered', badge: '', badgeType: '',
        colors: ['#FF8C42','#4A90D9','#5CAD5C'], sizes: ['XS','S','M','L'],
        rating: 4.4, reviews: 67,
        desc: 'Traditional Gujarati mirror-work kurti in bright hues. Each piece uniquely handcrafted.'
      },
      {
        id: 'k7', name: 'Batik Dye Long Kurti', brand: 'Rang Reza',
        price: 1449, origPrice: 1800, discount: '20% off',
        image: 'https://images.unsplash.com/photo-1583391733958-d25e07fac044?w=600&auto=format&fit=crop',
        category: 'printed', badge: 'New', badgeType: 'badge-new',
        colors: ['#4A6FA5','#8B5E52','#596C3E'], sizes: ['S','M','L','XL'],
        rating: 4.2, reviews: 41,
        desc: 'Hand-resist batik dyed kurti in earthy shades. Every piece carries a unique pattern by the artisan.'
      },
      {
        id: 'k8', name: 'Embroidered Cotton Straight Kurti', brand: 'Naksha',
        price: 1999, origPrice: 2600, discount: '23% off',
        image: 'https://images.unsplash.com/photo-1599026771092-23c8e4d3db2e?w=600&auto=format&fit=crop',
        category: 'embroidered', badge: '', badgeType: '',
        colors: ['#FFFCEA','#F0E6FF','#E6FFF0'], sizes: ['XS','S','M','L','XL'],
        rating: 4.7, reviews: 88,
        desc: 'Straight-cut cotton kurti with dense thread embroidery at the neckline and hem. Versatile and elegant.'
      }
    ],

    jeans: [
      {
        id: 'j1', name: 'High-Waist Skinny Jeans', brand: 'DenimZen',
        price: 1499, origPrice: 1999, discount: '25% off',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop',
        category: 'skinny', badge: '', badgeType: '',
        colors: ['#1A1F36','#4A6D9A','#808080'], sizes: ['26','28','30','32','34','36'],
        rating: 4.5, reviews: 302,
        desc: 'Stretchable high-waist skinny jeans that hug your curves perfectly. Great for all-day comfort.'
      },
      {
        id: 'j2', name: 'Vintage Wide Leg Jeans', brand: 'Retro Denim',
        price: 1899, origPrice: 2499, discount: '24% off',
        image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600&auto=format&fit=crop',
        category: 'wide-leg', badge: 'New', badgeType: 'badge-new',
        colors: ['#B0B8C8','#F5F1E0','#3D2B1F'], sizes: ['24','26','28','30','32'],
        rating: 4.7, reviews: 185,
        desc: 'Flowing wide-leg silhouette inspired by 70s fashion. High-rise fit with a relaxed, airy drape.'
      },
      {
        id: 'j3', name: 'Distressed Boyfriend Jeans', brand: 'Urban Threads',
        price: 1699, origPrice: 2299, discount: '26% off',
        image: 'https://images.unsplash.com/photo-1604176467026-64d4ec6d67fb?w=600&auto=format&fit=crop',
        category: 'boyfriend', badge: 'Sale', badgeType: 'badge-sale',
        colors: ['#7FA0C8','#2B2D42','#C8A07A'], sizes: ['26','28','30','32','34'],
        rating: 4.3, reviews: 143,
        desc: 'Relaxed boyfriend fit with artful distressing. Pair with a crop top for effortless streetwear vibes.'
      },
      {
        id: 'j4', name: 'Classic Flared Jeans', brand: 'DenimZen',
        price: 1599, origPrice: 2100, discount: '24% off',
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop',
        category: 'flared', badge: '', badgeType: '',
        colors: ['#1A1F36','#5B8EBF','#A0C3D4'], sizes: ['26','28','30','32','34'],
        rating: 4.6, reviews: 211,
        desc: 'Retro-inspired flared jeans with a modern mid-rise cut. Flattering silhouette for all body types.'
      },
      {
        id: 'j5', name: 'Mom Fit High-Rise Jeans', brand: 'Comfort Denim',
        price: 1799, origPrice: 2300, discount: '22% off',
        image: 'https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=600&auto=format&fit=crop',
        category: 'mom', badge: 'Bestseller', badgeType: 'badge-best',
        colors: ['#DDEAF6','#2B2B2B','#8B6E52'], sizes: ['26','28','30','32','34','36'],
        rating: 4.8, reviews: 388,
        desc: 'Classic tapered mom jeans with a super-high waist and roomy seat. Casual & classy all at once.'
      },
      {
        id: 'j6', name: 'Straight Leg Denim Jeans', brand: 'Core Denim',
        price: 1399, origPrice: 1800, discount: '22% off',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop',
        category: 'skinny', badge: '', badgeType: '',
        colors: ['#384655','#C0BFB3','#6B4226'], sizes: ['26','28','30','32','34'],
        rating: 4.4, reviews: 156,
        desc: 'Clean straight-leg cut in premium rigid denim. Versatile enough to dress up or down.'
      },
      {
        id: 'j7', name: 'Cropped Flared Jeans', brand: 'Retro Denim',
        price: 1699, origPrice: 2200, discount: '23% off',
        image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&auto=format&fit=crop',
        category: 'flared', badge: 'Hot', badgeType: 'badge-hot',
        colors: ['#212640','#B0A998','#9A6B4B'], sizes: ['24','26','28','30','32'],
        rating: 4.5, reviews: 99,
        desc: 'Ankle-length crop with subtle flare in washed denim. Show off your footwear in style.'
      },
      {
        id: 'j8', name: 'Paperbag Waist Jeans', brand: 'Urban Threads',
        price: 1849, origPrice: 2400, discount: '23% off',
        image: 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&auto=format&fit=crop',
        category: 'wide-leg', badge: 'New', badgeType: 'badge-new',
        colors: ['#CBBFA7','#2E2E2E','#497C8A'], sizes: ['26','28','30','32'],
        rating: 4.3, reviews: 71,
        desc: 'Trendy paperbag waist with a tie-belt and relaxed wide leg. Editorial-worthy everyday denim.'
      }
    ],

    tops: [
      {
        id: 't1', name: 'Floral Ruffle Crop Top', brand: 'VivaStyle',
        price: 899, origPrice: 1199, discount: '25% off',
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop',
        category: 'crop', badge: '', badgeType: '',
        colors: ['#FFB7C5','#FFF5BA','#C8E6C9'], sizes: ['XS','S','M','L'],
        rating: 4.3, reviews: 167,
        desc: 'Dreamy floral ruffle crop top in soft georgette. Flattering and feminine for day or night.'
      },
      {
        id: 't2', name: 'Off-Shoulder Ribbed Top', brand: 'Minimal Co',
        price: 999, origPrice: 1299, discount: '23% off',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop',
        category: 'off-shoulder', badge: 'Trending', badgeType: 'badge-hot',
        colors: ['#F5F5F5','#2C2C54','#E8D5B7'], sizes: ['XS','S','M','L','XL'],
        rating: 4.6, reviews: 289,
        desc: 'Stretch ribbed fabric in a chic off-shoulder cut. Elevate casual looks effortlessly.'
      },
      {
        id: 't3', name: 'Solid Satin Wrap Top', brand: 'Luxe Label',
        price: 1299, origPrice: 1699, discount: '24% off',
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&auto=format&fit=crop',
        category: 'solid', badge: '', badgeType: '',
        colors: ['#B5179E','#4361EE','#F77F00'], sizes: ['XS','S','M','L'],
        rating: 4.5, reviews: 122,
        desc: 'Buttery satin wrap top with a deep V-neck and adjustable waist tie. Polished and versatile.'
      },
      {
        id: 't4', name: 'Printed Peplum Top', brand: 'VivaStyle',
        price: 1199, origPrice: 1599, discount: '25% off',
        image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600&auto=format&fit=crop',
        category: 'floral', badge: 'New', badgeType: 'badge-new',
        colors: ['#FFCED4','#CEE8FF','#D4FFCE'], sizes: ['S','M','L','XL'],
        rating: 4.2, reviews: 56,
        desc: 'Lively all-over print with a flattering peplum hem. Pairs perfectly with any bottom wear.'
      },
      {
        id: 't5', name: 'Oversized Graphic Tee', brand: 'Street Edit',
        price: 799, origPrice: 999, discount: '20% off',
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop',
        category: 'oversized', badge: 'Sale', badgeType: 'badge-sale',
        colors: ['#FFFFFF','#1A1A2E','#F26419'], sizes: ['S','M','L','XL','XXL'],
        rating: 4.1, reviews: 244,
        desc: 'Super-relaxed oversized tee with bold graphic print. The ultimate off-duty staple.'
      },
      {
        id: 't6', name: 'Halter Neck Crop Top', brand: 'Minimal Co',
        price: 1099, origPrice: 1399, discount: '21% off',
        image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&auto=format&fit=crop',
        category: 'crop', badge: 'Hot', badgeType: 'badge-hot',
        colors: ['#FF6B6B','#4ECDC4','#1A1A2E'], sizes: ['XS','S','M','L'],
        rating: 4.4, reviews: 138,
        desc: 'Figure-flattering halter neck with a cropped silhouette. Goes great with high-waist jeans or skirts.'
      },
      {
        id: 't7', name: 'Floral Linen Shirt Top', brand: 'Earthy Weaves',
        price: 1399, origPrice: 1799, discount: '22% off',
        image: 'https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=600&auto=format&fit=crop',
        category: 'floral', badge: '', badgeType: '',
        colors: ['#F5E6D3','#D3E8F5','#F5D3D3'], sizes: ['S','M','L','XL'],
        rating: 4.5, reviews: 83,
        desc: 'Breathable linen button-down with painterly floral print. Elegant and effortlessly relaxed.'
      },
      {
        id: 't8', name: 'Ribbed Solid Turtleneck', brand: 'Luxe Label',
        price: 1149, origPrice: 1499, discount: '23% off',
        image: 'https://images.unsplash.com/photo-1611911813383-67769b37a149?w=600&auto=format&fit=crop',
        category: 'solid', badge: 'New', badgeType: 'badge-new',
        colors: ['#1B1B2F','#E8D5B7','#C5796D'], sizes: ['XS','S','M','L','XL'],
        rating: 4.7, reviews: 107,
        desc: 'Snug ribbed turtleneck in premium cotton blend. A minimalist essential for any occasion.'
      }
    ]
  };

  // Cart & Wishlist state
  const cart = [];
  const wishlist = new Set();

  // Current modal product
  let currentModalProduct = null;
  let selectedSize = null;

  // ===========================================================
  // DOM References
  // ===========================================================
  const navbar       = document.getElementById('navbar');
  const hamburger    = document.getElementById('hamburger');
  const navLinks     = document.getElementById('navLinks');
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay= document.getElementById('searchOverlay');
  const closeSearch  = document.getElementById('closeSearch');
  const searchInput  = document.getElementById('searchInput');
  const searchResults= document.getElementById('searchResults');
  const cartToggle   = document.getElementById('cartToggle');
  const cartSide     = document.getElementById('cartSide');
  const sideOverlay  = document.getElementById('sideOverlay');
  const closeCartSide= document.getElementById('closeCartSide');
  const cartBody     = document.getElementById('cartBody');
  const cartCount    = document.getElementById('cartCount');
  const cartBadge    = document.getElementById('cartBadge');
  const cartFt       = document.getElementById('cartFt');
  const cartTotal    = document.getElementById('cartTotal');
  const wishBadge    = document.getElementById('wishBadge');
  const toast        = document.getElementById('toast');
  const modalBackdrop= document.getElementById('modalBackdrop');
  const productModal = document.getElementById('productModal');
  const modalClose   = document.getElementById('modalClose');
  const nlForm       = document.getElementById('nlForm');
  const heroPrev     = document.getElementById('heroPrev');
  const heroNext     = document.getElementById('heroNext');
  const heroDots     = document.getElementById('heroDots');

  // ===========================================================
  // NAVBAR SCROLL
  // ===========================================================
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('stuck', window.scrollY > 50);
  });

  // ===========================================================
  // MOBILE HAMBURGER
  // ===========================================================
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ===========================================================
  // HERO SLIDER
  // ===========================================================
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');
  let current  = 0;
  let slideTimer;

  function goToSlide(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAutoSlide() {
    slideTimer = setInterval(() => goToSlide(current + 1), 5000);
  }

  heroPrev.addEventListener('click', () => { clearInterval(slideTimer); goToSlide(current - 1); startAutoSlide(); });
  heroNext.addEventListener('click', () => { clearInterval(slideTimer); goToSlide(current + 1); startAutoSlide(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { clearInterval(slideTimer); goToSlide(+dot.dataset.index); startAutoSlide(); });
  });

  startAutoSlide();

  // ===========================================================
  // SEARCH
  // ===========================================================
  searchToggle.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    searchInput.focus();
    renderSearchSuggestions();
  });

  closeSearch.addEventListener('click', () => searchOverlay.classList.remove('open'));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchOverlay.classList.remove('open');
      closeModal();
    }
  });

  function renderSearchSuggestions(query = '') {
    const all = [...PRODUCTS.kurtis, ...PRODUCTS.jeans, ...PRODUCTS.tops];
    const filtered = query
      ? all.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
      : [
          { id: 'sq1', name: 'Cotton Kurtis' }, { id: 'sq2', name: 'Wide Leg Jeans' },
          { id: 'sq3', name: 'Crop Tops' },     { id: 'sq4', name: 'Floral Tops' },
          { id: 'sq5', name: 'Silk Kurtis' },   { id: 'sq6', name: 'Boyfriend Jeans' }
        ];
    searchResults.innerHTML = filtered.slice(0, 8).map(p =>
      `<button class="search-chip">${p.name}</button>`
    ).join('');
  }

  searchInput.addEventListener('input', e => renderSearchSuggestions(e.target.value));

  // ===========================================================
  // RENDER PRODUCTS
  // ===========================================================
  function renderCard(product) {
    const starsHtml = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');
    return `
      <div class="prod-card" data-id="${product.id}" data-cat="${product.category}">
        <div class="card-img-wrap">
          <img class="card-img" src="${product.image}" alt="${product.name}" loading="lazy" />
          ${product.badge ? `<span class="card-badge ${product.badgeType}">${product.badge}</span>` : ''}
          <div class="card-actions">
            <button class="qa-btn wish-btn ${wishlist.has(product.id) ? 'active' : ''}"
              data-id="${product.id}" title="Wishlist">
              ${wishlist.has(product.id) ? '❤️' : '🤍'}
            </button>
            <button class="qa-btn view-btn" data-id="${product.id}" title="Quick View">👁️</button>
          </div>
          <button class="quick-add" data-id="${product.id}">+ Quick Add</button>
        </div>
        <div class="card-body">
          <p class="card-brand">${product.brand}</p>
          <h3 class="card-name">${product.name}</h3>
          <div class="card-colors">
            ${product.colors.map(c => `<span class="cdot" style="background:${c}" title="${c}"></span>`).join('')}
          </div>
          <div class="card-foot">
            <div class="card-prices">
              <span class="c-price">₹${product.price.toLocaleString()}</span>
              <span class="c-orig">₹${product.origPrice.toLocaleString()}</span>
              <span class="c-disc">${product.discount}</span>
            </div>
            <span class="c-star">⭐ ${product.rating} (${product.reviews})</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderGrid(containerId, section) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = PRODUCTS[section].map(renderCard).join('');
    attachCardEvents(container, section);
  }

  function attachCardEvents(container, section) {
    // Wishlist buttons
    container.querySelectorAll('.wish-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.dataset.id;
        if (wishlist.has(id)) { wishlist.delete(id); showToast('Removed from Wishlist'); }
        else { wishlist.add(id); showToast('Added to Wishlist ❤️'); }
        btn.textContent = wishlist.has(id) ? '❤️' : '🤍';
        btn.classList.toggle('active', wishlist.has(id));
        wishBadge.textContent = wishlist.size;
      });
    });

    // Quick view buttons
    container.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', e => { e.stopPropagation(); openModal(btn.dataset.id); });
    });

    // Quick add buttons
    container.querySelectorAll('.quick-add').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        addToCart(btn.dataset.id, null);
      });
    });

    // Card click → open modal
    container.querySelectorAll('.prod-card').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.id));
    });
  }

  renderGrid('kurti-grid', 'kurtis');
  renderGrid('jeans-grid', 'jeans');
  renderGrid('tops-grid',  'tops');

  // ===========================================================
  // FILTER BUTTONS
  // ===========================================================
  document.querySelectorAll('.filter-bar').forEach(bar => {
    bar.querySelectorAll('.fbtn').forEach(btn => {
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        const grid = bar.nextElementSibling;
        grid.querySelectorAll('.prod-card').forEach(card => {
          if (filter === 'all' || card.dataset.cat === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  });

  // ===========================================================
  // PRODUCT MODAL
  // ===========================================================
  function findProduct(id) {
    return [
      ...PRODUCTS.kurtis, ...PRODUCTS.jeans, ...PRODUCTS.tops
    ].find(p => p.id === id);
  }

  function openModal(id) {
    const p = findProduct(id);
    if (!p) return;
    currentModalProduct = p;
    selectedSize = null;

    document.getElementById('modalImg').src = p.image;
    document.getElementById('modalImg').alt = p.name;
    document.getElementById('modalName').textContent = p.name;
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalPrice').textContent = `₹${p.price.toLocaleString()}`;
    document.getElementById('modalOrig').textContent = `₹${p.origPrice.toLocaleString()}`;
    document.getElementById('modalDisc').textContent = p.discount;

    const badge = document.getElementById('modalBadge');
    badge.textContent = p.badge;
    badge.className = `modal-badge ${p.badgeType}`;

    // Sizes
    const sizeBtns = document.getElementById('sizeBtns');
    sizeBtns.innerHTML = p.sizes.map(s => `<button class="sz-btn" data-size="${s}">${s}</button>`).join('');
    sizeBtns.querySelectorAll('.sz-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.querySelectorAll('.sz-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
      });
    });

    // Colors
    const swatches = document.getElementById('colorSwatches');
    swatches.innerHTML = p.colors.map(c =>
      `<span class="cs-swatch" style="background:${c}" title="${c}"></span>`
    ).join('');
    swatches.querySelectorAll('.cs-swatch').forEach(s => {
      s.addEventListener('click', () => {
        swatches.querySelectorAll('.cs-swatch').forEach(sw => sw.classList.remove('active'));
        s.classList.add('active');
      });
    });

    // Update modal wishlist button
    const wBtn = document.getElementById('modalWishlist');
    wBtn.textContent = wishlist.has(p.id) ? '❤️ Wishlisted' : '🤍 Wishlist';

    modalBackdrop.classList.add('open');
    productModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    productModal.classList.remove('open');
    document.body.style.overflow = '';
    currentModalProduct = null;
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.getElementById('modalAddCart').addEventListener('click', () => {
    if (!currentModalProduct) return;
    addToCart(currentModalProduct.id, selectedSize);
    closeModal();
  });

  document.getElementById('modalWishlist').addEventListener('click', () => {
    if (!currentModalProduct) return;
    const id = currentModalProduct.id;
    if (wishlist.has(id)) { wishlist.delete(id); showToast('Removed from Wishlist'); }
    else { wishlist.add(id); showToast('Added to Wishlist ❤️'); }
    document.getElementById('modalWishlist').textContent = wishlist.has(id) ? '❤️ Wishlisted' : '🤍 Wishlist';
    wishBadge.textContent = wishlist.size;
  });

  // ===========================================================
  // CART
  // ===========================================================
  function addToCart(id, size) {
    const p = findProduct(id);
    if (!p) return;
    const key = `${id}-${size || 'no-size'}`;
    const existing = cart.find(item => item.key === key);
    if (existing) { existing.qty += 1; }
    else { cart.push({ ...p, qty: 1, size: size || 'One Size', key }); }
    updateCartCount();
    showToast(`🛒 Added to Cart!`);
  }

  function updateCartCount() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    cartCount.textContent = total;
    cartBadge.textContent = total;
  }

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <span>🛍️</span>
          <p>Your cart is empty</p>
          <button onclick="document.getElementById('closeCartSide').click()" class="btn btn-gold">Start Shopping</button>
        </div>`;
      cartFt.style.display = 'none';
      return;
    }
    let total = 0;
    cartBody.innerHTML = cart.map((item, i) => {
      total += item.price * item.qty;
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="ci-info">
            <h4>${item.name}</h4>
            <p class="ci-size">Size: ${item.size}</p>
            <p>₹${item.price.toLocaleString()}</p>
            <div class="ci-qty">
              <button onclick="changeQty(${i}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${i}, 1)">+</button>
            </div>
          </div>
          <button class="ci-remove" onclick="removeCartItem(${i})">✕</button>
        </div>`;
    }).join('');
    cartTotal.textContent = `₹${total.toLocaleString()}`;
    cartFt.style.display = 'block';
  }

  window.changeQty = function(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    updateCartCount();
    renderCart();
  };

  window.removeCartItem = function(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
    showToast('Item removed');
  };

  cartToggle.addEventListener('click', () => {
    renderCart();
    cartSide.classList.add('open');
    sideOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  function closeCart() {
    cartSide.classList.remove('open');
    sideOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  closeCartSide.addEventListener('click', closeCart);
  sideOverlay.addEventListener('click', closeCart);

  // ===========================================================
  // NEWSLETTER FORM
  // ===========================================================
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('🎉 Subscribed! Thank you.');
    nlForm.reset();
  });

  // ===========================================================
  // LOAD MORE BUTTONS (simulate showing hidden items)
  // ===========================================================
  ['Kurtis', 'Jeans', 'Tops'].forEach(cat => {
    const btn = document.getElementById(`loadMore${cat}`);
    if (!btn) return;
    btn.addEventListener('click', () => {
      showToast(`✨ All ${cat} are displayed!`);
    });
  });

  // ===========================================================
  // TOAST NOTIFICATION
  // ===========================================================
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // ===========================================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // ===========================================================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = '0s';
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.prod-card, .tile, .offer-card').forEach(el => observer.observe(el));

  // ===========================================================
  // ACTIVE NAV LINK ON SCROLL
  // ===========================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const scrollSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(sec => scrollSpy.observe(sec));

});

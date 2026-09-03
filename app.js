/* ==========================================================================
   VELTERO — LUXURY STREETWEAR APPLICATION ENGINE & MOTION ENGINE
   ========================================================================== */

// --- Currency Multipliers & Symbols ---
const CURRENCIES = {
  INR: { symbol: '₹', rate: 1.0 },
  USD: { symbol: '$', rate: 0.012 },
  EUR: { symbol: '€', rate: 0.011 },
  GBP: { symbol: '£', rate: 0.0095 }
};

let currentCurrency = 'INR';

// --- Product Database with Dual Alternate Images ---
const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Oversized T-Shirt',
    category: 'tops',
    categoryName: 'Tops',
    priceINR: 1999,
    tag: 'Signature Essential',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    description: 'Heavyweight organic cotton. Relaxed silhouette. Built for everyday confidence and structured drape.',
    specs: '280 GSM • 100% Organic Cotton • Drop Shoulder Fit'
  },
  {
    id: 'prod-2',
    name: 'Premium Hoodie',
    category: 'tops',
    categoryName: 'Tops',
    priceINR: 3999,
    tag: 'Heavyweight Fleece',
    badge: 'New Drop',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
    description: 'Soft brushed fleece. Clean double-lined hood structure. Designed for supreme comfort and thermal warmth.',
    specs: '500 GSM • Custom Double Hood • Matte Metal Aglets'
  },
  {
    id: 'prod-3',
    name: 'Heavyweight Sweatshirt',
    category: 'tops',
    categoryName: 'Tops',
    priceINR: 2999,
    tag: 'Minimal Branding',
    badge: 'Core Collection',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
    description: 'Premium construction. Minimal tonal embroidery. Timeless styling with double-stitched ribbing.',
    specs: '450 GSM • Pre-shrunk French Terry • Tonal Logo'
  },
  {
    id: 'prod-4',
    name: 'Varsity Jacket',
    category: 'outerwear',
    categoryName: 'Outerwear',
    priceINR: 5000,
    tag: 'Iconic Outerwear',
    badge: 'Limited Release',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1000&auto=format&fit=crop',
    description: 'Modern interpretation of a classic icon. Hand-tailored wool blend body with supple calfskin trim.',
    specs: 'Melton Wool & Calfskin • Custom Snap Buttons • Satin Lining'
  },
  {
    id: 'prod-5',
    name: 'Cargo Pants',
    category: 'bottoms',
    categoryName: 'Bottoms',
    priceINR: 3499,
    tag: 'Tailored Streetwear',
    badge: 'High Demand',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=1000&auto=format&fit=crop',
    description: 'Functional design with modular cargo pockets and contemporary relaxed taper fit.',
    specs: '320 GSM Cotton Twill • Ankle Drawcords • YKK Hardware'
  },
  {
    id: 'prod-6',
    name: 'Baggy Denim Jeans',
    category: 'bottoms',
    categoryName: 'Bottoms',
    priceINR: 4499,
    tag: 'Relaxed Fit',
    badge: 'New Drop',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=1000&auto=format&fit=crop',
    description: 'Heavyweight rigid denim. Relaxed architectural silhouette. Built for everyday confidence and structured drape.',
    specs: '450 GSM • 100% Organic Denim • Tapered Ankle Cut'
  },
  {
    id: 'prod-7',
    name: 'Essential Emblem Cap',
    category: 'accessories',
    categoryName: 'Accessories',
    priceINR: 1500,
    tag: 'Everyday Accessory',
    badge: 'Essential',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop',
    imageHover: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1000&auto=format&fit=crop',
    description: 'Minimal detailing with subtle tonal emblem. Everyday versatility with adjustable brass clasp.',
    specs: 'Heavy Cotton Canvas • Curved Visor • Engraved Clasp'
  }
];

// --- Cart & Modal State ---
let cart = [];
let activeQuickViewProduct = null;
let activeSelectedSize = 'M';

// --- Format Currency ---
function formatPrice(amountINR) {
  const currencyInfo = CURRENCIES[currentCurrency] || CURRENCIES.INR;
  const converted = Math.round(amountINR * currencyInfo.rate);
  return `${currencyInfo.symbol}${converted.toLocaleString('en-IN')}`;
}

// --- Preloader Sequence ---
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloader-fill');
  if (!preloader || !fill) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 25) + 15;
    if (progress >= 100) {
      progress = 100;
      fill.style.width = '100%';
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('fade-out');
        triggerInitialEntrance();
      }, 400);
    } else {
      fill.style.width = `${progress}%`;
    }
  }, 120);
}

function triggerInitialEntrance() {
  const revealElements = document.querySelectorAll('.hero .reveal-up');
  revealElements.forEach(el => {
    const delay = parseInt(el.getAttribute('data-delay') || '0');
    setTimeout(() => {
      el.classList.add('active');
    }, delay);
  });
}

// --- Custom Magnetic Cursor & Glow Engine ---
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const glow = document.getElementById('cursor-glow');
  if (!cursor || !glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function renderCursor() {
    // Smooth lerp physics
    cursorX += (mouseX - cursorX) * 0.22;
    cursorY += (mouseY - cursorY) * 0.22;
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;

    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Magnetic Button Hover Effects
  const magneticItems = document.querySelectorAll('.btn-magnetic, .product-card, .lookbook-card, .social-link');
  magneticItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
    });
    item.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      item.style.transform = '';
    });
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const itemCenterX = rect.left + rect.width / 2;
      const itemCenterY = rect.top + rect.height / 2;
      const distanceX = e.clientX - itemCenterX;
      const distanceY = e.clientY - itemCenterY;

      if (item.classList.contains('btn-magnetic')) {
        item.style.transform = `translate3d(${distanceX * 0.15}px, ${distanceY * 0.15}px, 0)`;
      }
    });
  });
}

// --- Render Product Cards with Dual Image Hover ---
function renderProducts(filterCategory = 'all') {
  const container = document.getElementById('products-grid');
  if (!container) return;

  const filtered = filterCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filterCategory);

  container.innerHTML = filtered.map(p => `
    <article class="product-card btn-magnetic reveal-up" data-id="${p.id}">
      <div class="product-image-wrap">
        <span class="product-badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name}" class="product-img-primary" loading="lazy">
        <img src="${p.imageHover}" alt="${p.name} Detail Angle" class="product-img-hover" loading="lazy">
        <div class="product-actions-overlay">
          <button class="quick-view-btn" onclick="openQuickView('${p.id}')">Quick View</button>
          <button class="add-bag-icon-btn" onclick="addToCartDirect('${p.id}')" title="Add to Bag">
            <i class="ri-shopping-bag-line"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryName} • ${p.tag}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.priceINR)}</span>
          <span class="product-specs-tag">${p.specs.split('•')[0]}</span>
        </div>
      </div>
    </article>
  `).join('');

  // Re-observe newly created elements
  observeScrollElements();
}

// --- Category Filter Handler ---
function setupFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      renderProducts(category);
    });
  });
}

// --- Scroll Reveal & Intersection Observer ---
function observeScrollElements() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale, .mask-reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay') || '0');
        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => observer.observe(el));
}

// --- Animated Counter for Stats ---
function initStatsCounter() {
  const statCards = document.querySelectorAll('.stat-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numberEl = entry.target.querySelector('.stat-number');
        if (numberEl) {
          const target = parseInt(numberEl.getAttribute('data-target') || '0');
          animateCount(numberEl, 0, target, 1500);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  statCards.forEach(card => observer.observe(card));
}

function animateCount(el, start, end, duration) {
  let startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    el.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = end;
    }
  }
  requestAnimationFrame(step);
}

// --- Horizontal Scroll Lookbook Engine ---
function initHorizontalLookbook() {
  const section = document.getElementById('lookbook');
  const track = document.getElementById('lookbook-track');
  const bgText = document.getElementById('lookbook-bg-text');
  if (!section || !track) return;

  function onScroll() {
    if (window.innerWidth <= 768) return; // Standard vertical layout on mobile

    const sectionRect = section.getBoundingClientRect();
    const sectionHeight = section.offsetHeight - window.innerHeight;

    if (sectionRect.top <= 0 && sectionRect.bottom >= window.innerHeight) {
      const scrollProgress = Math.abs(sectionRect.top) / sectionHeight;
      const maxTranslate = track.scrollWidth - window.innerWidth + 100;
      const translateVal = scrollProgress * maxTranslate;

      track.style.transform = `translate3d(-${translateVal}px, 0, 0)`;

      if (bgText) {
        bgText.style.transform = `translate3d(${scrollProgress * -250}px, -50%, 0)`;
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

// --- Interactive 3D Garment Inspector ---
function init3DGarmentInspector() {
  const card = document.getElementById('garment-3d-card');
  if (!card) return;

  const inner = card.querySelector('.card-3d-inner');
  const glow = card.querySelector('.card-3d-glow');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -18;
    const rotateY = ((x - centerX) / centerX) * 18;

    inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    if (glow) {
      glow.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`);
      glow.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`);
    }
  });

  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

// --- Testimonial Slider Engine ---
function initTestimonialSlider() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (cards.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;

  function showSlide(index) {
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;

    cards.forEach((c, i) => {
      c.classList.toggle('active', i === index);
    });

    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });

    currentIndex = index;
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  function stopAutoPlay() {
    if (autoTimer) clearInterval(autoTimer);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index') || '0');
      showSlide(idx);
      startAutoPlay();
    });
  });

  startAutoPlay();
}

// --- Mobile Navigation Drawer Toggle ---
function toggleMobileNav() {
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!drawer) return;
  const isActive = drawer.classList.toggle('active');
  document.body.style.overflow = isActive ? 'hidden' : '';
}

// --- Quick View Modal Handler ---
function openQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  activeQuickViewProduct = prod;
  activeSelectedSize = 'M';

  document.getElementById('modal-img').src = prod.image;
  document.getElementById('modal-category').textContent = `${prod.categoryName} — ${prod.tag}`;
  document.getElementById('modal-title').textContent = prod.name;
  document.getElementById('modal-price').textContent = formatPrice(prod.priceINR);
  document.getElementById('modal-desc').textContent = prod.description;
  document.getElementById('modal-specs').textContent = `Garment Specifications: ${prod.specs}`;

  const sizeBtns = document.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-size') === 'M');
  });

  const modal = document.getElementById('quick-view-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function setupSizeSelector() {
  const sizeBtns = document.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeSelectedSize = btn.getAttribute('data-size');
    });
  });
}

// --- Shopping Bag Operations ---
function addToCartDirect(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (prod) {
    addToCart(prod, 'M');
  }
}

function addToCartFromModal() {
  if (activeQuickViewProduct) {
    addToCart(activeQuickViewProduct, activeSelectedSize);
    closeQuickView();
  }
}

function addToCart(product, size) {
  const existingIndex = cart.findIndex(item => item.product.id === product.id && item.size === size);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ product, size, quantity: 1 });
  }

  updateCartUI();
  showToast(`Added ${product.name} (${size}) to your bag`);
  openCartDrawer();
}

function updateCartQuantity(index, change) {
  if (cart[index]) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }
  updateCartUI();
}

function updateCartUI() {
  const cartBody = document.getElementById('cart-body');
  const cartCount = document.getElementById('cart-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  if (!cartBody || !cartCount || !cartSubtotal) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  const subtotalINR = cart.reduce((sum, item) => sum + (item.product.priceINR * item.quantity), 0);
  cartSubtotal.textContent = formatPrice(subtotalINR);

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <i class="ri-shopping-bag-3-line"></i>
        <p>Your shopping bag is currently empty.</p>
        <button class="btn btn-outline btn-magnetic" style="margin-top: 1.5rem;" onclick="closeCartDrawer()">Explore Collection</button>
      </div>
    `;
    return;
  }

  cartBody.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-details">
        <div>
          <div class="cart-item-title">${item.product.name}</div>
          <div class="cart-item-size">Size: ${item.size}</div>
        </div>
        <div class="cart-item-bottom">
          <div class="cart-qty-control">
            <button class="qty-btn" onclick="updateCartQuantity(${idx}, -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQuantity(${idx}, 1)">+</button>
          </div>
          <div class="cart-item-price">${formatPrice(item.product.priceINR * item.quantity)}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function openCartDrawer() {
  document.getElementById('cart-drawer-backdrop').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-backdrop').classList.remove('active');
  document.body.style.overflow = '';
}

function checkoutSimulator() {
  if (cart.length === 0) {
    showToast('Your bag is empty');
    return;
  }
  showToast('Initiating secure VELTERO checkout...');
  setTimeout(() => {
    alert('Thank you for choosing VELTERO. Your order reservation has been placed.');
    cart = [];
    updateCartUI();
    closeCartDrawer();
  }, 1000);
}

// --- Currency Switcher ---
function setupCurrencySelector() {
  const select = document.getElementById('currency-select');
  if (!select) return;
  select.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    renderProducts(document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all');
    updateCartUI();
    if (activeQuickViewProduct) {
      document.getElementById('modal-price').textContent = formatPrice(activeQuickViewProduct.priceINR);
    }
  });
}

// --- Toast Manager ---
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="ri-checkbox-circle-line" style="color: var(--accent-gold); font-size: 1.2rem;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- Craftsmanship Hotspots ---
function setupCraftsmanshipHotspots() {
  const pins = document.querySelectorAll('.hotspot-pin');
  const cards = document.querySelectorAll('.craft-card');

  pins.forEach(pin => {
    pin.addEventListener('click', () => {
      const targetId = pin.getAttribute('data-target');
      pins.forEach(p => p.classList.remove('active'));
      cards.forEach(c => c.classList.remove('active'));

      pin.classList.add('active');
      const targetCard = document.getElementById(targetId);
      if (targetCard) {
        targetCard.classList.add('active');
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

// --- Header Scroll Effect ---
function setupHeaderScroll() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// --- Community Newsletter Form ---
function setupCommunityForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    if (input && input.value) {
      showToast('Welcome to the VELTERO VIP Inner Circle.');
      input.value = '';
    }
  });
}

// --- VELTERO Editorial Blog Engine ---
let activeBlogId = null;

function renderBlogSnippets(categoryFilter = 'all') {
  const gridContainer = document.getElementById('blog-grid');
  const leadContainer = document.getElementById('blog-featured-lead');
  if (!gridContainer || typeof BLOGS === 'undefined') return;

  const filtered = categoryFilter === 'all'
    ? BLOGS
    : BLOGS.filter(b => b.category === categoryFilter);

  if (filtered.length === 0) {
    gridContainer.innerHTML = '<p style="color:var(--text-muted); text-align:center; grid-column: 1/-1;">No articles found in this category.</p>';
    if (leadContainer) leadContainer.innerHTML = '';
    return;
  }

  // If showing "all", render the top article as a luxury split lead feature banner!
  if (categoryFilter === 'all' && leadContainer) {
    const featured = filtered[0];
    const gridItems = filtered.slice(1);

    leadContainer.innerHTML = `
      <div class="featured-blog-card btn-magnetic" onclick="openBlogReader('${featured.id}')">
        <div class="featured-blog-img-wrap">
          <span class="blog-category-tag">EDITOR'S CHOICE • ${featured.category}</span>
          <img src="${featured.heroImage}" alt="${featured.title}">
        </div>
        <div class="featured-blog-content">
          <div class="blog-card-meta">
            <span><i class="ri-fire-line" style="color:var(--accent-gold);"></i> FEATURED MASTERCLASS</span>
            <span>•</span>
            <span><i class="ri-time-line"></i> ${featured.readTime}</span>
          </div>
          <h3 class="featured-blog-title">${featured.title}</h3>
          <p class="featured-blog-excerpt">${featured.excerpt}</p>
          <div class="featured-blog-footer">
            <div class="author-badge-sm">
              <i class="ri-user-star-line"></i>
              <span>${featured.author}</span>
            </div>
            <button class="btn btn-primary btn-magnetic" style="padding: 0.6rem 1.4rem; font-size:0.8rem;">Read Masterclass <i class="ri-arrow-right-line"></i></button>
          </div>
        </div>
      </div>
    `;

    gridContainer.innerHTML = gridItems.map((blog, idx) => `
      <article class="blog-card btn-magnetic reveal-up" data-delay="${(idx % 3) * 100}" onclick="openBlogReader('${blog.id}')">
        <div class="blog-card-img-wrap">
          <span class="blog-category-tag">${blog.category}</span>
          <img src="${blog.heroImage}" alt="${blog.title}" loading="lazy">
          <div class="blog-card-overlay">
            <span class="read-article-badge">Read Full Article <i class="ri-arrow-right-line"></i></span>
          </div>
        </div>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span><i class="ri-time-line"></i> ${blog.readTime}</span>
            <span>•</span>
            <span>${blog.publishedDate}</span>
          </div>
          <h3 class="blog-card-title">${blog.title}</h3>
          <p class="blog-card-excerpt">${blog.excerpt}</p>
          <div class="blog-card-footer">
            <span class="blog-author-text">${blog.author.split('•')[0]}</span>
            <span class="blog-read-link">Read Story <i class="ri-arrow-right-s-line"></i></span>
          </div>
        </div>
      </article>
    `).join('');
  } else {
    if (leadContainer) leadContainer.innerHTML = '';
    gridContainer.innerHTML = filtered.map((blog, idx) => `
      <article class="blog-card btn-magnetic reveal-up" data-delay="${(idx % 3) * 100}" onclick="openBlogReader('${blog.id}')">
        <div class="blog-card-img-wrap">
          <span class="blog-category-tag">${blog.category}</span>
          <img src="${blog.heroImage}" alt="${blog.title}" loading="lazy">
          <div class="blog-card-overlay">
            <span class="read-article-badge">Read Full Article <i class="ri-arrow-right-line"></i></span>
          </div>
        </div>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span><i class="ri-time-line"></i> ${blog.readTime}</span>
            <span>•</span>
            <span>${blog.publishedDate}</span>
          </div>
          <h3 class="blog-card-title">${blog.title}</h3>
          <p class="blog-card-excerpt">${blog.excerpt}</p>
          <div class="blog-card-footer">
            <span class="blog-author-text">${blog.author.split('•')[0]}</span>
            <span class="blog-read-link">Read Story <i class="ri-arrow-right-s-line"></i></span>
          </div>
        </div>
      </article>
    `).join('');
  }

  observeScrollElements();
}

function setupBlogFilters() {
  const btns = document.querySelectorAll('.blog-filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-blog-category');
      renderBlogSnippets(cat);
    });
  });
}

function openBlogReader(blogId) {
  if (typeof BLOGS === 'undefined') return;
  const blog = BLOGS.find(b => b.id === blogId || b.slug === blogId);
  if (!blog) return;

  activeBlogId = blog.id;
  const modal = document.getElementById('blog-reader-modal');
  if (!modal) return;

  // Populate Meta & Header
  document.getElementById('reader-category').textContent = blog.category;
  document.getElementById('reader-title').textContent = blog.title;
  document.getElementById('reader-author').textContent = blog.author;
  document.getElementById('reader-date').textContent = blog.publishedDate;
  document.getElementById('reader-readtime').innerHTML = `<i class="ri-time-line"></i> ${blog.readTime}`;
  
  // Hero Image & AI Prompt
  const heroImg = document.getElementById('reader-hero-img');
  if (heroImg) heroImg.src = blog.heroImage;
  const heroPromptEl = document.getElementById('reader-hero-prompt');
  if (heroPromptEl) heroPromptEl.textContent = blog.heroImagePrompt;

  // Article Content Body
  const bodyEl = document.getElementById('reader-body-content');
  if (bodyEl) {
    bodyEl.innerHTML = blog.content;
    setupBlogAccordions();
  }

  // Populate Image Prompts Showcase Panel
  document.getElementById('prompt-hero-text').textContent = blog.heroImagePrompt || 'N/A';
  document.getElementById('prompt-mid-text').textContent = blog.midImagePrompt || 'N/A';
  document.getElementById('prompt-product-text').textContent = blog.featuredProductImagePrompt || 'N/A';
  document.getElementById('prompt-social-text').textContent = blog.socialShareImagePrompt || 'N/A';

  // Build Dynamic Table of Contents
  buildTableOfContents(blog);

  // Render Related Articles
  renderRelatedArticles(blog);

  // Show Modal & Lock Scroll
  modal.classList.add('active');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  // Attach Reader Scroll Listener for TOC and Reading Progress Bar
  modal.removeEventListener('scroll', handleReaderScroll);
  modal.addEventListener('scroll', handleReaderScroll);
}

function closeBlogReader() {
  const modal = document.getElementById('blog-reader-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

function handleReaderScroll() {
  const modal = document.getElementById('blog-reader-modal');
  if (!modal) return;

  // 1. Reading Progress Bar
  const totalScroll = modal.scrollHeight - modal.clientHeight;
  const currentScroll = modal.scrollTop;
  const progressPercent = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
  const progressBar = document.getElementById('reading-progress-bar');
  if (progressBar) progressBar.style.width = `${progressPercent}%`;

  // 2. Active Heading in TOC
  const headings = document.querySelectorAll('#reader-body-content h2, #reader-body-content h3');
  const tocLinks = document.querySelectorAll('#toc-nav a');
  
  let currentActiveId = '';
  headings.forEach(heading => {
    const rect = heading.getBoundingClientRect();
    if (rect.top <= 180) {
      currentActiveId = heading.getAttribute('id');
    }
  });

  if (currentActiveId) {
    tocLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentActiveId}`);
    });
  }
}

function buildTableOfContents(blog) {
  const nav = document.getElementById('toc-nav');
  const body = document.getElementById('reader-body-content');
  if (!nav || !body) return;

  const headings = body.querySelectorAll('h2, h3');
  if (headings.length === 0) {
    nav.innerHTML = '<span style="color:var(--text-muted); font-size:0.8rem;">General Reading</span>';
    return;
  }

  nav.innerHTML = Array.from(headings).map(h => {
    const id = h.getAttribute('id') || h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    h.setAttribute('id', id);
    const isH3 = h.tagName === 'H3';
    return `<a href="#${id}" class="toc-link ${isH3 ? 'toc-sublink' : ''}" onclick="scrollToBlogHeading(event, '${id}')">${h.textContent}</a>`;
  }).join('');
}

function scrollToBlogHeading(event, headingId) {
  event.preventDefault();
  const heading = document.getElementById(headingId);
  const modal = document.getElementById('blog-reader-modal');
  if (heading && modal) {
    const modalRect = modal.getBoundingClientRect();
    const headingRect = heading.getBoundingClientRect();
    const offset = headingRect.top - modalRect.top + modal.scrollTop - 100;
    modal.scrollTo({ top: offset, behavior: 'smooth' });
  }
}

function setupBlogAccordions() {
  const questions = document.querySelectorAll('.faq-question');
  questions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      if (item) {
        item.classList.toggle('active');
        const icon = q.querySelector('i');
        if (icon) {
          icon.className = item.classList.contains('active') ? 'ri-subtract-line' : 'ri-add-line';
        }
      }
    });
  });
}

function renderRelatedArticles(currentBlog) {
  const container = document.getElementById('related-articles-grid');
  if (!container || typeof BLOGS === 'undefined') return;

  const related = BLOGS.filter(b => b.id !== currentBlog.id).slice(0, 3);
  container.innerHTML = related.map(blog => `
    <div class="related-card btn-magnetic" onclick="openBlogReader('${blog.id}')">
      <img src="${blog.heroImage}" alt="${blog.title}">
      <div class="related-card-info">
        <span class="related-category">${blog.category}</span>
        <h4>${blog.title}</h4>
        <span class="related-readtime"><i class="ri-time-line"></i> ${blog.readTime}</span>
      </div>
    </div>
  `).join('');
}

function shareCurrentBlog() {
  if (navigator.share && activeBlogId) {
    const blog = BLOGS.find(b => b.id === activeBlogId);
    if (blog) {
      navigator.share({
        title: blog.title,
        text: blog.metaDescription,
        url: window.location.href
      }).catch(() => {});
    }
  } else {
    showToast('Article link copied to clipboard!');
  }
}

function setupBlogHashListener() {
  function checkHash() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#blog/')) {
      const slug = hash.replace('#blog/', '');
      openBlogReader(slug);
    }
  }
  window.addEventListener('hashchange', checkHash);
  checkHash();
}

// --- Application Initializer ---
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  renderProducts();
  setupFilters();
  setupSizeSelector();
  setupCurrencySelector();
  setupCraftsmanshipHotspots();
  setupHeaderScroll();
  setupCommunityForm();
  initHorizontalLookbook();
  init3DGarmentInspector();
  initTestimonialSlider();
  initStatsCounter();
  updateCartUI();

  // Initialize Blog Engine
  renderBlogSnippets();
  setupBlogFilters();
  setupBlogHashListener();
});


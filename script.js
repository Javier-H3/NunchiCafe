/* ============================================================
   JAVASCRIPT — Nunchi cafe v2
============================================================ */

/* ─── Product data ─────────────────────────────────────────── */
const PRODUCTS = [
  /* ── Existing products (no extra meta) ── */
  {
    id: 1,
    name: 'Espresso Clásico',
    desc: 'Concentrado intenso con crema dorada. La base perfecta de todo gran café.',
    price: 8500,
    badge: 'Favorito',
    img: 'images/product_espresso.png',
    alt: 'Espresso clásico en taza blanca',
  },
  {
    id: 2,
    name: 'Latte Art',
    desc: 'Espresso suave con leche vaporizada y una hermosa figura en la crema.',
    price: 12000,
    badge: 'Nuevo',
    img: 'images/product_latte.png',
    alt: 'Latte art con diseño en espuma',
  },
  {
    id: 3,
    name: 'Cold Brew Premium',
    desc: 'Café extraído en frío durante 18 horas. Suave, dulce y refrescante.',
    price: 14500,
    badge: 'Tendencia',
    img: 'images/product_cold_brew.png',
    alt: 'Cold brew en vaso alto con hielo',
  },
  {
    id: 4,
    name: 'Capuchino Artesanal',
    desc: 'Espresso doble, espuma densa y un toque de cacao. La combinación perfecta.',
    price: 11500,
    badge: null,
    img: 'images/product_cappuccino.png',
    alt: 'Capuchino con espuma cremosa',
  },
  {
    id: 5,
    name: 'Mocha Indulgente',
    desc: 'Café, chocolate belga y crema batida. Para los amantes del dulce.',
    price: 15000,
    badge: 'Premium',
    img: 'images/product_mocha.png',
    alt: 'Mocha con crema y chocolate',
  },
  {
    id: 6,
    name: 'Café Americano',
    desc: 'Espresso diluido en agua caliente. Limpio, intenso y sin complicaciones.',
    price: 7500,
    badge: null,
    img: 'images/product_americano.png',
    alt: 'Americano en taza de vidrio',
  },
  {
    id: 7,
    name: 'Granos de Origen',
    desc: 'Bolsa 250 g de granos enteros del Huila. Tostado medio-oscuro, frutos rojos y caramelo.',
    price: 32000,
    badge: 'Especial',
    img: 'images/product_beans.png',
    alt: 'Bolsa de granos de café',
  },

  /* ── New premium products (with extra meta) ── */
  {
    id: 8,
    name: 'Café Toledo',
    desc: 'Café artesanal de las montañas de Toledo. Destaca por su aroma intenso y equilibrio entre notas dulces y achocolatadas, ofreciendo una experiencia suave y tradicional.',
    price: 28000,
    badge: 'Origen',
    img: 'images/product_chocolate.jpg',
    alt: 'Bolsa de café de Toledo, Norte de Santander',
    origin: 'Toledo, Norte de Santander',
    presentation: 'Bolsa de 340 g',
  },
  {
    id: 9,
    name: 'Café Chinácota',
    desc: 'Café de origen producido en una de las zonas cafeteras más representativas de Norte de Santander. Destaca por sus notas frutales, acidez balanceada y aroma fresco.',
    price: 30000,
    badge: 'Origen',
    img: 'images/product_chinacota.jpg',
    alt: 'Bolsa de café de Chinácota, Norte de Santander',
    origin: 'Chinácota, Norte de Santander',
    presentation: 'Bolsa de 340 g',
  },
  {
    id: 10,
    name: 'Café Betulia',
    desc: 'Café artesanal santandereano de alta calidad, cultivado en condiciones ideales para producir granos con cuerpo medio, sabor intenso y delicadas notas de caramelo.',
    price: 32000,
    badge: 'Origen',
    img: 'images/product_betulia.jpg',
    alt: 'Bolsa de café de Betulia, Santander',
    origin: 'Betulia, Santander',
    presentation: 'Bolsa de 340 g',
  },
  {
    id: 11,
    name: 'Chocolate San Vicente de Chucurí',
    desc: 'Chocolate elaborado a partir de cacao cultivado en una de las regiones cacaoteras más reconocidas de Colombia. Sabor auténtico y textura suave.',
    price: 40000,
    badge: 'Especial',
    img: 'images/product_toledo.jpg',
    alt: 'Tableta de chocolate artesanal de San Vicente de Chucurí',
    origin: 'San Vicente de Chucurí, Santander',
    presentation: 'Tableta de 250 g',
  },
];

/* ─── Cart state ────────────────────────────────────────────── */
let cart = [];

/* ─── DOM helpers ───────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const formatPrice = n => '$' + n.toLocaleString('es-CO');

/* ─── Navbar scroll effect ──────────────────────────────────── */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNavLink();
});

function updateActiveNavLink() {
  const sections = ['inicio', 'productos', 'contacto'];
  let current = 'inicio';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

/* ─── Smooth nav-link scroll ────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      $('nav-links').classList.remove('mobile-open');
      $('hamburger').classList.remove('open');
    }
  });
});

/* ─── Hamburger ─────────────────────────────────────────────── */
$('hamburger').addEventListener('click', () => {
  const open = $('hamburger').classList.toggle('open');
  $('nav-links').classList.toggle('mobile-open', open);
});

/* ─── Reveal on scroll ──────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 0.1) + 's';
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function observeRevealElements() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
observeRevealElements();

/* ─── Render products ───────────────────────────────────────── */
function renderProducts() {
  const grid = $('products-grid');
  grid.innerHTML = '';

  PRODUCTS.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-id', p.id);

    /* Extra meta block only for premium products */
    const metaHTML = (p.origin || p.presentation) ? `
      <div class="product-meta">
        ${p.origin ? `
        <div class="product-meta-item">
          <span class="meta-icon">🌍</span>
          <span class="meta-label">Origen</span>
          <span>${p.origin}</span>
        </div>` : ''}
        ${p.presentation ? `
        <div class="product-meta-item">
          <span class="meta-icon">📦</span>
          <span class="meta-label">Presentación</span>
          <span>${p.presentation}</span>
        </div>` : ''}
      </div>` : '';

    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.alt}" loading="lazy" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        ${metaHTML}
        <div class="product-price">${formatPrice(p.price)} <span class="unit">COP</span></div>
        <div class="product-actions">
          <button class="btn btn-secondary add-cart-btn" data-id="${p.id}" id="add-cart-${p.id}">
            🛒 Añadir
          </button>
          <button class="btn btn-primary buy-btn" data-id="${p.id}" id="buy-${p.id}">
            Comprar →
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(Number(btn.dataset.id));
      openCart();
    });
  });
}

/* ─── Cart logic ────────────────────────────────────────────── */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartBadge();
  renderCartItems();
  bumpBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  updateCartBadge();
  renderCartItems();
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = $('cart-badge');
  badge.textContent = total;
  badge.classList.toggle('hidden', total === 0);
}

function bumpBadge() {
  const badge = $('cart-badge');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 400);
}

function cartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

/* ─── Render cart items ─────────────────────────────────────── */
function renderCartItems() {
  const body    = $('cart-body');
  const footer  = $('cart-footer');
  const totalEl = $('cart-total-price');

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Tu carrito está vacío.</p>
        <p>Agrega tus productos favoritos.</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = '';
  body.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-img" src="${item.img}" alt="${item.alt}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)} COP</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
        </div>
        <button class="delete-btn" data-id="${item.id}" aria-label="Eliminar producto">🗑️</button>
      </div>
    </div>
  `).join('');

  totalEl.textContent = formatPrice(cartTotal()) + ' COP';

  body.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(Number(btn.dataset.id), btn.dataset.action === 'inc' ? 1 : -1);
    });
  });
  body.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
  });
}

/* ─── Open / close cart ─────────────────────────────────────── */
function openCart() {
  $('cart-overlay').classList.add('open');
  $('cart-overlay').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  $('cart-overlay').classList.remove('open');
  $('cart-overlay').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$('cart-btn').addEventListener('click', openCart);
$('cart-close').addEventListener('click', closeCart);
$('continue-btn').addEventListener('click', closeCart);
$('cart-overlay').addEventListener('click', e => {
  if (e.target === $('cart-overlay')) closeCart();
});

/* ─── Cart → open payment modal ─────────────────────────────── */
$('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) return;
  closeCart();
  openPaymentModal();
});

/* ============================================================
   PAYMENT MODAL
============================================================ */
function openPaymentModal() {
  resetPaymentForm();
  $('pay-total-amount').textContent = formatPrice(cartTotal()) + ' COP';
  $('payment-modal').classList.add('open');
  $('payment-modal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closePaymentModal() {
  $('payment-modal').classList.remove('open');
  $('payment-modal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$('payment-modal-close').addEventListener('click', closePaymentModal);
$('payment-modal').addEventListener('click', e => {
  if (e.target === $('payment-modal')) closePaymentModal();
});

/* ── Card number formatting & brand detection ── */
let detectedBrand = null; // 'visa' | 'mc' | null

const cardNumberInput = $('card-number');
const brandVisa = $('brand-visa');
const brandMc   = $('brand-mc');
const brandMsg  = $('brand-detected-msg');
const cardIcon  = $('input-card-icon');

cardNumberInput.addEventListener('input', e => {
  /* Format with spaces every 4 digits */
  let val = e.target.value.replace(/\D/g, '').slice(0, 16);
  val = val.replace(/(.{4})/g, '$1 ').trim();
  e.target.value = val;

  detectBrand(val.replace(/\s/g, ''));
});

function detectBrand(raw) {
  const prev = detectedBrand;

  if (raw.startsWith('4') && raw.length >= 1) {
    detectedBrand = 'visa';
  } else if (/^5[1-5]/.test(raw) && raw.length >= 2) {
    detectedBrand = 'mc';
  } else if (raw.length === 0) {
    detectedBrand = null;
  }
  // Do not overwrite while still no prefix recognised
  if (raw.length > 0 && !raw.startsWith('4') && !/^5[1-5]/.test(raw)) {
    detectedBrand = null;
  }

  if (detectedBrand === prev) return; // no change

  /* Reset both */
  brandVisa.classList.remove('active', 'brand-popin');
  brandMc.classList.remove('active', 'brand-popin');
  brandMsg.textContent = '';
  cardIcon.textContent = '💳';

  if (detectedBrand === 'visa') {
    void brandVisa.offsetWidth; // force reflow to restart animation
    brandVisa.classList.add('active', 'brand-popin');
    brandMsg.textContent = '¡Pagando con Visa!';
    cardIcon.textContent = '🟦';
  } else if (detectedBrand === 'mc') {
    void brandMc.offsetWidth;
    brandMc.classList.add('active', 'brand-popin');
    brandMsg.textContent = '¡Pagando con Mastercard!';
    cardIcon.textContent = '🔴';
  }
}

/* ── Expiry formatting ── */
$('card-expiry').addEventListener('input', e => {
  let val = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (val.length >= 3) val = val.slice(0, 2) + ' / ' + val.slice(2);
  e.target.value = val;
});

/* ── CVV: digits only ── */
$('card-cvv').addEventListener('input', e => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
});

/* ── Reset payment form ── */
function resetPaymentForm() {
  $('payment-form').reset();
  detectedBrand = null;
  brandVisa.classList.remove('active', 'brand-popin');
  brandMc.classList.remove('active', 'brand-popin');
  brandMsg.textContent = '';
  cardIcon.textContent = '💳';
  $('pay-error').textContent = '';
  document.querySelectorAll('#payment-form input').forEach(i => {
    i.classList.remove('valid', 'invalid');
  });
}

/* ── Payment form submit ── */
$('payment-form').addEventListener('submit', e => {
  e.preventDefault();
  const errorEl = $('pay-error');
  errorEl.textContent = '';

  /* Basic validation */
  const cardNum   = cardNumberInput.value.replace(/\s/g, '');
  const cardName  = $('card-name').value.trim();
  const cardExp   = $('card-expiry').value.trim();
  const cardCvv   = $('card-cvv').value.trim();

  if (cardNum.length < 16) {
    errorEl.textContent = 'El número de tarjeta debe tener 16 dígitos.';
    return;
  }
  if (!detectedBrand) {
    errorEl.textContent = 'Solo aceptamos tarjetas Visa o Mastercard.';
    return;
  }
  if (cardName.length < 3) {
    errorEl.textContent = 'Ingresa el nombre del titular.';
    return;
  }
  if (!/^\d{2} \/ \d{2}$/.test(cardExp)) {
    errorEl.textContent = 'Fecha de expiración inválida (MM / AA).';
    return;
  }
  if (cardCvv.length < 3) {
    errorEl.textContent = 'El CVV debe tener al menos 3 dígitos.';
    return;
  }

  /* Simulate processing */
  const payBtn = $('pay-now-btn');
  payBtn.disabled = true;
  payBtn.querySelector('.pay-text').textContent = 'Procesando…';

  setTimeout(() => {
    payBtn.disabled = false;
    payBtn.querySelector('.pay-text').textContent = 'Confirmar pago';
    closePaymentModal();
    showReceipt(detectedBrand);
  }, 1800);
});

/* ============================================================
   RECEIPT MODAL
============================================================ */
function showReceipt(brand) {
  /* Brand chip */
  const brandChipHTML = brand === 'visa'
    ? '<span class="brand-chip visa">VISA</span>'
    : '<span class="brand-chip mc">Mastercard</span>';

  $('receipt-brand').innerHTML = `
    ${brandChipHTML}
    <span>Pago procesado correctamente</span>
  `;

  /* Items */
  $('receipt-items').innerHTML = cart.map(item => `
    <div class="receipt-item">
      <span class="receipt-item-name">${item.name}</span>
      <span class="receipt-item-qty">x${item.qty}</span>
      <span class="receipt-item-price">${formatPrice(item.price * item.qty)} COP</span>
    </div>
  `).join('');

  /* Total */
  $('receipt-total-price').textContent = formatPrice(cartTotal()) + ' COP';

  /* Show modal */
  $('receipt-modal').classList.add('open');
  $('receipt-modal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeReceiptModal() {
  $('receipt-modal').classList.remove('open');
  $('receipt-modal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  /* Clear cart after confirmed payment */
  cart = [];
  updateCartBadge();
  renderCartItems();
  resetPaymentForm();
}

$('receipt-close-btn').addEventListener('click', closeReceiptModal);
$('receipt-modal').addEventListener('click', e => {
  if (e.target === $('receipt-modal')) closeReceiptModal();
});

/* ─── Contact form ──────────────────────────────────────────── */
$('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const successEl = $('form-success');
  const submitBtn = $('contact-submit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando…';
  setTimeout(() => {
    successEl.textContent = '✅ ¡Mensaje enviado! Te responderemos pronto.';
    e.target.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje ✉️';
    setTimeout(() => { successEl.textContent = ''; }, 5000);
  }, 1200);
});

/* ─── Keyboard accessibility ────────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('receipt-modal').classList.contains('open'))  closeReceiptModal();
    else if ($('payment-modal').classList.contains('open')) closePaymentModal();
    else if ($('cart-overlay').classList.contains('open'))  closeCart();
  }
});

/* ─── Init ──────────────────────────────────────────────────── */
function init() {
  renderProducts();
  updateCartBadge();
  observeRevealElements();
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
}

document.addEventListener('DOMContentLoaded', init);

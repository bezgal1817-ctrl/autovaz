/* ==========================================
   VAZ DETAIL — script.js
========================================== */

const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/library/d/1PdCFoFcrfmTpecZ9FANgJ7RHxoNqwmtTB9TeY30h8SizAm_SHC1hyqqj/1';

/* --- STICKY HEADER --- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

/* --- MOBILE MENU --- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const overlay = document.getElementById('mobileOverlay');

function openMenu() {
  burger.classList.add('open');
  nav.classList.add('open');
  overlay.style.display = 'block';
  setTimeout(() => overlay.classList.add('show'), 10);
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  burger.classList.remove('open');
  nav.classList.remove('open');
  overlay.classList.remove('show');
  setTimeout(() => { overlay.style.display = 'none'; }, 300);
  document.body.style.overflow = '';
}

burger.addEventListener('click', () => {
  nav.classList.contains('open') ? closeMenu() : openMenu();
});
overlay.addEventListener('click', closeMenu);

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* --- SMOOTH SCROLL --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 76;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* --- COUNTER ANIMATION --- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('ru-RU');
  }, 16);
}

const counters = document.querySelectorAll('.stats__num');
let countersStarted = false;

function checkCounters() {
  if (countersStarted) return;
  const statsEl = document.querySelector('.stats');
  if (!statsEl) return;
  const rect = statsEl.getBoundingClientRect();
  if (rect.top < window.innerHeight - 50) {
    countersStarted = true;
    counters.forEach(animateCounter);
  }
}
window.addEventListener('scroll', checkCounters, { passive: true });
checkCounters();

/* --- PRODUCT FILTERS --- */
const filterBtns = document.querySelectorAll('.filter__btn');
const prodCards = document.querySelectorAll('.prod__card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    prodCards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn .3s ease';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* --- CART --- */
let cart = [];

function getCartFromStorage() {
  try {
    const saved = localStorage.getItem('vazdetail_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (e) { cart = []; }
}

function saveCartToStorage() {
  localStorage.setItem('vazdetail_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartCount');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const foot = document.getElementById('cartFoot');

  if (!cart.length) {
    container.innerHTML = '<p class="cart-empty">Корзина пуста</p>';
    foot.style.display = 'none';
    return;
  }

  foot.style.display = 'flex';
  let html = '';
  cart.forEach(item => {
    html += `
      <div class="cart-item" data-id="${item.id}">
        <div>
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__price">${(item.price * item.qty).toLocaleString('ru-RU')} ₽</div>
          <div class="cart-item__qty">
            <button class="cart-minus" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button class="cart-plus" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="cart-item__remove" data-id="${item.id}" title="Удалить">×</button>
      </div>`;
  });
  container.innerHTML = html;

  const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartTotal').textContent = totalSum.toLocaleString('ru-RU') + ' ₽';

  container.querySelectorAll('.cart-plus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, 1));
  });
  container.querySelectorAll('.cart-minus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, -1));
  });
  container.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCartToStorage(); updateCartCount(); renderCartItems(); }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCartToStorage(); updateCartCount(); renderCartItems();
}

function addToCart(id, name, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price: parseInt(price), qty: 1 });
  }
  saveCartToStorage();
  updateCartCount();
  renderCartItems();
  openCartSidebar();
}

function openCartSidebar() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.getElementById('cartOverlay').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  document.getElementById('cartSidebar').classList.remove('open');
  const ov = document.getElementById('cartOverlay');
  ov.classList.remove('show');
  setTimeout(() => { ov.style.display = 'none'; }, 300);
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', (e) => {
  e.preventDefault();
  openCartSidebar();
});
document.getElementById('cartClose').addEventListener('click', closeCartSidebar);
document.getElementById('cartOverlay').addEventListener('click', closeCartSidebar);

document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
    const original = btn.textContent;
    btn.textContent = '✓ Добавлено';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 1200);
  });
});

/* --- FAQ ACCORDION --- */
document.querySelectorAll('.faq__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq__item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* --- FORM VALIDATION (index.html only) --- */
const form = document.getElementById('contactForm');

function showError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (!input) return;
  input.classList.add('error');
  if (err) err.textContent = msg;
}

function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (!input) return;
  input.classList.remove('error');
  if (err) err.textContent = '';
}

const fnameEl = document.getElementById('fname');
const fphoneEl = document.getElementById('fphone');

if (fnameEl) fnameEl.addEventListener('input', () => clearError('fname', 'fnameErr'));
if (fphoneEl) fphoneEl.addEventListener('input', () => clearError('fphone', 'fphoneErr'));

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('fname').value.trim();
    const phone = document.getElementById('fphone').value.trim();

    clearError('fname', 'fnameErr');
    clearError('fphone', 'fphoneErr');

    if (name.length < 2) {
      showError('fname', 'fnameErr', 'Введите ваше имя');
      valid = false;
    }

    const phoneClean = phone.replace(/\D/g, '');
    if (phoneClean.length < 10) {
      showError('fphone', 'fphoneErr', 'Введите корректный номер телефона');
      valid = false;
    }

    if (!valid) return;

    const submitBtn = form.querySelector('[type=submit]');
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем...';

    // Fire Google Sheets in parallel (no-cors — can't read response)
    fetch(GOOGLE_SHEETS_URL + '?' + new URLSearchParams({
      source: 'Главная страница',
      name:    document.getElementById('fname').value.trim(),
      phone:   document.getElementById('fphone').value.trim(),
      car:     document.getElementById('fcar').value.trim(),
      message: document.getElementById('fmsg').value.trim()
    }).toString(), { method: 'GET', mode: 'no-cors' }).catch(function () {});

    fetch('https://formspree.io/f/mpqewnrv', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(function (r) {
      if (r.ok) {
        form.querySelector('.form__success').style.display = 'flex';
        form.querySelectorAll('.form__row, [type=submit], .form__privacy').forEach(function (el) {
          el.style.display = 'none';
        });
      } else {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
        showError('fphone', 'fphoneErr', 'Ошибка отправки. Попробуйте ещё раз.');
      }
    })
    .catch(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
      showError('fphone', 'fphoneErr', 'Ошибка сети. Проверьте соединение.');
    });
  });
}

/* --- PHONE MASK (index.html only) --- */
const phoneInput = document.getElementById('fphone');
if (phoneInput) {
  phoneInput.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (!v.startsWith('7') && v.length > 0) v = '7' + v;
    v = v.slice(0, 11);
    let formatted = '';
    if (v.length > 0) formatted = '+7';
    if (v.length > 1) formatted += ' (' + v.slice(1, 4);
    if (v.length >= 4) formatted += ') ' + v.slice(4, 7);
    if (v.length >= 7) formatted += '-' + v.slice(7, 9);
    if (v.length >= 9) formatted += '-' + v.slice(9, 11);
    this.value = formatted;
  });
}

/* --- SCROLL TO TOP --- */
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* --- REVEAL ON SCROLL --- */
function revealOnScroll() {
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('revealed');
    }
  });
}

function addRevealAttrs() {
  const selectors = [
    '.cat__card', '.prod__card', '.adv__card',
    '.process__step', '.review__card', '.faq__item',
    '.delivery__col'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = (i % 4) * 0.08 + 's';
    });
  });
}

addRevealAttrs();
window.addEventListener('scroll', revealOnScroll, { passive: true });
revealOnScroll();

/* --- CART ORDER LINK CLOSE SIDEBAR --- */
const cartOrderLink = document.getElementById('cartOrder');
if (cartOrderLink) {
  cartOrderLink.addEventListener('click', closeCartSidebar);
}

/* --- KEYBOARD: ESCAPE CLOSES MENUS --- */
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  if (nav.classList.contains('open')) closeMenu();
  if (document.getElementById('cartSidebar').classList.contains('open')) closeCartSidebar();
});

/* --- INIT --- */
getCartFromStorage();
updateCartCount();
renderCartItems();

/* ==========================================
   CATALOG.JS — ВАЗ Деталь
========================================== */

/* --- PRODUCT DATA --- */
const PRODUCTS = [
  { id:'c1',  name:'Фильтр масляный LADA Гранта / Приора / Калина', sku:'VZ-4105', cat:'filters',    models:['granta','priora','kalina'],        price:320,  oldPrice:420,  inStock:true,  hits:94 },
  { id:'c2',  name:'Колодки тормозные передние LADA Приора',         sku:'VZ-2101', cat:'brakes',     models:['priora','2110','2111'],            price:850,  oldPrice:null, inStock:true,  hits:87 },
  { id:'c3',  name:'Стойка амортизационная передняя LADA Калина',    sku:'VZ-3308', cat:'suspension', models:['kalina','granta'],                price:2450, oldPrice:2900, inStock:false, hits:76 },
  { id:'c4',  name:'Ремень ГРМ комплект LADA Нива 4×4',             sku:'VZ-5521', cat:'engine',     models:['niva'],                           price:1180, oldPrice:null, inStock:true,  hits:82 },
  { id:'c5',  name:'Фильтр воздушный LADA 2108–2115 Самара',         sku:'VZ-7723', cat:'filters',    models:['2108'],                           price:210,  oldPrice:280,  inStock:true,  hits:91 },
  { id:'c6',  name:'Подшипник ступичный передний LADA Гранта',       sku:'VZ-6614', cat:'suspension', models:['granta','kalina','priora'],        price:680,  oldPrice:null, inStock:true,  hits:79 },
  { id:'c7',  name:'Свечи зажигания комплект 4 шт LADA Приора 16V', sku:'VZ-8812', cat:'engine',     models:['priora','granta'],                price:560,  oldPrice:null, inStock:true,  hits:88 },
  { id:'c8',  name:'Колодки тормозные задние LADA Гранта',           sku:'VZ-2208', cat:'brakes',     models:['granta','kalina'],                price:620,  oldPrice:null, inStock:true,  hits:71 },
  { id:'c9',  name:'Сайлентблок рычага переднего LADA Калина',       sku:'VZ-3115', cat:'suspension', models:['kalina','granta'],                price:380,  oldPrice:450,  inStock:true,  hits:68 },
  { id:'c10', name:'Генератор 80А LADA 2107 / Классика',             sku:'VZ-9901', cat:'electric',   models:['2107'],                           price:4200, oldPrice:null, inStock:true,  hits:55 },
  { id:'c11', name:'Стартер LADA 2108–2115 / Самара',                sku:'VZ-9902', cat:'electric',   models:['2108'],                           price:3800, oldPrice:4500, inStock:false, hits:49 },
  { id:'c12', name:'Насос охлаждающей жидкости LADA 2110–2112',      sku:'VZ-6620', cat:'cooling',    models:['2110'],                           price:1350, oldPrice:null, inStock:true,  hits:62 },
  { id:'c13', name:'Радиатор охлаждения LADA Гранта',                sku:'VZ-6701', cat:'cooling',    models:['granta'],                         price:4800, oldPrice:5600, inStock:true,  hits:44 },
  { id:'c14', name:'Шаровая опора нижняя LADA Приора',               sku:'VZ-3320', cat:'suspension', models:['priora','2110'],                  price:920,  oldPrice:null, inStock:true,  hits:74 },
  { id:'c15', name:'Диск тормозной передний LADA 2110–2112',         sku:'VZ-2310', cat:'brakes',     models:['2110','priora'],                  price:1100, oldPrice:null, inStock:true,  hits:66 },
  { id:'c16', name:'Трос ручного тормоза LADA 2107 / Классика',      sku:'VZ-2490', cat:'brakes',     models:['2107'],                           price:450,  oldPrice:null, inStock:true,  hits:58 },
  { id:'c17', name:'Датчик кислорода (лямбда) LADA Приора 16V',      sku:'VZ-9540', cat:'electric',   models:['priora','granta'],                price:1800, oldPrice:2200, inStock:true,  hits:60 },
  { id:'c18', name:'Прокладка ГБЦ LADA 2110 / 2112 / Приора',       sku:'VZ-5102', cat:'engine',     models:['priora','2110'],                  price:780,  oldPrice:null, inStock:true,  hits:53 },
  { id:'c19', name:'Ступица задняя LADA Нива 4×4',                   sku:'VZ-3890', cat:'suspension', models:['niva'],                           price:2100, oldPrice:null, inStock:true,  hits:42 },
  { id:'c20', name:'Термостат в сборе LADA Калина / Гранта',         sku:'VZ-6615', cat:'cooling',    models:['kalina','granta'],                price:680,  oldPrice:800,  inStock:true,  hits:57 },
  { id:'c21', name:'Помпа (водяной насос) LADA 2107 / 2106',         sku:'VZ-6622', cat:'cooling',    models:['2107'],                           price:1100, oldPrice:null, inStock:true,  hits:38 },
  { id:'c22', name:'КПП 5-ступенчатая (б/у, восст.) 2108–2115',      sku:'VZ-7001', cat:'trans',      models:['2108'],                           price:18500,oldPrice:22000,inStock:false, hits:21 },
  { id:'c23', name:'Прокладка поддона картера LADA Нива 4×4',        sku:'VZ-5110', cat:'engine',     models:['niva'],                           price:340,  oldPrice:null, inStock:true,  hits:46 },
  { id:'c24', name:'Диск тормозной задний (барабан) LADA Гранта',    sku:'VZ-2315', cat:'brakes',     models:['granta','kalina'],                price:760,  oldPrice:920,  inStock:true,  hits:51 },
];

/* --- STATE --- */
const state = {
  cat: 'all',
  models: [],
  priceMin: 0,
  priceMax: 20000,
  inStock: false,
  sort: 'popular',
  search: '',
  view: 'grid',
  page: 1,
  perPage: 12,
};

/* --- SVG ICONS PER CATEGORY --- */
function catSvg(cat) {
  const svgs = {
    engine:    `<svg viewBox="0 0 70 70" fill="none"><rect x="12" y="22" width="46" height="28" rx="4" stroke="rgba(255,255,255,.55)" stroke-width="2"/><rect x="20" y="12" width="10" height="12" rx="2" stroke="rgba(255,255,255,.45)" stroke-width="2"/><rect x="40" y="12" width="10" height="12" rx="2" stroke="rgba(255,255,255,.45)" stroke-width="2"/><circle cx="24" cy="36" r="5" stroke="rgba(255,255,255,.5)" stroke-width="2"/><circle cx="46" cy="36" r="5" stroke="rgba(255,255,255,.5)" stroke-width="2"/><line x1="29" y1="36" x2="41" y2="36" stroke="rgba(255,255,255,.4)" stroke-width="2"/></svg>`,
    suspension:`<svg viewBox="0 0 70 70" fill="none"><line x1="18" y1="18" x2="52" y2="52" stroke="rgba(255,255,255,.6)" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="18" r="8" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="52" cy="52" r="8" stroke="rgba(255,255,255,.55)" stroke-width="2"/><path d="M30 22 Q35 35 40 48" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none"/></svg>`,
    brakes:    `<svg viewBox="0 0 70 70" fill="none"><circle cx="35" cy="35" r="28" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="35" cy="35" r="18" stroke="rgba(255,255,255,.4)" stroke-width="2"/><path d="M25 25 L45 45M45 25 L25 45" stroke="rgba(255,255,255,.45)" stroke-width="2.5"/><circle cx="35" cy="35" r="6" stroke="rgba(255,255,255,.55)" stroke-width="2"/></svg>`,
    electric:  `<svg viewBox="0 0 70 70" fill="none"><path d="M38 8 L22 36 H34 L32 62 L48 34 H36 L38 8Z" stroke="rgba(255,255,255,.65)" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`,
    filters:   `<svg viewBox="0 0 70 70" fill="none"><rect x="18" y="8" width="34" height="54" rx="9" stroke="rgba(255,255,255,.55)" stroke-width="2"/><rect x="25" y="6" width="20" height="10" rx="4" stroke="rgba(255,255,255,.45)" stroke-width="2"/><line x1="24" y1="28" x2="46" y2="28" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><line x1="24" y1="38" x2="46" y2="38" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><line x1="24" y1="48" x2="46" y2="48" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/></svg>`,
    cooling:   `<svg viewBox="0 0 70 70" fill="none"><circle cx="35" cy="35" r="24" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="35" cy="35" r="12" stroke="rgba(255,255,255,.4)" stroke-width="2"/><path d="M35 11 L35 17M35 53 L35 59M11 35 L17 35M53 35 L59 35M18.4 18.4 L22.6 22.6M47.4 47.4 L51.6 51.6M18.4 51.6 L22.6 47.4M47.4 22.6 L51.6 18.4" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/></svg>`,
    trans:     `<svg viewBox="0 0 70 70" fill="none"><circle cx="18" cy="22" r="12" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="52" cy="22" r="12" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="18" cy="22" r="5" stroke="rgba(255,255,255,.4)" stroke-width="2"/><circle cx="52" cy="22" r="5" stroke="rgba(255,255,255,.4)" stroke-width="2"/><line x1="35" y1="22" x2="35" y2="58" stroke="rgba(255,255,255,.55)" stroke-width="3"/><line x1="22" y1="54" x2="48" y2="54" stroke="rgba(255,255,255,.55)" stroke-width="3"/></svg>`,
  };
  return svgs[cat] || svgs.filters;
}

const catBg = {
  engine:    'prod-belt',
  suspension:'prod-shock',
  brakes:    'prod-brake',
  electric:  'prod-electric',
  filters:   'prod-oil',
  cooling:   'prod-cooling',
  trans:     'prod-trans',
};

const modelLabels = {
  granta:'Гранта', priora:'Приора', kalina:'Калина',
  niva:'Нива 4×4', '2107':'2107', '2108':'Самара', '2110':'2110–2112',
};

/* --- FILTER & SORT --- */
function getFiltered() {
  let list = [...PRODUCTS];

  if (state.cat !== 'all') list = list.filter(p => p.cat === state.cat);

  if (state.models.length > 0) {
    list = list.filter(p => state.models.some(m => p.models.includes(m)));
  }

  list = list.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);

  if (state.inStock) list = list.filter(p => p.inStock);

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  }

  switch (state.sort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc':   list.sort((a, b) => a.name.localeCompare(b.name, 'ru')); break;
    default:           list.sort((a, b) => b.hits - a.hits);
  }

  return list;
}

/* --- RENDER PRODUCTS --- */
function renderProducts() {
  const filtered = getFiltered();
  const total = filtered.length;
  const totalPages = Math.ceil(total / state.perPage);
  if (state.page > totalPages) state.page = 1;
  const start = (state.page - 1) * state.perPage;
  const paginated = filtered.slice(start, start + state.perPage);

  const grid = document.getElementById('cproductsGrid');
  const empty = document.getElementById('catEmpty');
  const countEl = document.getElementById('catCount');

  countEl.innerHTML = `Найдено: <strong>${total}</strong> ${noun(total, 'товар', 'товара', 'товаров')}`;

  if (!paginated.length) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    empty.style.display = 'flex';
    document.getElementById('catPagination').innerHTML = '';
    return;
  }

  grid.style.display = '';
  empty.style.display = 'none';

  if (state.view === 'grid') {
    grid.className = 'cproducts-grid cproducts-grid--grid';
    grid.innerHTML = paginated.map(p => cardGrid(p)).join('');
  } else {
    grid.className = 'cproducts-grid cproducts-grid--list';
    grid.innerHTML = paginated.map(p => cardList(p)).join('');
  }

  grid.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
      const orig = btn.textContent;
      btn.textContent = '✓ Добавлено';
      btn.style.background = '#22c55e';
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1200);
    });
  });

  renderPagination(total, totalPages);
  updateActiveFilters();
  updateFilterBadge();
}

function cardGrid(p) {
  const badge = p.inStock
    ? `<span class="prod__badge prod__badge--stock">В наличии</span>`
    : `<span class="prod__badge prod__badge--order">Под заказ</span>`;
  const oldPrice = p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString('ru-RU')} ₽</span>` : '';
  const compat = p.models.map(m => modelLabels[m] || m).join(' · ');
  return `
    <div class="prod__card">
      <a href="product.html?id=${p.id}" class="prod__img ${catBg[p.cat] || 'prod-oil'}">
        ${badge}
        ${catSvg(p.cat)}
      </a>
      <div class="prod__body">
        <span class="prod__sku">Арт. ${p.sku}</span>
        <a href="product.html?id=${p.id}" class="prod__name-link"><h3 class="prod__name">${p.name}</h3></a>
        <div class="prod__compat">${compat}</div>
        <div class="prod__foot">
          <div class="prod__price">
            <span class="price-new">${p.price.toLocaleString('ru-RU')} ₽</span>
            ${oldPrice}
          </div>
          <button class="btn btn--primary btn--sm add-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" ${!p.inStock ? 'title="Уточните наличие"' : ''}>В корзину</button>
        </div>
      </div>
    </div>`;
}

function cardList(p) {
  const badge = p.inStock
    ? `<span class="prod__badge prod__badge--stock">В наличии</span>`
    : `<span class="prod__badge prod__badge--order">Под заказ</span>`;
  const oldPrice = p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString('ru-RU')} ₽</span>` : '';
  const compat = p.models.map(m => modelLabels[m] || m).join(' · ');
  const discount = p.oldPrice ? `<span class="list-discount">−${Math.round((1 - p.price/p.oldPrice)*100)}%</span>` : '';
  return `
    <div class="prod__card-list">
      <a href="product.html?id=${p.id}" class="pcl__img ${catBg[p.cat] || 'prod-oil'}">
        ${catSvg(p.cat)}
      </a>
      <div class="pcl__body">
        <div class="pcl__top">
          <span class="prod__sku">Арт. ${p.sku}</span>
          ${badge}
        </div>
        <a href="product.html?id=${p.id}" class="prod__name-link"><h3 class="pcl__name">${p.name}</h3></a>
        <div class="prod__compat">${compat}</div>
      </div>
      <div class="pcl__right">
        <div class="pcl__price">
          <span class="price-new">${p.price.toLocaleString('ru-RU')} ₽</span>
          ${oldPrice}
          ${discount}
        </div>
        <button class="btn btn--primary btn--sm add-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">В корзину</button>
      </div>
    </div>`;
}

/* --- PAGINATION --- */
function renderPagination(total, totalPages) {
  const el = document.getElementById('catPagination');
  if (totalPages <= 1) { el.innerHTML = ''; return; }

  let html = '';
  const p = state.page;

  html += `<button class="pag-btn" data-page="${p-1}" ${p===1?'disabled':''}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
  </button>`;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= p-1 && i <= p+1)) {
      html += `<button class="pag-btn ${i===p?'active':''}" data-page="${i}">${i}</button>`;
    } else if (i === p-2 || i === p+2) {
      html += `<span class="pag-dots">…</span>`;
    }
  }

  html += `<button class="pag-btn" data-page="${p+1}" ${p===totalPages?'disabled':''}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
  </button>`;

  el.innerHTML = html;
  el.querySelectorAll('.pag-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      state.page = parseInt(btn.dataset.page);
      renderProducts();
      window.scrollTo({ top: document.querySelector('.catalog-wrap').offsetTop - 80, behavior: 'smooth' });
    });
  });
}

/* --- ACTIVE FILTER TAGS --- */
function updateActiveFilters() {
  const el = document.getElementById('activeFilters');
  const tags = [];

  if (state.cat !== 'all') {
    const catNames = { engine:'Двигатель', suspension:'Подвеска', brakes:'Тормоза', electric:'Электро', filters:'Фильтры', cooling:'Охлаждение', trans:'Трансмиссия' };
    tags.push({ label: catNames[state.cat], key: 'cat' });
  }
  state.models.forEach(m => tags.push({ label: modelLabels[m] || m, key: 'model', val: m }));
  if (state.priceMin > 0 || state.priceMax < 20000) {
    tags.push({ label: `${state.priceMin.toLocaleString('ru-RU')}–${state.priceMax.toLocaleString('ru-RU')} ₽`, key: 'price' });
  }
  if (state.inStock) tags.push({ label: 'В наличии', key: 'stock' });
  if (state.search) tags.push({ label: `«${state.search}»`, key: 'search' });

  el.innerHTML = tags.map(t =>
    `<span class="filter-tag" data-key="${t.key}" data-val="${t.val||''}">${t.label} <button class="filter-tag__rm">×</button></span>`
  ).join('');

  el.querySelectorAll('.filter-tag__rm').forEach(btn => {
    btn.addEventListener('click', () => {
      const { key, val } = btn.closest('.filter-tag').dataset;
      if (key === 'cat')    { state.cat = 'all'; document.querySelector('input[name="cat"][value="all"]').checked = true; }
      if (key === 'model')  { state.models = state.models.filter(m => m !== val); document.querySelector(`input[name="model"][value="${val}"]`).checked = false; }
      if (key === 'price')  { state.priceMin = 0; state.priceMax = 20000; syncPriceUI(); }
      if (key === 'stock')  { state.inStock = false; document.getElementById('inStockOnly').checked = false; }
      if (key === 'search') { state.search = ''; document.getElementById('searchInput').value = ''; }
      state.page = 1;
      renderProducts();
    });
  });
}

function updateFilterBadge() {
  let count = 0;
  if (state.cat !== 'all') count++;
  count += state.models.length;
  if (state.priceMin > 0 || state.priceMax < 20000) count++;
  if (state.inStock) count++;
  if (state.search) count++;
  const badge = document.getElementById('filterCountBadge');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

/* --- PRICE RANGE SYNC --- */
function syncPriceUI() {
  const min = document.getElementById('priceMin');
  const max = document.getElementById('priceMax');
  const minI = document.getElementById('priceMinInput');
  const maxI = document.getElementById('priceMaxInput');
  const fill = document.getElementById('rangeFill');
  min.value = state.priceMin;
  max.value = state.priceMax;
  minI.value = state.priceMin;
  maxI.value = state.priceMax;
  const pct1 = (state.priceMin / 20000) * 100;
  const pct2 = (state.priceMax / 20000) * 100;
  fill.style.left = pct1 + '%';
  fill.style.width = (pct2 - pct1) + '%';
}

/* --- NOUN HELPER --- */
function noun(n, one, few, many) {
  const m = n % 100;
  if (m >= 11 && m <= 19) return many;
  const r = n % 10;
  if (r === 1) return one;
  if (r >= 2 && r <= 4) return few;
  return many;
}

/* --- EVENT BINDINGS --- */
function bindEvents() {

  /* Category radio */
  document.querySelectorAll('input[name="cat"]').forEach(input => {
    input.addEventListener('change', () => {
      state.cat = input.value;
      state.page = 1;
      renderProducts();
    });
  });

  /* Model checkboxes */
  document.querySelectorAll('input[name="model"]').forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.models.includes(input.value)) state.models.push(input.value);
      } else {
        state.models = state.models.filter(m => m !== input.value);
      }
      state.page = 1;
      renderProducts();
    });
  });

  /* Price range sliders */
  const minSlider = document.getElementById('priceMin');
  const maxSlider = document.getElementById('priceMax');
  const minInput  = document.getElementById('priceMinInput');
  const maxInput  = document.getElementById('priceMaxInput');

  minSlider.addEventListener('input', () => {
    if (+minSlider.value > state.priceMax - 100) minSlider.value = state.priceMax - 100;
    state.priceMin = +minSlider.value;
    syncPriceUI();
    state.page = 1;
    renderProducts();
  });

  maxSlider.addEventListener('input', () => {
    if (+maxSlider.value < state.priceMin + 100) maxSlider.value = state.priceMin + 100;
    state.priceMax = +maxSlider.value;
    syncPriceUI();
    state.page = 1;
    renderProducts();
  });

  minInput.addEventListener('change', () => {
    let v = Math.max(0, Math.min(+minInput.value, state.priceMax - 100));
    state.priceMin = v;
    syncPriceUI();
    state.page = 1;
    renderProducts();
  });

  maxInput.addEventListener('change', () => {
    let v = Math.min(20000, Math.max(+maxInput.value, state.priceMin + 100));
    state.priceMax = v;
    syncPriceUI();
    state.page = 1;
    renderProducts();
  });

  /* In stock */
  document.getElementById('inStockOnly').addEventListener('change', e => {
    state.inStock = e.target.checked;
    state.page = 1;
    renderProducts();
  });

  /* Search */
  let searchTimer;
  document.getElementById('searchInput').addEventListener('input', e => {
    clearTimeout(searchTimer);
    document.getElementById('searchClear').style.display = e.target.value ? 'flex' : 'none';
    searchTimer = setTimeout(() => {
      state.search = e.target.value;
      state.page = 1;
      renderProducts();
    }, 280);
  });

  document.getElementById('searchClear').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClear').style.display = 'none';
    state.search = '';
    state.page = 1;
    renderProducts();
  });

  /* Sort */
  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    state.page = 1;
    renderProducts();
  });

  /* View toggle */
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.view = btn.dataset.view;
      renderProducts();
    });
  });

  /* Apply / Reset buttons */
  document.getElementById('applyFilters').addEventListener('click', () => {
    closeMobileFilters();
    renderProducts();
  });

  document.getElementById('resetFilters').addEventListener('click', resetFilters);
  document.getElementById('emptyReset') && document.getElementById('emptyReset').addEventListener('click', resetFilters);

  /* Mobile filter panel */
  const mobileFilterBtn = document.getElementById('mobileFilterBtn');
  const sidebar = document.getElementById('catsidebar');
  const filterOverlay = document.getElementById('filterOverlay');

  mobileFilterBtn.addEventListener('click', () => {
    sidebar.classList.add('catsidebar--open');
    filterOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });

  filterOverlay.addEventListener('click', closeMobileFilters);

  const closeMobileFilterBtn = document.getElementById('closeMobileFilter');
  if (closeMobileFilterBtn) {
    closeMobileFilterBtn.addEventListener('click', closeMobileFilters);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMobileFilters();
  });
}

function closeMobileFilters() {
  document.getElementById('catsidebar').classList.remove('catsidebar--open');
  document.getElementById('filterOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function resetFilters() {
  state.cat = 'all';
  state.models = [];
  state.priceMin = 0;
  state.priceMax = 20000;
  state.inStock = false;
  state.search = '';
  state.page = 1;
  document.querySelector('input[name="cat"][value="all"]').checked = true;
  document.querySelectorAll('input[name="model"]').forEach(i => i.checked = false);
  document.getElementById('inStockOnly').checked = false;
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  syncPriceUI();
  renderProducts();
}

/* --- URL PARAM: ?cat=engine --- */
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat && cat !== 'all') {
    const radio = document.querySelector(`input[name="cat"][value="${cat}"]`);
    if (radio) {
      radio.checked = true;
      state.cat = cat;
    }
  }
}

/* --- INIT --- */
applyUrlParams();
syncPriceUI();
bindEvents();
renderProducts();

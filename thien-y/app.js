(() => {
  const fmt = (n) => Number(n || 0).toLocaleString('vi-VN') + 'đ';
  let allItems = [];
  let combos = [];
  let activeCat = 'Tất cả';
  const cart = new Map();

  function pickImage(item) {
    const name = String(item.name || '').toLowerCase();
    const cat = String(item.category || '').toLowerCase();
    if (/chiên/.test(name)) return './assets/dish-sc-chien.jpg';
    if (/khô/.test(name)) return './assets/dish-sc-kho.jpg';
    if (/thập cẩm/.test(name)) return './assets/dish-sc-tc.jpg';
    if (/dimsum|há cảo|xíu mại|bánh bao|chân gà/.test(name + ' ' + cat)) return './assets/dish-dimsum.jpg';
    if (/nước|sâm|trà|coca|pepsi|bia|nước suối/.test(name + ' ' + cat)) return './assets/combo-don.jpg';
    return './assets/dish-sc-nuoc.jpg';
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function renderTabs() {
    const cats = ['Tất cả', ...new Set(allItems.map((i) => i.category).filter(Boolean))];
    const box = document.getElementById('menuTabs');
    box.innerHTML = cats.map((c) => `
      <button type="button" class="menu-tab ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c.toUpperCase()}</button>
    `).join('');
    box.querySelectorAll('.menu-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderTabs();
        renderMenu();
      });
    });
  }

  function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const list = activeCat === 'Tất cả' ? allItems : allItems.filter((i) => i.category === activeCat);
    grid.innerHTML = list.map((item) => `
      <article class="dish-card">
        <div class="dish-img">
          <img src="${pickImage(item)}" alt="${item.name}" loading="lazy" />
          <span class="dish-cat">${item.category || 'Đặc sắc'}</span>
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${item.name}</h3>
          <div class="dish-foot">
            <span class="dish-price">${fmt(item.price)}</span>
            <button type="button" class="btn-add" data-code="${item.code}">+ Chọn</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.btn-add').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = allItems.find((x) => x.code === btn.dataset.code);
        if (item) addToCart(item.code, item.name, item.price);
      });
    });
  }

  function renderCombos() {
    const imgs = ['./assets/combo-don.jpg', './assets/combo-dimsum.jpg', './assets/combo-giadinh.jpg'];
    const box = document.getElementById('comboGrid');
    box.innerHTML = combos.map((c, idx) => `
      <article class="combo-card">
        <img src="${imgs[idx % imgs.length]}" alt="${c.name}" loading="lazy" />
        <div class="combo-body">
          <h3 class="combo-name">${c.name}</h3>
          <div class="combo-prices">
            <span class="combo-sale">${fmt(c.price)}</span>
            ${c.original_price ? `<span class="combo-orig">${fmt(c.original_price)}</span>` : ''}
          </div>
          <button type="button" class="cta-gold btn-full" data-combo="${c.code}">+ CHỌN COMBO NÀY</button>
        </div>
      </article>
    `).join('');

    box.querySelectorAll('[data-combo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = combos.find((x) => x.code === btn.dataset.combo);
        if (c) addToCart(c.code, c.name, c.price);
      });
    });
  }

  function addToCart(code, name, price) {
    const cur = cart.get(code) || { code, name, price, qty: 0 };
    cur.qty += 1;
    cart.set(code, cur);
    updateCartUI();
    showToast(`Đã thêm "${name}" vào giỏ món`);
  }

  function updateCartUI() {
    let totalQty = 0;
    let totalAmt = 0;
    cart.forEach((v) => { totalQty += v.qty; totalAmt += v.qty * v.price; });
    document.getElementById('cartCount').textContent = totalQty;
    document.getElementById('cartTotal').textContent = fmt(totalAmt);
    const list = document.getElementById('cartItems');
    if (!cart.size) {
      list.innerHTML = '<p style="color:#6b635e;font-size:14px;">Chưa có món nào trong giỏ.</p>';
      return;
    }
    list.innerHTML = [...cart.values()].map((v) => `
      <div class="cart-item">
        <span><strong>${v.name}</strong> × ${v.qty}</span>
        <strong>${fmt(v.qty * v.price)}</strong>
      </div>
    `).join('');
  }

  // Hero Slider
  let slideIdx = 0;
  const slides = () => [...document.querySelectorAll('.slide')];
  const dots = () => [...document.querySelectorAll('.dot')];
  function goSlide(n) {
    const s = slides();
    if (!s.length) return;
    slideIdx = (n + s.length) % s.length;
    s.forEach((el, i) => el.classList.toggle('active', i === slideIdx));
    dots().forEach((el, i) => el.classList.toggle('active', i === slideIdx));
  }
  document.getElementById('slidePrev')?.addEventListener('click', () => goSlide(slideIdx - 1));
  document.getElementById('slideNext')?.addEventListener('click', () => goSlide(slideIdx + 1));
  dots().forEach((d) => d.addEventListener('click', () => goSlide(Number(d.dataset.slide))));
  setInterval(() => goSlide(slideIdx + 1), 5500);

  // Modals & Mobile Nav
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('mainNav')?.classList.toggle('open');
  });
  document.querySelectorAll('[data-open-modal="reservation"]').forEach((btn) => {
    btn.addEventListener('click', () => { document.getElementById('reservationModal').hidden = false; });
  });
  document.getElementById('openCartBtn')?.addEventListener('click', () => {
    updateCartUI();
    document.getElementById('cartModal').hidden = false;
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => { btn.closest('.modal-backdrop').hidden = true; });
  });
  document.getElementById('reservationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('reservationModal').hidden = true;
    showToast('Đã ghi nhận đặt bàn! Quán sẽ gọi xác nhận qua 0981.645.670');
    e.target.reset();
  });

  fetch('./data/menu-public.json')
    .then((r) => r.json())
    .then((data) => {
      allItems = (data.items || []).filter((x) => x.available !== false);
      combos = data.combos || [];
      renderTabs();
      renderMenu();
      renderCombos();
      updateCartUI();
    })
    .catch(() => showToast('Không tải được thực đơn, vui lòng tải lại trang.'));
})();

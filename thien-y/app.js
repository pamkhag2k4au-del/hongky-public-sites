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
    showToast._t = setTimeout(() => { el.hidden = true; }, 2400);
  }

  // 1. ANIMATED COUNT-UP NUMBERS (chạy mượt từ 0 -> số cuối giống Mì Cay Seoul)
  function animateCounter(el) {
    const target = Number(el.dataset.countTo || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString('vi-VN') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statsBand = document.getElementById('statsBand');
  if (statsBand && 'IntersectionObserver' in window) {
    let done = false;
    const obs = new IntersectionObserver((entries) => {
      if (!done && entries.some((e) => e.isIntersecting)) {
        done = true;
        statsBand.querySelectorAll('[data-count-to]').forEach(animateCounter);
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(statsBand);
  } else {
    document.querySelectorAll('[data-count-to]').forEach(animateCounter);
  }

  // 2. HIỆU ỨNG TUYẾT RƠI NHẸ MÙA NOEL T12
  const canvas = document.getElementById('snowCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });
    const flakes = Array.from({ length: 34 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 1.4 + Math.random() * 2.4, vy: 0.5 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.4,
    }));
    function drawSnow() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      for (const f of flakes) {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > H) { f.y = -4; f.x = Math.random() * W; }
        if (f.x > W) f.x = 0;
        if (f.x < 0) f.x = W;
      }
      ctx.fill();
      requestAnimationFrame(drawSnow);
    }
    requestAnimationFrame(drawSnow);
  }

  // 3. RENDER MENU & COMBOS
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
    const extraPromos = [
      { code: 'UD-THIENY-1', name: 'Ưu đãi 15 ngày · Ăn Ngon Quá Đời', desc: 'Áp dụng tại B4/21 Trần Đại Nghĩa từ 14/12 đến hết 28/12/2026.', price: 79000, original_price: 94000, img: './assets/hero-banner-2.jpg', badge: 'Ưu đãi đến 28/12' },
      { code: 'UD-THIENY-2', name: 'Tích điểm Hội viên · Quà Sinh nhật', desc: 'Quét QR Zalo OA nhận thông báo ưu đãi & quà tặng thành viên Hồng Ký.', price: 0, original_price: 0, img: './assets/dish-sc-chien.jpg', badge: 'Hội viên Hồng Ký' },
    ];
    const imgs = ['./assets/combo-don.jpg', './assets/combo-dimsum.jpg', './assets/combo-giadinh.jpg'];
    const cards = [
      ...combos.map((c, idx) => ({
        code: c.code,
        name: c.name,
        desc: 'Combo tiết kiệm áp dụng tại quán & mang về trong 15 ngày khai trương.',
        price: c.price,
        original_price: c.original_price,
        img: imgs[idx % imgs.length],
        badge: 'Ưu đãi đến 28/12',
      })),
      ...extraPromos,
    ];
    const box = document.getElementById('comboGrid');
    box.innerHTML = cards.map((c) => `
      <article class="combo-card">
        <div class="combo-thumb">
          <img src="${c.img}" alt="${c.name}" loading="lazy" />
          <span class="combo-pill">${c.badge}</span>
        </div>
        <div class="combo-body">
          <div>
            <h3 class="combo-name">${c.name}</h3>
            <p class="combo-desc">${c.desc}</p>
          </div>
          ${c.price > 0 ? `
            <div>
              <div class="combo-prices">
                <span class="combo-sale">${fmt(c.price)}</span>
                ${c.original_price ? `<span class="combo-orig">${fmt(c.original_price)}</span>` : ''}
              </div>
              <button type="button" class="cta-red btn-full" style="margin-top:8px" data-combo="${c.code}">+ Chọn combo</button>
            </div>
          ` : `<a href="https://zalo.me/2396168891059012123" target="_blank" rel="noopener" class="cta-red btn-full">Quan tâm Zalo OA</a>`}
        </div>
      </article>
    `).join('');

    box.querySelectorAll('[data-combo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cards.find((x) => x.code === btn.dataset.combo);
        if (c && c.price > 0) addToCart(c.code, c.name, c.price);
      });
    });

    const step = () => Math.max(280, Math.floor(box.clientWidth * 0.75));
    document.getElementById('promoPrev')?.addEventListener('click', () => box.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.getElementById('promoNext')?.addEventListener('click', () => box.scrollBy({ left: step(), behavior: 'smooth' }));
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
      list.innerHTML = '<p style="color:#6c5e5a;font-size:14px;">Chưa có món nào trong giỏ.</p>';
      return;
    }
    list.innerHTML = [...cart.values()].map((v) => `
      <div class="cart-item">
        <span><strong>${v.name}</strong> × ${v.qty}</span>
        <strong>${fmt(v.qty * v.price)}</strong>
      </div>
    `).join('');
  }

  // 4. HERO SLIDER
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

  // 5. TRỢ LÝ AI NHANH
  const aiPanel = document.getElementById('aiChatPanel');
  const aiBody = document.getElementById('aiChatBody');
  const aiGreeting = document.getElementById('aiGreeting');
  const toggleAi = () => {
    aiPanel.hidden = !aiPanel.hidden;
    if (!aiPanel.hidden && aiGreeting) aiGreeting.style.display = 'none';
  };
  document.getElementById('toggleAiChat')?.addEventListener('click', toggleAi);
  document.getElementById('navOpenAiBtn')?.addEventListener('click', toggleAi);
  document.getElementById('closeAiChat')?.addEventListener('click', () => { aiPanel.hidden = true; });
  document.getElementById('closeAiGreeting')?.addEventListener('click', () => { aiGreeting.style.display = 'none'; });

  const aiAnswers = {
    'Combo ưu đãi 15 ngày có gì?': 'Từ 14/12–28/12/2026 có 3 combo: Combo Đơn 79.000đ (gốc 94K), Combo Dimsum 164.000đ (gốc 202K) và Combo Gia Đình 264.000đ (gốc 316K).',
    'Món nào ngon nhất quán?': 'Top bán chạy nhất tại Thiên Ý: Sủi Cảo Thập Cẩm (99K), Mì Sủi Cảo Tôm Thịt (72K), Sủi Cảo Chiên Giòn (72K) và Há Cảo Tôm hấp nóng (45K).',
    'Địa chỉ và giờ mở cửa?': 'Sủi Cảo Thiên Ý ở B4/21 Trần Đại Nghĩa, Tân Nhựt, Bình Chánh, TP.HCM · Mở cửa 07:00 – 22:00 hàng ngày · Hotline 0981.645.670.',
  };
  document.querySelectorAll('[data-ai-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.aiQ;
      aiBody.insertAdjacentHTML('beforeend', `<div class="ai-msg user">${q}</div><div class="ai-msg bot">${aiAnswers[q] || 'Bạn gọi Hotline 0981.645.670 để được phục vụ ngay nhé!'}</div>`);
      aiBody.scrollTop = aiBody.scrollHeight;
    });
  });

  // 6. MODALS & MOBILE MENU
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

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

  // 3. RENDER DANH MỤC NHÓM MÓN (TRANG CHỦ -> MỞ SANG thuc-don.html) & TRANG THỰC ĐƠN RIÊNG
  const slugify = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function renderCategoryShowcase() {
    const grid = document.getElementById('categoryShowcaseGrid');
    if (!grid) return;
    const catImgs = {
      'Sủi Cảo Thủ Công': './assets/dish-sc-tc.jpg',
      'Mì & Hủ Tiếu': './assets/dish-sc-nuoc.jpg',
      'Dimsum Hấp Nóng': './assets/dish-dimsum.jpg',
      'Nước Sâm & Đồ Uống': './assets/combo-don.jpg',
    };
    const cats = [...new Set(allItems.map((i) => i.category).filter(Boolean))];
    grid.innerHTML = cats.map((cat) => {
      const count = allItems.filter((i) => i.category === cat).length;
      const slug = slugify(cat);
      const img = catImgs[cat] || pickImage({ category: cat, name: cat });
      return `
        <a class="cat-card" href="./thuc-don.html#${slug}">
          <img src="${img}" alt="${cat}" loading="lazy" />
          <div class="cat-card-label">
            ${cat.toUpperCase()}
            <span class="cat-card-count">${count} món · Bấm xem →</span>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderMenuPage() {
    const container = document.getElementById('menuGroupsContainer');
    const pillBar = document.getElementById('menuPillBar');
    if (!container || !pillBar) return;
    const cats = [...new Set(allItems.map((i) => i.category).filter(Boolean))];
    const countPill = document.getElementById('menuCountPill');
    if (countPill) countPill.textContent = `${allItems.length} MÓN · ${cats.length} NHÓM`;

    const icons = { 'Sủi Cảo Thủ Công': '🥟', 'Mì & Hủ Tiếu': '🍜', 'Dimsum Hấp Nóng': '🥢', 'Nước Sâm & Đồ Uống': '🧋' };
    pillBar.innerHTML = cats.map((c, idx) => `
      <a class="menu-pill ${idx === 0 ? 'active' : ''}" href="#${slugify(c)}">${icons[c] || '🍽️'} ${c}</a>
    `).join('');

    container.innerHTML = cats.map((cat) => {
      const items = allItems.filter((i) => i.category === cat);
      const slug = slugify(cat);
      return `
        <section class="menu-group-block" id="${slug}">
          <div class="menu-group-head">
            <h2>${icons[cat] || '🍽️'} ${cat}</h2>
            <span class="menu-group-badge">${items.length} món</span>
          </div>
          <div class="menu-grid">
            ${items.map((item) => `
              <article class="dish-card">
                <div class="dish-img">
                  <img src="${pickImage(item)}" alt="${item.name}" loading="lazy" />
                </div>
                <div class="dish-body">
                  <h3 class="dish-name">${item.name}</h3>
                  <div class="dish-foot">
                    <span class="dish-price">${fmt(item.price)}</span>
                    <button type="button" class="btn-add" data-code="${item.code}">+ Chọn</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      `;
    }).join('');

    container.querySelectorAll('.btn-add').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = allItems.find((x) => x.code === btn.dataset.code);
        if (item) addToCart(item.code, item.name, item.price);
      });
    });

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 150);
    }
  }

  // GPS TÌM QUÁN SỦI CẢO THIÊN Ý (100% thuần thương hiệu Sủi Cảo Thiên Ý)
  const BRANCHES = [
    { name: 'Sủi Cảo Thiên Ý — Trần Đại Nghĩa', addr: 'B4/21 Trần Đại Nghĩa, Tân Nhựt, Bình Chánh, TP.HCM', phone: '0981.645.670', lat: 10.7429, lng: 106.5653, featured: true },
  ];

  function distKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function renderLocator(userCoords = null) {
    const box = document.getElementById('branchLocatorList');
    if (!box) return;
    const list = BRANCHES.map((b) => ({
      ...b,
      km: userCoords ? distKm(userCoords.lat, userCoords.lng, b.lat, b.lng) : null,
    }));
    if (userCoords) list.sort((a, b) => a.km - b.km);
    box.innerHTML = list.map((b, i) => `
      <div class="loc-item ${i === 0 && userCoords ? 'nearest' : ''}">
        <div>
          <div class="loc-name">${b.name}${b.km !== null ? `<span class="loc-dist">${b.km.toFixed(1)} km</span>` : ''}</div>
          <div class="loc-addr">${b.addr} · ☎ ${b.phone}</div>
        </div>
        <div class="loc-actions">
          <a class="loc-btn" href="tel:${b.phone.replace(/\D/g, '')}">Gọi</a>
          <a class="loc-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.name + ' ' + b.addr)}" target="_blank" rel="noopener">Chỉ đường →</a>
        </div>
      </div>
    `).join('');
  }

  document.querySelectorAll('[data-open-modal="locator"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderLocator();
      document.getElementById('locatorModal').hidden = false;
    });
  });

  document.getElementById('btnLocateGps')?.addEventListener('click', () => {
    const st = document.getElementById('locStatus');
    if (!navigator.geolocation) {
      st.textContent = 'Trình duyệt không hỗ trợ GPS. Bạn chọn trực tiếp chi nhánh bên dưới nhé.';
      return;
    }
    st.textContent = 'Đang lấy vị trí GPS của bạn...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        st.textContent = 'Đã định vị xong! Đang sắp xếp chi nhánh gần bạn nhất lên đầu tiên.';
        renderLocator({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        st.textContent = 'Bạn chưa cấp quyền vị trí — hiển thị danh sách đầy đủ các chi nhánh.';
        renderLocator();
      },
      { timeout: 8000 }
    );
  });

  function renderTabs() { renderCategoryShowcase(); renderMenuPage(); }
  function renderMenu() {}

  function renderCombos() {
    const thienYExtraPromos = [
      {
        code: 'TY-DATBAN',
        name: 'Đặt bàn nhóm & Gia đình · Phục vụ nóng hổi',
        desc: 'Đặt trước cho nhóm bạn & gia đình tại B4/21 Trần Đại Nghĩa, giữ bàn đẹp và lên món nhanh.',
        price: 0,
        original_price: 0,
        img: './assets/hero-banner-2.jpg',
        badge: 'Đặt bàn Thiên Ý',
        ctaLabel: 'Gọi quán 0981.645.670',
        ctaUrl: 'tel:0981645670',
      },
      {
        code: 'TY-ZALO',
        name: 'Quan tâm Zalo OA Sủi Cảo Thiên Ý · Nhận ưu đãi sớm',
        desc: 'Nhận thông báo chương trình ưu đãi mới nhất, thực đơn theo mùa và quà tặng thành viên Thiên Ý.',
        price: 0,
        original_price: 0,
        img: './assets/dish-sc-chien.jpg',
        badge: 'Zalo OA Thiên Ý',
        ctaLabel: 'Quan tâm Zalo OA',
        ctaUrl: 'https://zalo.me/2396168891059012123',
      },
    ];
    const imgs = ['./assets/combo-don.jpg', './assets/combo-dimsum.jpg', './assets/combo-giadinh.jpg'];
    const cards = [
      ...combos.map((c, idx) => ({
        code: c.code,
        name: c.name,
        desc: 'Áp dụng tại Sủi Cảo Thiên Ý B4/21 Trần Đại Nghĩa từ 14/12 đến hết 28/12/2026.',
        price: c.price,
        original_price: c.original_price,
        img: imgs[idx % imgs.length],
        badge: 'Ưu đãi đến 28/12',
      })),
      ...thienYExtraPromos,
    ];
    const box = document.getElementById('comboGrid');
    if (!box) return;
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
          ` : (c.ctaAction === 'locator'
            ? `<button type="button" class="cta-red btn-full" data-open-locator="1">${c.ctaLabel}</button>`
            : `<a href="${c.ctaUrl || 'https://zalo.me/2396168891059012123'}" ${String(c.ctaUrl || '').startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="cta-red btn-full">${c.ctaLabel || 'Xem ưu đãi'}</a>`)}
        </div>
      </article>
    `).join('');

    box.querySelectorAll('[data-combo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cards.find((x) => x.code === btn.dataset.combo);
        if (c && c.price > 0) addToCart(c.code, c.name, c.price);
      });
    });
    box.querySelectorAll('[data-open-locator]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderLocator();
        document.getElementById('locatorModal').hidden = false;
      });
    });

    const step = () => Math.max(280, Math.floor(box.clientWidth * 0.75));
    document.getElementById('promoPrev')?.addEventListener('click', () => box.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.getElementById('promoNext')?.addEventListener('click', () => box.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  const spaceTrack = document.getElementById('spaceTrack');
  if (spaceTrack) {
    const sStep = () => Math.max(320, Math.floor(spaceTrack.clientWidth * 0.72));
    document.getElementById('spacePrev')?.addEventListener('click', () => spaceTrack.scrollBy({ left: -sStep(), behavior: 'smooth' }));
    document.getElementById('spaceNext')?.addEventListener('click', () => spaceTrack.scrollBy({ left: sStep(), behavior: 'smooth' }));
  }

  const custTrack = document.getElementById('custTrack');
  if (custTrack) {
    const cStep = () => Math.max(320, Math.floor(custTrack.clientWidth * 0.72));
    document.getElementById('custPrev')?.addEventListener('click', () => custTrack.scrollBy({ left: -cStep(), behavior: 'smooth' }));
    document.getElementById('custNext')?.addEventListener('click', () => custTrack.scrollBy({ left: cStep(), behavior: 'smooth' }));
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
    const countEl = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotal');
    const list = document.getElementById('cartItems');
    if (countEl) countEl.textContent = totalQty;
    if (totalEl) totalEl.textContent = fmt(totalAmt);
    if (!list) return;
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

  // 4. HERO SLIDER + MULTI-LAYER PARALLAX 3D ("BƯỚC VÀO TRONG TRANH")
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
  setInterval(() => goSlide(slideIdx + 1), 6000);

  const heroEl = document.getElementById('parallaxHero');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroEl && !reduceMotion) {
    let targetX = 0, targetY = 0, curX = 0, curY = 0;
    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    heroEl.addEventListener('mouseleave', () => { targetX = 0; targetY = 0; });

    function tickParallax() {
      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;
      const scrollRatio = Math.min(1.2, Math.max(0, window.scrollY / Math.max(1, heroEl.offsetHeight)));
      const activeSlide = heroEl.querySelector('.slide.active');
      if (activeSlide) {
        activeSlide.querySelectorAll('.parallax-layer').forEach((layer) => {
          const d = Number(layer.dataset.depth || 0.25);
          if (layer.classList.contains('slide-bg')) {
            const tx = -curX * 42;
            const ty = -curY * 26 + scrollRatio * 145;
            const sc = 1.12 + scrollRatio * 0.16;
            layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
          } else if (layer.classList.contains('hero-depth-stage')) {
            const tx = curX * 34;
            const ty = curY * 22 - scrollRatio * 95;
            const rotY = curX * 10;
            const rotX = -curY * 8;
            layer.style.transform = `perspective(900px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
          } else if (layer.classList.contains('depth-mascot')) {
            const tx = curX * 24;
            const ty = curY * 18 - scrollRatio * 48;
            layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 40px)`;
          } else if (layer.classList.contains('slide-content')) {
            const tx = curX * 16;
            const ty = curY * 10 - scrollRatio * 58;
            layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          } else {
            const tx = -curX * 55 * d;
            const ty = -curY * 32 * d + scrollRatio * 95 * d;
            layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
          }
        });
      }
      requestAnimationFrame(tickParallax);
    }
    requestAnimationFrame(tickParallax);
  }

  // 4B. SCROLL-REVEAL CHUYỂN CẢNH TỪNG KHỐI KHI CUỘN TRANG
  const revealTargets = [...document.querySelectorAll('main > section.section')];
  if (revealTargets.length && 'IntersectionObserver' in window && !reduceMotion) {
    revealTargets.forEach((sec) => sec.classList.add('reveal-section'));
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((sec) => revObs.observe(sec));
  }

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
  if (aiGreeting) setTimeout(() => { aiGreeting.style.display = 'none'; }, 6000);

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

  if (document.getElementById('categoryShowcaseGrid') || document.getElementById('menuGroupsContainer') || document.getElementById('comboGrid')) {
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
  }
})();

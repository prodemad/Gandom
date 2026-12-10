/* =====================================================
   اسکریپت تعاملی مینیمال — گالری عروس گندم (نسخه ۲.۱)
   ===================================================== */
(function () {
  'use strict';

  const toFa = (n) => Number(n).toLocaleString('fa-IR');
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];

  const cfg = window.gandomData || {
    themeImg: '',
    shopUrl: '#shop'
  };
  const IMG = cfg.themeImg;

  /* 1. نوار پیشرفت اسکرول، هدر چسبان و دکمه بازگشت به بالا */
  const progressBar = $('#progressBar');
  const siteHeader = $('#siteHeader');
  const backTop = $('#backTop');

  window.addEventListener('scroll', () => {
    const sc = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && h > 0) progressBar.style.width = ((sc / h) * 100) + '%';
    if (siteHeader) siteHeader.classList.toggle('scrolled', sc > 24);
    if (backTop) backTop.classList.toggle('show', sc > 520);
  }, { passive: true });

  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* 2. نوار جستجو و منوی موبایل */
  const searchBar = $('#searchBar');
  const mobileMenu = $('#mobileMenu');
  if ($('#searchBtn') && searchBar) {
    $('#searchBtn').addEventListener('click', () => {
      searchBar.classList.toggle('open');
      const inp = $('input[type="search"]', searchBar);
      if (searchBar.classList.contains('open') && inp) inp.focus();
    });
  }
  if ($('#searchClose') && searchBar) {
    $('#searchClose').addEventListener('click', () => searchBar.classList.remove('open'));
  }
  if ($('#menuBtn') && mobileMenu) {
    $('#menuBtn').addEventListener('click', () => mobileMenu.classList.toggle('open'));
    $$('.mob-link', mobileMenu).forEach((a) => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
  }

  /* 3. Toast */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    const txt = $('#toastMsg');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* 4. انیمیشن ورود نرم (Scroll Reveal) */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el) => revObs.observe(el));

  /* 5. شمارنده اعداد هیرو */
  const cntObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const dur = 1300;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = toFa(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('.counter').forEach((el) => cntObs.observe(el));

  /* 6. حرکت سه‌بعدی ملایم قاب عکس هیرو */
  const heroStage = $('#heroStage');
  const heroTilt = $('#heroTilt');
  if (heroStage && heroTilt && window.matchMedia('(pointer:fine)').matches) {
    heroStage.addEventListener('mousemove', (e) => {
      const r = heroStage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroTilt.style.transform = `rotateY(${x * -5}deg) rotateX(${y * 5}deg)`;
    });
    heroStage.addEventListener('mouseleave', () => {
      heroTilt.style.transform = 'rotateY(0) rotateX(0)';
    });
  }

  /* 7. فیلتر دسته‌ای محصولات واقعی ووکامرس */
  const wcFilterTabs = $('#wcFilterTabs');
  const wcGrid = $('#wcProductGrid');
  if (wcFilterTabs && wcGrid) {
    $$('button', wcFilterTabs).forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('button', wcFilterTabs).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const slug = btn.dataset.wcCat;
        $$('.product', wcGrid).forEach((card) => {
          const cats = (card.dataset.cats || '').split(' ');
          card.style.display = (slug === 'all' || cats.includes(slug)) ? '' : 'none';
        });
      });
    });
  }

  /* 8. محصولات پیش‌نمایش (پیش از ایمپورت CSV در ووکامرس) + ست‌ساز عروس */
  const DEMO_CATS = [
    { id: 'crown', name: 'تاج عروس' },
    { id: 'turban', name: 'کلاه و توربان' },
    { id: 'gloves', name: 'دستکش عروس' },
    { id: 'cape', name: 'شنل و تور' },
    { id: 'gift', name: 'گیفت عروس' },
    { id: 'balehboroon', name: 'لوازم بله‌برون' }
  ];

  const DEMO_PRODUCTS = [
    { id: 1, title: 'تاج عروس کریستالی مدل مهتاب', cat: 'crown', price: 1850000, oldPrice: 2200000, badge: 'پرفروش', badgeType: '', img: IMG + 'crown.jpg', desc: 'تاج دست‌ساز با نگین‌های سواروسکی و مروارید پرورشی، سبک و راحت روی شینیون.' },
    { id: 2, title: 'ریسه مو مرواریدی مدل گندم', cat: 'crown', price: 780000, oldPrice: null, badge: 'جدید', badgeType: 'new', img: IMG + 'hero.jpg', desc: 'ریسه منعطف با مروارید و برگ‌های طلایی ظریف، قابل فرم‌دهی روی انواع شینیون.' },
    { id: 3, title: 'توربان ساتن عروس مدل حریر', cat: 'turban', price: 980000, oldPrice: 1150000, badge: '٪۱۵ تخفیف', badgeType: 'sale', img: IMG + 'turban.jpg', desc: 'توربان ساتن ابریشمی اعلا با گل‌سینه مرواریددوزی و کریستال، مناسب عقد محضری.' },
    { id: 4, title: 'کلاه فرنچ عروس با تور مرواریدی', cat: 'turban', price: 1120000, oldPrice: null, badge: 'خاص', badgeType: 'new', img: IMG + 'turban.jpg', desc: 'کلاه فرنچ کلاسیک با تور نقطه‌ای مرواریدی برای استایل اروپایی و فرمالیته.' },
    { id: 5, title: 'دستکش توری دانتل مدل الیزه', cat: 'gloves', price: 540000, oldPrice: 650000, badge: 'پرفروش', badgeType: '', img: IMG + 'gloves.jpg', desc: 'دستکش بلند دانتل فرانسوی با اپلیکه گل و مروارید، بسیار لطیف و خوش‌فرم.' },
    { id: 6, title: 'دستکش ساتن کوتاه مچی پاپیونی', cat: 'gloves', price: 420000, oldPrice: null, badge: null, badgeType: '', img: IMG + 'gloves.jpg', desc: 'دستکش مچی ساتن مات با پاپیون ظریف و مروارید، ایده‌آل برای مراسم عقد.' },
    { id: 7, title: 'شنل عروس مرواریددوزی مدل رویال', cat: 'cape', price: 1960000, oldPrice: 2300000, badge: '٪۱۵ تخفیف', badgeType: 'sale', img: IMG + 'cape-single.jpg', desc: 'شنل توری بلند با مرواریددوزی دست‌دوز و یقه ساتن، مناسب ورود به تالار.' },
    { id: 8, title: 'تور سر عروس حاشیه دانتل ۳ متری', cat: 'cape', price: 1640000, oldPrice: null, badge: 'محبوب', badgeType: '', img: IMG + 'veil.jpg', desc: 'تور سر کلیسایی با حاشیه دانتل کارشده و شانه فلزی محکم.' },
    { id: 9, title: 'گیفت عروسی شیشه گل و مروارید (۲۰ عددی)', cat: 'gift', price: 920000, oldPrice: 1080000, badge: 'اقتصادی', badgeType: 'sale', img: IMG + 'gift.jpg', desc: 'پک ۲۰ عددی گیفت شیشه‌ای با گل خشک طبیعی، روبان ساتن و کارت نام عروس و داماد.' },
    { id: 10, title: 'پک کامل بله‌برون (دفتر، قند، قرآن و جام)', cat: 'balehboroon', price: 2950000, oldPrice: 3400000, badge: 'ست کامل', badgeType: 'new', img: IMG + 'balehboroon.jpg', desc: 'ست هماهنگ بله‌برون با تزیین مخمل کرم، مروارید و گل‌آرایی دست‌ساز.' }
  ];

  const demoGrid = $('#demoProductGrid');
  const demoTabs = $('#demoFilterTabs');
  let activeDemoCat = 'all';

  function openDemoQV(id) {
    const p = DEMO_PRODUCTS.find((x) => x.id === id);
    const modal = $('#qvModal');
    const body = $('#qvBody');
    if (!p || !modal || !body) return;
    body.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div>
        <h3 style="font-size:1.25rem;margin-bottom:.5rem;font-weight:900">${p.title}</h3>
        <div class="p-price" style="justify-content:flex-start;margin-bottom:.9rem">
          <span class="now" style="font-size:1.2rem">${toFa(p.price)} تومان</span>
          ${p.oldPrice ? `<span class="old">${toFa(p.oldPrice)}</span>` : ''}
        </div>
        <p style="color:var(--muted);font-size:.9rem;margin-bottom:1.2rem">${p.desc}</p>
        <a href="#contact" class="btn btn-gold" data-qv-order="${p.title}" style="width:100%">ثبت سفارش</a>
      </div>`;
    modal.classList.add('open');
    const ord = $('[data-qv-order]', body);
    if (ord) {
      ord.addEventListener('click', () => {
        modal.classList.remove('open');
        const msg = $('#contactMsg');
        if (msg) msg.value = `سلام، برای سفارش «${p.title}» پیام می‌دهم.`;
      });
    }
  }

  function renderDemoShop() {
    if (!demoGrid || !demoTabs) return;
    demoTabs.innerHTML = `<button type="button" class="${activeDemoCat === 'all' ? 'active' : ''}" data-cat="all">همه</button>` +
      DEMO_CATS.map((c) => `<button type="button" class="${activeDemoCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');
    $$('button', demoTabs).forEach((b) => b.addEventListener('click', () => {
      activeDemoCat = b.dataset.cat;
      renderDemoShop();
    }));

    const list = DEMO_PRODUCTS.filter((p) => activeDemoCat === 'all' || p.cat === activeDemoCat);
    demoGrid.innerHTML = list.map((p) => `
      <article class="p-card">
        <div class="p-img">
          <img src="${p.img}" alt="${p.title}" loading="lazy" data-qv="${p.id}" style="cursor:pointer">
          ${p.badge ? `<span class="badge ${p.badgeType}">${p.badge}</span>` : ''}
          <div class="p-tools">
            <button type="button" class="tool-btn" data-qv="${p.id}" title="مشاهده سریع">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="p-body">
          <h4><a href="#qv" data-qv="${p.id}">${p.title}</a></h4>
          <div class="p-price">
            <span class="now">${toFa(p.price)} <small style="font-weight:500;font-size:.74rem">تومان</small></span>
            ${p.oldPrice ? `<span class="old">${toFa(p.oldPrice)}</span>` : ''}
          </div>
          <button type="button" class="add-btn" data-qv="${p.id}">مشاهده محصول</button>
        </div>
      </article>`).join('');

    $$('[data-qv]', demoGrid).forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      openDemoQV(+el.dataset.qv);
    }));
  }
  renderDemoShop();

  $$('[data-filter-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      activeDemoCat = card.dataset.filterJump;
      renderDemoShop();
    });
  });

  $$('[data-close-qv]').forEach((b) => b.addEventListener('click', () => {
    const m = $('#qvModal');
    if (m) m.classList.remove('open');
  }));

  /* 9. ست‌ساز هوشمند عروس با ۱۵٪ تخفیف */
  const bundleControls = $('#bundleControls');
  const bundleCollage = $('#bundleCollage');
  const bundlePrices = $('#bundlePrices');
  if (bundleControls && bundleCollage && bundlePrices) {
    const BUNDLE_GROUPS = [
      { key: 'head', label: 'تاج یا توربان', items: DEMO_PRODUCTS.filter((p) => p.cat === 'crown').slice(0, 2) },
      { key: 'hand', label: 'دستکش عروس', items: DEMO_PRODUCTS.filter((p) => p.cat === 'gloves').slice(0, 2) },
      { key: 'cover', label: 'شنل یا تور سر', items: DEMO_PRODUCTS.filter((p) => p.cat === 'cape').slice(0, 2) }
    ];
    const sel = { head: 1, hand: 5, cover: 7 };

    const renderBundle = () => {
      bundleControls.innerHTML = `<div class="bundle-steps">` + BUNDLE_GROUPS.map((g, gi) => `
        <div>
          <div class="b-step-head"><span class="b-step-num">${toFa(gi + 1)}</span> ${g.label}</div>
          <div class="b-options">
            ${g.items.map((p) => `
              <button type="button" class="b-opt ${sel[g.key] === p.id ? 'selected' : ''}" data-bkey="${g.key}" data-bid="${p.id}">
                <img src="${p.img}" alt="${p.title}">
                <div>
                  <b>${p.title}</b>
                  <span>${toFa(p.price)} تومان</span>
                </div>
              </button>`).join('')}
          </div>
        </div>`).join('') + `</div>`;

      $$('.b-opt', bundleControls).forEach((btn) => btn.addEventListener('click', () => {
        sel[btn.dataset.bkey] = +btn.dataset.bid;
        renderBundle();
      }));

      const chosen = Object.values(sel).map((id) => DEMO_PRODUCTS.find((p) => p.id === id)).filter(Boolean);
      const raw = chosen.reduce((s, p) => s + p.price, 0);
      const final = Math.round((raw * 0.85) / 1000) * 1000;
      const saved = raw - final;

      bundleCollage.innerHTML = chosen.map((p) => `<img src="${p.img}" alt="${p.title}">`).join('');
      bundlePrices.innerHTML = `
        <div class="row"><span>جمع کل</span><span style="text-decoration:line-through">${toFa(raw)} تومان</span></div>
        <div class="final"><span>با ۱۵٪ تخفیف</span><span style="color:var(--gold-dark)">${toFa(final)} تومان</span></div>
        <span class="save-pill">${toFa(saved)} تومان سود شما</span>`;

      const orderBtn = $('#wpBundleOrderBtn');
      if (orderBtn) {
        orderBtn.onclick = () => {
          const msg = $('#contactMsg');
          if (msg) {
            msg.value = `سلام، قصد سفارش ست ۳ تکه عروس (${chosen.map((c) => c.title).join(' + ')}) با مبلغ ${toFa(final)} تومان را دارم.`;
          }
        };
      }
    };
    renderBundle();
  }

  /* 10. شمارش معکوس */
  const cdD = $('#cdD'), cdH = $('#cdH'), cdM = $('#cdM'), cdS = $('#cdS');
  if (cdD && cdH && cdM && cdS) {
    const endAt = Date.now() + ((2 * 86400) + (14 * 3600) + (32 * 60) + 19) * 1000;
    const padFa = (n) => String(n).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
    const tick = () => {
      const diff = Math.max(0, Math.floor((endAt - Date.now()) / 1000));
      cdD.textContent = padFa(Math.floor(diff / 86400));
      cdH.textContent = padFa(Math.floor((diff % 86400) / 3600));
      cdM.textContent = padFa(Math.floor((diff % 3600) / 60));
      cdS.textContent = padFa(diff % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* 11. لایت‌باکس گالری */
  const lbModal = $('#lbModal');
  const lbImg = $('#lbImg');
  if (lbModal && lbImg) {
    $$('[data-lightbox]').forEach((el) => {
      el.addEventListener('click', () => {
        lbImg.src = el.dataset.lightbox;
        lbModal.classList.add('open');
      });
    });
    $$('[data-close-lb]').forEach((b) => b.addEventListener('click', () => lbModal.classList.remove('open')));
  }

  /* 12. اسلایدر نظرات مشتریان */
  const TESTIS = [
    { name: 'نازنین رضایی', city: 'تهران', text: '«تاج کریستالی مهتاب و دستکش الیزه واقعاً بی‌نظیر بودند و سالم رسیدند.»' },
    { name: 'مهسا کاظمی', city: 'مشهد', text: '«حضوری در بازار جواد خرید کردم؛ تنوع توربان‌ها و ست بله‌برون عالی بود.»' },
    { name: 'سارا احمدی', city: 'اصفهان', text: '«شنل مرواریددوزی رویال دقیقاً مطابق عکس بود و بسته‌بندی بسیار تمیزی داشت.»' }
  ];
  const tBox = $('#testiBox'), tDots = $('#sliderDots'), tStage = $('#testiStage');
  if (tBox && tDots) {
    let tIdx = 0;
    let timer;
    const renderT = () => {
      const t = TESTIS[tIdx];
      tBox.innerHTML = `
        <div class="testi-card">
          <div class="stars">★★★★★</div>
          <p>${t.text}</p>
          <div class="testi-user"><b>${t.name}</b><span>— ${t.city}</span></div>
        </div>`;
      tDots.innerHTML = TESTIS.map((_, i) => `<button type="button" class="${i === tIdx ? 'active' : ''}" aria-label="نظر ${i + 1}"></button>`).join('');
      $$('button', tDots).forEach((b, i) => b.addEventListener('click', () => { tIdx = i; renderT(); }));
    };
    renderT();
    const start = () => { timer = setInterval(() => { tIdx = (tIdx + 1) % TESTIS.length; renderT(); }, 5000); };
    start();
    if (tStage) {
      tStage.addEventListener('mouseenter', () => clearInterval(timer));
      tStage.addEventListener('mouseleave', start);
    }
  }

  /* 13. آکاردئون سوالات متداول */
  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const open = item.classList.contains('open');
      $$('.faq-item').forEach((i) => {
        i.classList.remove('open');
        const a = $('.faq-a', i);
        if (a) a.style.maxHeight = null;
      });
      if (!open) {
        item.classList.add('open');
        const ans = $('.faq-a', item);
        if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  /* 14. فرم تماس */
  const cForm = $('#contactForm');
  if (cForm) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      toast('پیام شما ثبت شد ✦');
      e.target.reset();
    });
  }

  /* بستن مودال‌ها با کلید Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal.open').forEach((m) => m.classList.remove('open'));
  });
})();

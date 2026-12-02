/**
 * گالری عروس گندم — main.js (نسخه ۲.۰ — انیمیشن‌ها و تعاملات UI/UX)
 */
document.addEventListener('DOMContentLoaded', function () {
  var themeImg = (window.gandomData && window.gandomData.themeImg) ? window.gandomData.themeImg : '';
  var shopUrl  = (window.gandomData && window.gandomData.shopUrl)  ? window.gandomData.shopUrl  : '#shop';

  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
  var faNum = function (s) { return String(s).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };

  /* ================= Toast ================= */
  var toastTimer;
  window.gandomToast = function (msg) {
    var t = document.getElementById('toast');
    var m = document.getElementById('toastMsg');
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2800);
  };

  /* ================= نوار اعلان چرخان ================= */
  var announceEl = document.getElementById('announceText');
  if (announceEl) {
    var announces = [
      '✨ جشنواره فروش عروس گندم — تا <b>۳۰٪ تخفیف ویژه</b> + بسته‌بندی هدیه سلطنتی',
      '🚚 ارسال <b>کاملاً رایگان</b> به سراسر ایران برای سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان',
      '🎥 ارسال <b>فیلم واقعی محصول</b> در واتساپ قبل از تحویل به پست برای اطمینان ۱۰۰٪ شما',
      '🏛️ خرید حضوری در <b>مشهد، چهارراه خسروی، بازار جواد، ورودی اول، اولین مغازه</b>'
    ];
    var aIdx = 0;
    setInterval(function () {
      aIdx = (aIdx + 1) % announces.length;
      announceEl.style.animation = 'none';
      void announceEl.offsetWidth;
      announceEl.style.animation = '';
      announceEl.innerHTML = announces[aIdx];
    }, 4200);
  }

  /* ================= اسکرول، هدر شیشه‌ای و نوار پیشرفت ================= */
  var header = document.getElementById('siteHeader');
  var progressBar = document.getElementById('progressBar');
  var backTop = document.getElementById('backTop');
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 36);
    if (backTop) backTop.classList.toggle('show', y > 550);
    if (progressBar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (h > 0 ? (y / h * 100) : 0) + '%';
    }
  }, { passive: true });
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ================= جستجو و منوی موبایل ================= */
  var searchBar = document.getElementById('searchBar');
  var searchBtn = document.getElementById('searchBtn');
  var searchClose = document.getElementById('searchClose');
  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', function () {
      searchBar.classList.add('open');
      var input = searchBar.querySelector('input[name="s"]');
      if (input) input.focus();
    });
  }
  if (searchClose && searchBar) {
    searchClose.addEventListener('click', function () { searchBar.classList.remove('open'); });
  }

  var mobileMenu = document.getElementById('mobileMenu');
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () { mobileMenu.classList.toggle('open'); });
    mobileMenu.querySelectorAll('.mob-link').forEach(function (a) {
      a.addEventListener('click', function () { mobileMenu.classList.remove('open'); });
    });
  }

  /* ================= انیمیشن اسکرول و شمارنده‌ها ================= */
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealObs.observe(el); });

    var counterObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = +el.dataset.target, dur = 1500, t0 = performance.now();
        var tick = function (now) {
          var p = Math.min((now - t0) / dur, 1);
          el.textContent = fa(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(function (el) { counterObs.observe(el); });

    var stockFill = document.getElementById('stockFill');
    if (stockFill) {
      var stockObs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { stockFill.style.width = '86%'; stockObs.disconnect(); }
        });
      }, { threshold: 0.35 });
      stockObs.observe(stockFill);
    }
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ================= افکت سه‌بعدی هیرو و نقاط خرید از روی تصویر ================= */
  var heroStage = document.getElementById('heroStage');
  var heroTilt = document.getElementById('heroTilt');
  if (heroStage && heroTilt && window.matchMedia('(min-width: 900px)').matches) {
    heroStage.addEventListener('mousemove', function (e) {
      var r = heroStage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      heroTilt.style.transform = 'rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg)';
    });
    heroStage.addEventListener('mouseleave', function () { heroTilt.style.transform = 'none'; });
  }
  document.querySelectorAll('[data-hs]').forEach(function (hs) {
    var pin = hs.querySelector('.hs-pin');
    if (pin) {
      pin.addEventListener('click', function (e) {
        e.stopPropagation();
        var was = hs.classList.contains('active');
        document.querySelectorAll('[data-hs]').forEach(function (h) { h.classList.remove('active'); });
        if (!was) hs.classList.add('active');
      });
    }
    hs.addEventListener('mouseenter', function () {
      document.querySelectorAll('[data-hs]').forEach(function (h) { h.classList.remove('active'); });
      hs.classList.add('active');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('[data-hs]').forEach(function (h) { h.classList.remove('active'); });
  });

  /* ================= داده‌های نمونه (برای ست‌ساز و پیش‌نمایش قبل از ایمپورت ووکامرس) ================= */
  var SAMPLE_CATS = [
    { id: 'all', name: 'همه محصولات' },
    { id: 'crown', name: 'تاج عروس' },
    { id: 'turban', name: 'کلاه و توربان' },
    { id: 'gloves', name: 'دستکش عروس' },
    { id: 'cape', name: 'شنل و تور' },
    { id: 'gift', name: 'گیفت عروس' },
    { id: 'balehboroon', name: 'لوازم بله‌برون' }
  ];
  var SAMPLE_PRODUCTS = [
    { id: 1, name: 'تاج عروس طلایی «خورشید»', cat: 'crown', price: 2450000, old: 2900000, img: 'crown.jpg', badge: 'پرفروش‌ترین', rating: 4.9, sold: 148, mat: 'آلیاژ سبک با آبکاری طلا و کریستال اتریشی', weight: '۷۸ گرم (فوق‌سبک)' },
    { id: 2, name: 'تاج نقره‌ای کریستالی «مهتاب»', cat: 'crown', price: 1750000, old: 2050000, img: 'crown.jpg', badge: null, rating: 4.8, sold: 92, mat: 'آبکاری رادیوم رنگ‌ثابت و نگین برلیانی', weight: '۶۵ گرم' },
    { id: 3, name: 'توربان عروس مرواریددوزی «حریر»', cat: 'turban', price: 1180000, old: 1380000, img: 'turban.jpg', badge: 'جدید', rating: 4.9, sold: 74, mat: 'کرپ حریر درجه یک با مروارید دست‌دوز', weight: '۹۵ گرم' },
    { id: 4, name: 'کلاه فرمالیته دانتل گلدوزی', cat: 'turban', price: 960000, old: null, img: 'turban.jpg', badge: null, rating: 4.7, sold: 51, mat: 'تور فرانسوی و دانتل برجسته', weight: '۶۰ گرم' },
    { id: 5, name: 'دستکش عروس دانتل بلند «یاس»', cat: 'gloves', price: 485000, old: 590000, img: 'gloves.jpg', badge: 'پرفروش', rating: 4.9, sold: 219, mat: 'تور کشی لطیف و گل‌دوزی ظریف بدون حساسیت', weight: '۳۵ گرم' },
    { id: 6, name: 'دستکش عروس ساتن مرواریدی', cat: 'gloves', price: 620000, old: null, img: 'gloves.jpg', badge: null, rating: 4.7, sold: 63, mat: 'ساتن ابریشمی مات با مروارید پرورشی', weight: '۴۲ گرم' },
    { id: 7, name: 'شنل عروس مرواریددوزی سلطنتی', cat: 'cape', price: 1960000, old: 2300000, img: 'cape-single.jpg', badge: 'پیشنهاد ویژه', rating: 5.0, sold: 84, mat: 'تور ابریشمی دوطبقه با حاشیه مرواریددوزی', weight: '۲۴۰ گرم' },
    { id: 8, name: 'تور سر عروس دوطبقه حاشیه‌دوزی', cat: 'cape', price: 760000, old: 890000, img: 'veil.jpg', badge: null, rating: 4.8, sold: 109, mat: 'تور لطیف شانه فلزی محکم روی شینیون', weight: '۱۱۰ گرم' },
    { id: 9, name: 'پک گیفت عقد و عروسی «گندم»', cat: 'gift', price: 890000, old: 1050000, img: 'gift.jpg', badge: 'اقتصادی', rating: 4.9, sold: 134, mat: 'پک ۲۰ عددی دیزاین‌شده با خوشه گندم طلایی', weight: 'بسته کامل' },
    { id: 10, name: 'ست کامل بله‌برون طلایی «ترنج»', cat: 'balehboroon', price: 2300000, old: 2680000, img: 'balehboroon.jpg', badge: 'پرفروش', rating: 5.0, sold: 97, mat: 'سینی آینه، قرآن، جا حلقه‌ای، قندساب و شمع', weight: 'ست کامل ۶ تکه' }
  ];
  var catTitle = function (id) {
    var f = SAMPLE_CATS.find(function (c) { return c.id === id; });
    return f ? f.name : '';
  };

  /* ================= ست‌ساز هوشمند عروس ================= */
  var bundleCtrl = document.getElementById('bundleControls');
  if (bundleCtrl) {
    var BUNDLE_STEPS = [
      { key: 'head', label: 'گام ۱: انتخاب تاج یا توربان عروس', ids: [1, 2, 3] },
      { key: 'wear', label: 'گام ۲: انتخاب شنل، تور یا دستکش', ids: [7, 8, 5] },
      { key: 'ceremony', label: 'گام ۳: انتخاب ست بله‌برون یا گیفت', ids: [10, 9, 6] }
    ];
    var bundleSel = { head: 1, wear: 7, ceremony: 10 };

    var renderBundle = function () {
      bundleCtrl.innerHTML = BUNDLE_STEPS.map(function (st, idx) {
        return '<div class="bundle-step">' +
          '<div class="bundle-step-lbl"><i>' + fa(idx + 1) + '</i> ' + st.label + '</div>' +
          '<div class="bundle-opts">' +
          st.ids.map(function (pid) {
            var p = SAMPLE_PRODUCTS.find(function (x) { return x.id === pid; });
            var sel = bundleSel[st.key] === pid ? 'selected' : '';
            return '<button type="button" class="b-opt ' + sel + '" data-bkey="' + st.key + '" data-bpid="' + pid + '">' +
              '<img src="' + themeImg + p.img + '" alt="' + p.name + '">' +
              '<div><b>' + p.name + '</b><span>' + fa(p.price) + ' ت</span></div>' +
              '</button>';
          }).join('') +
          '</div></div>';
      }).join('');

      bundleCtrl.querySelectorAll('.b-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          bundleSel[btn.dataset.bkey] = Number(btn.dataset.bpid);
          renderBundle();
        });
      });

      var chosen = [bundleSel.head, bundleSel.wear, bundleSel.ceremony].map(function (id) {
        return SAMPLE_PRODUCTS.find(function (x) { return x.id === id; });
      });
      document.getElementById('bundleCollage').innerHTML = chosen.map(function (p) {
        return '<div class="bp-slot"><img src="' + themeImg + p.img + '" alt="' + p.name + '"></div>';
      }).join('');

      var sum = chosen.reduce(function (s, p) { return s + p.price; }, 0);
      var save = Math.round(sum * 0.15);
      var finalPrice = sum - save;
      document.getElementById('bundlePrices').innerHTML =
        '<div class="bp-row"><span>جمع تک‌فروشی ۳ محصول:</span><span style="text-decoration:line-through">' + fa(sum) + ' تومان</span></div>' +
        '<div class="bp-row save"><span>سود شما از خرید ست (۱۵٪):</span><span>' + fa(save) + ' تومان تخفیف!</span></div>' +
        '<div class="bp-row final"><span>مبلغ نهایی ست کامل:</span><span>' + fa(finalPrice) + ' تومان</span></div>';

      var orderBtn = document.getElementById('wpBundleOrderBtn');
      if (orderBtn) {
        orderBtn.onclick = function () {
          var topic = document.getElementById('contactTopic');
          var msg = document.getElementById('contactMsg');
          if (topic) topic.selectedIndex = 1;
          if (msg) {
            msg.value = 'سلام، متقاضی سفارش ست کامل ۳ تکه با ۱۵٪ تخفیف هستم:\n' +
              '۱. ' + chosen[0].name + '\n' +
              '۲. ' + chosen[1].name + '\n' +
              '۳. ' + chosen[2].name + '\n' +
              'مبلغ نهایی با تخفیف: ' + fa(finalPrice) + ' تومان';
          }
          window.gandomToast('ست انتخابی شما در فرم سفارش پایین صفحه درج شد ✨');
        };
      }
    };
    renderBundle();
  }

  /* ================= فیلتر ایجکسی/آنی محصولات واقعی ووکامرس در صفحه اصلی ================= */
  var wcTabs = document.getElementById('wcFilterTabs');
  var wcGrid = document.getElementById('wcProductGrid');
  if (wcTabs && wcGrid) {
    wcTabs.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slug = btn.dataset.wcCat;
        wcTabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b === btn); });
        wcGrid.querySelectorAll('.product').forEach(function (card) {
          var cats = (card.dataset.cats || '').split(' ');
          card.style.display = (slug === 'all' || cats.indexOf(slug) !== -1) ? '' : 'none';
        });
      });
    });
  }

  /* ================= رندر ویترین پیش‌فرض در صورت خالی بودن ووکامرس ================= */
  var demoGrid = document.getElementById('demoProductGrid');
  var demoTabs = document.getElementById('demoFilterTabs');
  var demoSort = document.getElementById('demoSortSelect');
  var qvModal = document.getElementById('qvModal');

  if (demoGrid && demoTabs) {
    var dCat = 'all', dSort = 'popular';
    SAMPLE_CATS.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = c.name;
      b.dataset.cat = c.id;
      if (c.id === 'all') b.classList.add('active');
      b.addEventListener('click', function () {
        dCat = c.id;
        demoTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x.dataset.cat === dCat); });
        renderDemoProducts();
      });
      demoTabs.appendChild(b);
    });

    document.querySelectorAll('[data-filter-jump]').forEach(function (a) {
      a.addEventListener('click', function () {
        dCat = a.dataset.filterJump;
        demoTabs.querySelectorAll('button').forEach(function (x) { x.classList.toggle('active', x.dataset.cat === dCat); });
        renderDemoProducts();
      });
    });

    if (demoSort) {
      demoSort.addEventListener('change', function (e) {
        dSort = e.target.value;
        renderDemoProducts();
      });
    }

    window.openDemoQuickView = function (id) {
      if (!qvModal) return;
      var p = SAMPLE_PRODUCTS.find(function (x) { return x.id === id; });
      if (!p) return;
      document.getElementById('qvBody').innerHTML =
        '<div class="qv-img"><img src="' + themeImg + p.img + '" alt="' + p.name + '"></div>' +
        '<div>' +
        '<span class="p-cat" style="font-size:.8rem">' + catTitle(p.cat) + ' · امتیاز ' + fa(p.rating) + ' از ۵</span>' +
        '<h3 style="font-size:1.35rem;font-weight:900;margin:.3rem 0 .6rem">' + p.name + '</h3>' +
        '<div class="p-price" style="padding:0;margin-bottom:.8rem">' +
        '<span class="now" style="font-size:1.35rem">' + fa(p.price) + '</span>' +
        (p.old ? '<span class="old">' + fa(p.old) + '</span>' : '') +
        '<span class="cur">تومان</span></div>' +
        '<ul class="qv-specs">' +
        '<li>✦ <b>متریال و کیفیت:</b> ' + p.mat + '</li>' +
        '<li>✦ <b>وزن و راحتی:</b> ' + p.weight + '</li>' +
        '<li>✦ <b>بسته‌بندی:</b> جعبه ضدضربه هدیه گالری گندم</li>' +
        '<li>✦ <b>ارسال:</b> مشهد تحویل روز | شهرستان ۲ تا ۴ روز کاری</li>' +
        '</ul>' +
        '<a href="' + shopUrl + '" class="btn btn-gold" style="width:100%">مشاهده و سفارش از فروشگاه</a>' +
        '</div>';
      qvModal.classList.add('show');
    };
    if (qvModal) {
      qvModal.querySelectorAll('[data-close-qv]').forEach(function (el) {
        el.addEventListener('click', function () { qvModal.classList.remove('show'); });
      });
    }

    function renderDemoProducts() {
      var list = SAMPLE_PRODUCTS.filter(function (p) { return dCat === 'all' || p.cat === dCat; });
      list = list.slice().sort(function (a, b) {
        if (dSort === 'cheap') return a.price - b.price;
        if (dSort === 'expensive') return b.price - a.price;
        if (dSort === 'discount') {
          var da = a.old ? (1 - a.price / a.old) : 0;
          var db = b.old ? (1 - b.price / b.old) : 0;
          return db - da;
        }
        return b.sold - a.sold;
      });
      demoGrid.innerHTML = list.map(function (p, i) {
        var offPct = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
        return '<article class="product" style="--cd:' + (i * 0.045) + 's">' +
          '<div class="p-img" style="cursor:pointer" onclick="openDemoQuickView(' + p.id + ')">' +
          '<img src="' + themeImg + p.img + '" alt="' + p.name + '" loading="lazy">' +
          (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') +
          (offPct ? '<span class="badge off">٪' + fa(offPct) + ' تخفیف</span>' : '') +
          '<div class="p-tools" onclick="event.stopPropagation()">' +
          '<button type="button" class="tool-btn" onclick="openDemoQuickView(' + p.id + ')" title="مشاهده سریع">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>' +
          '<div class="p-body">' +
          '<div class="p-meta"><span class="p-cat">' + catTitle(p.cat) + '</span>' +
          '<span class="p-rate"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>' + fa(p.rating) + ' (' + fa(p.sold) + ')</span></div>' +
          '<h4 style="cursor:pointer" onclick="openDemoQuickView(' + p.id + ')">' + p.name + '</h4>' +
          '<div class="p-price"><span class="now">' + fa(p.price) + '</span>' +
          (p.old ? '<span class="old">' + fa(p.old) + '</span>' : '') +
          '<span class="cur">تومان</span></div>' +
          '<button type="button" class="add-btn" onclick="openDemoQuickView(' + p.id + ')">مشاهده و سفارش</button>' +
          '</div></article>';
      }).join('');
    }
    renderDemoProducts();
  }

  /* ================= شمارش معکوس پیشنهاد ویژه ================= */
  var cdD = document.getElementById('cdD');
  if (cdD) {
    var offerEnd = Date.now() + (2 * 86400 + 14 * 3600 + 32 * 60 + 45) * 1000;
    var tickCd = function () {
      var diff = Math.max(0, offerEnd - Date.now());
      var d = Math.floor(diff / 86400000); diff %= 86400000;
      var h = Math.floor(diff / 3600000); diff %= 3600000;
      var m = Math.floor(diff / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      cdD.textContent = faNum(String(d).padStart(2, '0'));
      document.getElementById('cdH').textContent = faNum(String(h).padStart(2, '0'));
      document.getElementById('cdM').textContent = faNum(String(m).padStart(2, '0'));
      document.getElementById('cdS').textContent = faNum(String(s).padStart(2, '0'));
    };
    tickCd();
    setInterval(tickCd, 1000);
  }

  /* ================= اسلایدر نظرات مشتریان ================= */
  var testiBox = document.getElementById('testiBox');
  var dotsWrap = document.getElementById('sliderDots');
  if (testiBox && dotsWrap) {
    var TESTIS = [
      { who: 'سارا محمدی', city: 'عروس از مشهد', item: 'تاج طلایی «خورشید»', txt: 'تاجی که خریدم از نزدیک صد برابر عکسش درخشان‌تر بود! تا آخر شب عروسی اصلاً سرم رو اذیت نکرد و توی فیلم و عکس‌ها فوق‌العاده افتاده.' },
      { who: 'مریم احمدی', city: 'عروس از تهران', item: 'ست کامل بله‌برون «ترنج»', txt: 'قبل از ارسال برام فیلم کامل ست رو فرستادن و با بسته‌بندی خیلی محکم دو روزه رسید تهران. همه مهمون‌های بله‌برون می‌پرسیدن از کجا گرفتم!' },
      { who: 'زهرا کریمی', city: 'عروس از اصفهان', item: 'توربان مرواریددوزی «حریر»', txt: 'برای مراسم عقدم توربان مرواریدی و دستکش ست سفارش دادم. دوخت و کیفیت پارچه‌ش واقعاً مزونی و درجه یکه. ممنون از مشاوره صبورانه‌تون.' },
      { who: 'نگار رضایی', city: 'عروس از شیراز', item: 'شنل مرواریددوزی سلطنتی', txt: 'شنل مرواریددوزی رو با تخفیف ست کامل خریدم. ورودم به تالار با این شنل مثل رویا شد و قیمتش نصف مزون‌های شهر خودمون بود.' }
    ];
    var tIdx = 0, tTimer;
    TESTIS.forEach(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'نظر ' + (i + 1));
      b.onclick = function () { renderTesti(i); resetTestiTimer(); };
      dotsWrap.appendChild(b);
    });
    function renderTesti(i) {
      tIdx = (i + TESTIS.length) % TESTIS.length;
      var t = TESTIS[tIdx];
      testiBox.innerHTML =
        '<div class="testi-card">' +
        '<div class="testi-quote">❝</div>' +
        '<div class="testi-stars">★★★★★</div>' +
        '<p>«' + t.txt + '»</p>' +
        '<span class="testi-item-tag">محصول خریداری‌شده: ' + t.item + '</span>' +
        '<div class="testi-who"><span class="testi-avatar">' + t.who[0] + '</span>' +
        '<div><b>' + t.who + '</b><span>' + t.city + ' · خریدار تاییدشده ✓</span></div></div></div>';
      dotsWrap.querySelectorAll('button').forEach(function (d, j) { d.classList.toggle('active', j === tIdx); });
    }
    function resetTestiTimer() { clearInterval(tTimer); tTimer = setInterval(function () { renderTesti(tIdx + 1); }, 5200); }
    document.getElementById('tPrev').onclick = function () { renderTesti(tIdx - 1); resetTestiTimer(); };
    document.getElementById('tNext').onclick = function () { renderTesti(tIdx + 1); resetTestiTimer(); };
    var tStage = document.getElementById('testiStage');
    if (tStage) {
      tStage.addEventListener('mouseenter', function () { clearInterval(tTimer); });
      tStage.addEventListener('mouseleave', resetTestiTimer);
    }
    renderTesti(0);
    resetTestiTimer();
  }

  /* ================= لایت‌باکس گالری ================= */
  var lbModal = document.getElementById('lbModal');
  var lbImg = document.getElementById('lbImg');
  if (lbModal && lbImg) {
    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      el.addEventListener('click', function () {
        lbImg.src = el.dataset.lightbox;
        lbModal.classList.add('show');
      });
    });
    lbModal.querySelectorAll('[data-close-lb]').forEach(function (el) {
      el.addEventListener('click', function () { lbModal.classList.remove('show'); });
    });
  }

  /* ================= آکاردئون سوالات متداول ================= */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = '0';
      });
      if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ================= اعلان خریدهای اخیر ================= */
  var proofEl = document.getElementById('socialProof');
  var spClose = document.getElementById('spClose');
  if (proofEl && themeImg) {
    var PROOFS = [
      { name: 'سارا از مشهد', item: 'تاج طلایی «خورشید»', img: 'crown.jpg', time: '۴ دقیقه پیش' },
      { name: 'مریم از تهران', item: 'ست بله‌برون طلایی «ترنج»', img: 'balehboroon.jpg', time: '۱۱ دقیقه پیش' },
      { name: 'زهرا از اصفهان', item: 'توربان مرواریددوزی «حریر»', img: 'turban.jpg', time: '۱۹ دقیقه پیش' },
      { name: 'نگار از شیراز', item: 'شنل مرواریددوزی سلطنتی', img: 'cape-single.jpg', time: '۲۸ دقیقه پیش' }
    ];
    var pIdx = 0, pDismissed = false;
    if (spClose) spClose.onclick = function () { pDismissed = true; proofEl.classList.remove('show'); };
    var showProof = function () {
      if (pDismissed) return;
      var p = PROOFS[pIdx % PROOFS.length]; pIdx++;
      document.getElementById('spImg').src = themeImg + p.img;
      document.getElementById('spText').textContent = p.name + '، «' + p.item + '» را سفارش داد';
      document.getElementById('spTime').textContent = p.time + ' · سفارش تاییدشده ✓';
      proofEl.classList.add('show');
      setTimeout(function () { proofEl.classList.remove('show'); }, 4800);
    };
    setTimeout(showProof, 6500);
    setInterval(showProof, 17000);
  }

  /* ================= فرم‌ها و کد هدیه ================= */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      window.gandomToast('درخواست مشاوره شما ثبت شد؛ به‌زودی با شما تماس می‌گیریم 🌾');
      contactForm.reset();
    });
  }
  var newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var cr = document.getElementById('couponReveal');
      if (cr) cr.classList.add('show');
      window.gandomToast('کد هدیه ۱۰٪ GANDOM10 برای شما فعال شد 💌');
    });
  }
  var copyBtn = document.getElementById('copyCouponBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText('GANDOM10').catch(function () {});
      window.gandomToast('کد تخفیف GANDOM10 کپی شد ✨');
    });
  }
});

document.documentElement.classList.add("js-ready");

const translations = {
  en: {
    lang_btn: "ع",
    nav_services: "Services",
    nav_parts: "Spare Parts",
    nav_accessories: "Accessories",
    nav_gallery: "Gallery & Reviews",
    nav_booking: "Book Appointment",
    hero_badge: "BMW • MINI • ROLLS-ROYCE",
    hero_title: 'PRECISION. <span class="text-gradient-metallic">PERFORMANCE.</span> <span class="text-neon-accent">CARE.</span>',
    hero_desc: "Specialized engineering, dealer-level diagnostics, OEM spare parts, and M-Performance accessories tailored exclusively for Bavarian and British luxury machines.",
    hero_cta_primary: "Book Appointment",
    hero_cta_secondary: "Parts & Accessories Store",
    metric_1: "Factory Diagnostics",
    metric_2: "Genuine Spare Parts",
    metric_3: "Performance Styling",
    services_tag: "CORE CAPABILITIES",
    services_title: 'ENGINEERED FOR <span class="text-gradient-metallic">EXCELLENCE</span>',
    srv_1_title: "Diagnostics & Coding",
    srv_1_desc: "Dealer-level fault tracing, module programming, ECU flashing, and custom feature activation using factory protocols.",
    srv_2_title: "Engine Building",
    srv_2_desc: "Complete bottom-end rebuilds, timing chain overhauls, forged internals, and precision blueprinting for N-series, B-series, and S-series powerplants.",
    srv_3_title: "Performance Tuning",
    srv_3_desc: "Stage 1, 2 & 3 calibrations, transmission TCU tuning, exhaust fabrication, and suspension geometry setup for street and track.",
    srv_4_title: "Repairs & Maintenance",
    srv_4_desc: "Scheduled preventative servicing, brake systems, cooling upgrades, and suspension restoration adhering strictly to torque specifications.",
    store_tag: "DOKSH ONLINE STORE",
    store_title: 'PARTS & <span class="text-neon-accent">ACCESSORIES</span>',
    filter_all: "All Items",
    filter_parts: "Spare Parts",
    filter_accessories: "Accessories",
    cat_parts: "Spare Part",
    cat_accessories: "Accessory",
    add_to_cart: "Add to Cart",
    cart_title: "ORDER CART",
    cart_empty: "Your cart is currently empty.",
    cart_total: "TOTAL",
    cart_checkout: "Checkout via WhatsApp",
    ph_cart_name: "Your Full Name",
    ph_cart_car: "Vehicle Chassis / Model",
    showcase_tag: "TRACK RECORD",
    showcase_title: 'WORKSHOP <span class="text-gradient-metallic">GALLERY & REVIEWS</span>',
    slot_1_tag: "SLOT 01",
    slot_1_title: "PROJECT MEDIA",
    slot_1_desc: "Reserved for workshop builds, dyno runs, and engine bay photography.",
    slot_2_tag: "SLOT 02",
    slot_2_title: "CLIENT FEEDBACK",
    slot_2_desc: "Reserved for verified owner reviews and performance delivery highlights.",
    slot_3_tag: "SLOT 03",
    slot_3_title: "DIAGNOSTIC LOGS",
    slot_3_desc: "Reserved for before-and-after calibration results and custom coding setups.",
    booking_tag: "APPOINTMENT SCHEDULER",
    booking_title: 'BOOK YOUR <span class="text-neon-accent">BAY</span>',
    booking_desc: "Select your preferred date and time slot. Instant WhatsApp confirmation tickets are generated automatically upon submission.",
    hotline_label: "DIRECT WORKSHOP HOTLINE",
    lbl_name: "Full Name",
    lbl_phone: "Client WhatsApp Number",
    lbl_car: "Vehicle Chassis / Model",
    lbl_service: "Required Service",
    opt_srv_1: "Diagnostics & Coding",
    opt_srv_2: "Engine Building",
    opt_srv_3: "Performance Tuning",
    opt_srv_4: "Repairs & Maintenance",
    lbl_date: "Preferred Date",
    lbl_time: "Preferred Time Slot",
    lbl_notes: "Technical Notes",
    btn_submit: "Confirm Appointment & Send WhatsApp",
    ticket_status: "WHATSAPP DISPATCH READY",
    btn_wa_workshop: "Send Booking to Workshop WhatsApp",
    btn_wa_client: "Send Automated Confirmation to Client WhatsApp",
    footer_tagline: "PRECISION. PERFORMANCE. CARE.",
    footer_copy: '&copy; <span id="year">2026</span> Doksh Auto Service. All Rights Reserved.',
    feedback_sending: "Appointment generated. Launching WhatsApp dispatch..."
  },
  ar: {
    lang_btn: "EN",
    nav_services: "الخدمات",
    nav_parts: "قطع الغيار",
    nav_accessories: "الإكسسوارات",
    nav_gallery: "معرض الشغل والتقييمات",
    nav_booking: "حجز موعد",
    hero_badge: "BMW • MINI • ROLLS-ROYCE",
    hero_title: 'دقة هندسية. <span class="text-gradient-metallic">أداء رياضي.</span> <span class="text-neon-accent">عناية فائقة.</span>',
    hero_desc: "هندسة متخصصة، كشف أعطال بأجهزة الوكالة، قطع غيار أصلية، وتعديلات M-Performance مصممة خصيصاً لسيارات BMW و MINI و Rolls-Royce.",
    hero_cta_primary: "احجز موعدك الآن",
    hero_cta_secondary: "متجر قطع الغيار والإكسسوارات",
    metric_1: "كشف وبرمجة ISTA+",
    metric_2: "قطع غيار أصلية OEM",
    metric_3: "تعديلات M-SPEC",
    services_tag: "خدماتنا الأساسية",
    services_title: 'تجهيز احترافي <span class="text-gradient-metallic">بأعلى معايير الأداء</span>',
    srv_1_title: "كشف الأعطال والبرمجة",
    srv_1_desc: "تتبع الأعطال بأجهزة الوكالة، برمجة الكنترولات والـ ECU، وتفعيل الخصائص المخفية وفق بروتوكولات المصنع.",
    srv_2_title: "تعديل وتجديد المحركات",
    srv_2_desc: "عمرة محركات كاملة، تغيير أطقم الكاتينة، تجهيز القطع الداخلية المقواة، وضبط المحركات من فئات N و B و S.",
    srv_3_title: "تعديل الأداء والـ Tuning",
    srv_3_desc: "برمجة Stage 1 و 2 و 3، برمجة الفتيس TCU، تفصيل أنظمة العادم، وضبط زوايا التعليق للشارع والحلبات.",
    srv_4_title: "الصيانة الدورية والإصلاح",
    srv_4_desc: "صيانات دورية شاملة، أنظمة الفرامل، تطوير دورة التبريد، وتجديد العفشة بالالتزام التام بمواصفات العزم المعتمدة.",
    store_tag: "متجر دوكش أونلاين",
    store_title: 'قطع الغيار <span class="text-neon-accent">والإكسسوارات</span>',
    filter_all: "الكل",
    filter_parts: "قطع الغيار",
    filter_accessories: "الإكسسوارات",
    cat_parts: "قطعة غيار",
    cat_accessories: "إكسسوار",
    add_to_cart: "أضف للسلة",
    cart_title: "سلة المشتريات",
    cart_empty: "سلة المشتريات فارغة حالياً.",
    cart_total: "الإجمالي",
    cart_checkout: "إتمام الطلب عبر واتساب",
    ph_cart_name: "الاسم بالكامل",
    ph_cart_car: "موديل السيارة / الشاسيه",
    showcase_tag: "سجل الإنجازات",
    showcase_title: 'معرض <span class="text-gradient-metallic">الشغل وآراء العملاء</span>',
    slot_1_tag: "مساحة 01",
    slot_1_title: "صور وفيديوهات الشغل",
    slot_1_desc: "مساحة مخصصة لعرض مشاريع التعديل، قياسات الداينو، وتجهيز المحركات داخل المركز.",
    slot_2_tag: "مساحة 02",
    slot_2_title: "تقييمات العملاء",
    slot_2_desc: "مساحة مخصصة لعرض آراء ملاك السيارات وتجاربهم بعد الاستلام.",
    slot_3_tag: "مساحة 03",
    slot_3_title: "نتائج الفحص والبرمجة",
    slot_3_desc: "مساحة مخصصة لعرض تقارير الكشف قبل وبعد الصيانة وتعديلات السوفتوير.",
    booking_tag: "نظام حجز المواعيد",
    booking_title: 'احجز <span class="text-neon-accent">موعدك</span>',
    booking_desc: "اختر اليوم والتوقيت المناسب لك، وسيقوم النظام بتجهيز تذكرة تأكيد فورية لإرسالها عبر واتساب تلقائياً.",
    hotline_label: "الخط الساخن للمركز",
    lbl_name: "الاسم بالكامل",
    lbl_phone: "رقم واتساب العميل",
    lbl_car: "موديل السيارة / الشاسيه",
    lbl_service: "الخدمة المطلوبة",
    opt_srv_1: "كشف الأعطال والبرمجة",
    opt_srv_2: "تعديل وتجديد المحركات",
    opt_srv_3: "تعديل الأداء والـ Tuning",
    opt_srv_4: "الصيانة الدورية والإصلاح",
    lbl_date: "التاريخ المفضل",
    lbl_time: "التوقيت المفضل",
    lbl_notes: "ملاحظات فنية",
    btn_submit: "تأكيد الحجز والإرسال عبر واتساب",
    ticket_status: "تذكرة الواتساب جاهزة",
    btn_wa_workshop: "إرسال تفاصيل الحجز إلى واتساب الورشة",
    btn_wa_client: "إرسال رسالة تأكيد تلقائية لواتساب العميل",
    footer_tagline: "دقة هندسية. أداء رياضي. عناية فائقة.",
    footer_copy: '&copy; <span id="year">2026</span> Doksh Auto Service. جميع الحقوق محفوظة.',
    feedback_sending: "تم تجهيز تذكرة الحجز. جاري فتح واتساب..."
  }
};

// Store Catalog Data (Ready for real product images & prices)
const storeCatalog = [
  {
    id: "DK-P01",
    category: "parts",
    sku: "OEM // B48-B58",
    price: 4800,
    title_en: "OEM Ignition Coil & Spark Plug Kit",
    title_ar: "طقم مباين وبوجيهات أصلية",
    desc_en: "Factory-spec high-output ignition set engineered for B48 and B58 turbocharged engines.",
    desc_ar: "طقم إشعال أصلي عالي الكفاءة مخصص لمحركات التيربو فئات B48 و B58."
  },
  {
    id: "DK-A01",
    category: "accessories",
    sku: "M-PERF // G20-F30",
    price: 8500,
    title_en: "Dry Carbon Fiber Front Lip Spoiler",
    title_ar: "سبويلر أمامي كاربون فايبر جاف",
    desc_en: "Autoclave-cured gloss carbon front splitter with OEM mounting points and UV protection.",
    desc_ar: "سبويلر أمامي من الكاربون فايبر الأصلي بتصميم M-Performance وطلاء مقاوم للأشعة."
  },
  {
    id: "DK-P02",
    category: "parts",
    sku: "OEM // M-SPORT",
    price: 9200,
    title_en: "M-Sport Ceramic Brake Pads Set",
    title_ar: "طقم تيل فرامل سيراميك M-Sport",
    desc_en: "Low-dust, high-friction front and rear brake pads designed for aggressive street driving.",
    desc_ar: "تيل فرامل أمامي وخلفي عالي التحمل لأداء كبح فوري بدون أتربة."
  },
  {
    id: "DK-A02",
    category: "accessories",
    sku: "M-SPEC // STEERING",
    price: 14500,
    title_en: "Alcantara M-Performance Steering Wheel",
    title_ar: "طارة قيادة ألكانتارا M-Performance",
    desc_en: "Flat-bottom racing profile wrapped in genuine Alcantara with tri-color M stitching.",
    desc_ar: "طارة رياضية مكسوة بالكانتارا الأصلي مع تطريز ألوان M الثلاثية."
  },
  {
    id: "DK-P03",
    category: "parts",
    sku: "OEM // ZF-8HP",
    price: 6400,
    title_en: "ZF 8-Speed Transmission Service Kit",
    title_ar: "طقم صيانة فتيس ZF 8 سرعات",
    desc_en: "Includes original ZF oil pan with integrated filter, drain plug, and 7 liters of LifeguardFluid 8.",
    desc_ar: "يشمل كارتيرة الزيت الأصلية بالفلتر المدمج وطبة التفريغ وزيت ZF الأصلي."
  },
  {
    id: "DK-A03",
    category: "accessories",
    sku: "M-PERF // EXHAUST",
    price: 5200,
    title_en: "Quad Carbon & Titanium Exhaust Tips",
    title_ar: "مخارج عادم رباعية كاربون وتيتانيوم",
    desc_en: "Clamp-on M-style dual-wall exhaust tips with laser-etched emblem and heat-resistant finish.",
    desc_ar: "مخارج شكمان مزدوجة من التيتانيوم والكاربون فايبر مقاومة للحرارة العالية."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("doksh_lang") || "en";
  let activeFilter = "all";
  let cart = [];

  const langToggleBtn = document.getElementById("langToggle");
  const productsGrid = document.getElementById("productsGrid");

  // Render Store Cards
  function renderProducts() {
    if (!productsGrid) return;
    const filtered = activeFilter === "all"
      ? storeCatalog
      : storeCatalog.filter((item) => item.category === activeFilter);

    productsGrid.innerHTML = filtered.map((item) => {
      const title = currentLang === "ar" ? item.title_ar : item.title_en;
      const desc = currentLang === "ar" ? item.desc_ar : item.desc_en;
      const catLabel = item.category === "parts"
        ? translations[currentLang].cat_parts
        : translations[currentLang].cat_accessories;
      const btnText = translations[currentLang].add_to_cart;

      return `
        <article class="product-card">
          <div class="product-media">
            <span class="product-cat-badge ${item.category}">${catLabel}</span>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span class="product-sku">${item.sku}</span>
          </div>
          <div class="product-body">
            <div>
              <h3 class="product-title">${title}</h3>
              <p class="product-desc">${desc}</p>
            </div>
            <div class="product-footer">
              <span class="product-price">${item.price.toLocaleString()} EGP</span>
              <button type="button" class="btn-add-cart" data-add-id="${item.id}">${btnText}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Cart Drawer Logic
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartTrigger = document.getElementById("cartTrigger");
  const cartClose = document.getElementById("cartClose");
  const cartItemsEl = document.getElementById("cartItems");
  const cartFooterEl = document.getElementById("cartFooter");
  const cartBadgeEl = document.getElementById("cartBadge");
  const cartTotalValEl = document.getElementById("cartTotalVal");

  function openCart() {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
  }

  if (cartTrigger) cartTrigger.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

  function updateCartUI() {
    const totalCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
    const totalPrice = cart.reduce((sum, entry) => sum + entry.qty * entry.product.price, 0);

    if (cartBadgeEl) cartBadgeEl.textContent = totalCount;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">${translations[currentLang].cart_empty}</p>`;
      cartFooterEl.hidden = true;
      return;
    }

    cartFooterEl.hidden = false;
    cartTotalValEl.textContent = `${totalPrice.toLocaleString()} EGP`;

    cartItemsEl.innerHTML = cart.map((entry) => {
      const title = currentLang === "ar" ? entry.product.title_ar : entry.product.title_en;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${title}</h4>
            <span>${(entry.product.price * entry.qty).toLocaleString()} EGP</span>
          </div>
          <div class="cart-qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${entry.product.id}" data-delta="-1">-</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${entry.product.id}" data-delta="1">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // Add to Cart Event Delegation
  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-id]");
      if (!btn) return;
      const prodId = btn.getAttribute("data-add-id");
      const product = storeCatalog.find((p) => p.id === prodId);
      if (!product) return;

      const existing = cart.find((c) => c.product.id === prodId);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ product, qty: 1 });
      }
      updateCartUI();
      openCart();
    });
  }

  // Quantity Change in Cart
  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-id]");
      if (!btn) return;
      const prodId = btn.getAttribute("data-qty-id");
      const delta = parseInt(btn.getAttribute("data-delta"), 10);
      const idx = cart.findIndex((c) => c.product.id === prodId);
      if (idx === -1) return;

      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      updateCartUI();
    });
  }

  // Checkout Cart via WhatsApp
  const checkoutWhatsAppBtn = document.getElementById("checkoutWhatsAppBtn");
  if (checkoutWhatsAppBtn) {
    checkoutWhatsAppBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      const clientName = document.getElementById("cartClientName").value.trim() || "N/A";
      const clientCar = document.getElementById("cartClientCar").value.trim() || "N/A";
      const totalPrice = cart.reduce((sum, entry) => sum + entry.qty * entry.product.price, 0);

      const lines = cart.map((entry) => {
        const title = currentLang === "ar" ? entry.product.title_ar : entry.product.title_en;
        return `- ${title} (${entry.product.sku}) x${entry.qty} = ${(entry.product.price * entry.qty).toLocaleString()} EGP`;
      }).join("\n");

      const msg = currentLang === "ar"
        ? `DOKSH AUTO STORE - طلب شراء جديد\nالعميل: ${clientName}\nالسيارة: ${clientCar}\n\nالمنتجات:\n${lines}\n\nالإجمالي: ${totalPrice.toLocaleString()} EGP`
        : `DOKSH AUTO STORE - NEW ORDER\nClient: ${clientName}\nVehicle: ${clientCar}\n\nItems:\n${lines}\n\nTotal: ${totalPrice.toLocaleString()} EGP`;

      window.open(`https://wa.me/201128289796?text=${encodeURIComponent(msg)}`, "_blank");
    });
  }

  // Store Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      renderProducts();
    });
  });

  // Navbar Filter Shortcuts (Spare Parts / Accessories)
  document.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetFilter = link.getAttribute("data-filter-link");
      activeFilter = targetFilter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-filter") === targetFilter);
      });
      renderProducts();
    });
  });

  // Apply Language (EN / ع)
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("doksh_lang", lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    if (langToggleBtn) {
      langToggleBtn.textContent = translations[lang].lang_btn;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (translations[lang][key]) {
        el.setAttribute("placeholder", translations[lang][key]);
      }
    });

    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    renderProducts();
    updateCartUI();
  }

  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  // Restrict Date Picker to Today or Future
  const bookingDateInput = document.getElementById("bookingDate");
  if (bookingDateInput) {
    const today = new Date().toISOString().split("T")[0];
    bookingDateInput.setAttribute("min", today);
    bookingDateInput.value = today;
  }

  // Sticky Navbar Effect
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle (3 Stripes)
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Normalize Egyptian Phone Numbers for WhatsApp API
  function formatWhatsAppNumber(rawPhone) {
    let digits = rawPhone.replace(/\D/g, "");
    if (digits.startsWith("01") && digits.length === 11) {
      return "2" + digits;
    }
    if (digits.startsWith("00")) {
      return digits.slice(2);
    }
    return digits;
  }

  // Booking Form & Automated WhatsApp Dispatch Handler
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  const dispatchTicket = document.getElementById("dispatchTicket");
  const ticketIdEl = document.getElementById("ticketId");
  const ticketSummaryEl = document.getElementById("ticketSummary");
  const sendToWorkshopBtn = document.getElementById("sendToWorkshopBtn");
  const sendToClientBtn = document.getElementById("sendToClientBtn");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("ownerName").value.trim();
      const rawPhone = document.getElementById("ownerPhone").value.trim();
      const model = document.getElementById("carModel").value.trim();
      const serviceSelectEl = document.getElementById("serviceType");
      const serviceText = serviceSelectEl.options[serviceSelectEl.selectedIndex].text;
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const notes = document.getElementById("notes").value.trim();

      const refCode = "DK-" + Math.floor(1000 + Math.random() * 9000);
      const workshopPhone = "201128289796";
      const clientWhatsApp = formatWhatsAppNumber(rawPhone);

      let workshopMsg = "";
      let clientConfirmationMsg = "";

      if (currentLang === "ar") {
        workshopMsg = encodeURIComponent(
          `DOKSH AUTO SERVICE - حجز موعد جديد [${refCode}]\n` +
          `العميل: ${name}\n` +
          `الهاتف: ${rawPhone}\n` +
          `السيارة: ${model}\n` +
          `الخدمة: ${serviceText}\n` +
          `الموعد: ${date} الساعة ${time}\n` +
          `ملاحظات: ${notes || "لا يوجد"}`
        );

        clientConfirmationMsg = encodeURIComponent(
          `DOKSH AUTO SERVICE | تأكيد حجز موعد\n` +
          `رقم المرجع: ${refCode}\n\n` +
          `أهلاً بك يا أستاذ ${name}،\n` +
          `تم تسجيل حجز سيارتك (${model}) في قسم (${serviceText}) بتاريخ ${date} الساعة ${time}.\n\n` +
          `للاستفسار والتواصل: 01128289796\n` +
          `دقة هندسية. أداء رياضي. عناية فائقة.`
        );

        ticketSummaryEl.textContent = `تم تسجيل موعد باسم ${name} (${model}) — ${serviceText} بتاريخ ${date} الساعة ${time}.`;
      } else {
        workshopMsg = encodeURIComponent(
          `DOKSH AUTO SERVICE - NEW APPOINTMENT [${refCode}]\n` +
          `Client: ${name}\n` +
          `Phone: ${rawPhone}\n` +
          `Vehicle: ${model}\n` +
          `Service: ${serviceText}\n` +
          `Date & Time: ${date} at ${time}\n` +
          `Notes: ${notes || "None"}`
        );

        clientConfirmationMsg = encodeURIComponent(
          `DOKSH AUTO SERVICE | APPOINTMENT CONFIRMED\n` +
          `Reference: ${refCode}\n\n` +
          `Hello ${name},\n` +
          `Your bay reservation for your ${model} (${serviceText}) is scheduled for ${date} at ${time}.\n\n` +
          `Location & Inquiries: 01128289796\n` +
          `Precision. Performance. Care.`
        );

        ticketSummaryEl.textContent = `Appointment logged for ${name} (${model}) — ${serviceText} on ${date} at ${time}.`;
      }

      const workshopUrl = `https://wa.me/${workshopPhone}?text=${workshopMsg}`;
      const clientUrl = `https://wa.me/${clientWhatsApp}?text=${clientConfirmationMsg}`;

      ticketIdEl.textContent = `REF #${refCode}`;
      sendToWorkshopBtn.href = workshopUrl;
      sendToClientBtn.href = clientUrl;

      dispatchTicket.hidden = false;
      formFeedback.textContent = translations[currentLang].feedback_sending;

      setTimeout(() => {
        window.open(workshopUrl, "_blank");
      }, 500);
    });
  }
});

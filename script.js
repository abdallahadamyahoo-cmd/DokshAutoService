document.documentElement.classList.add("js-ready");

const translations = {
  en: {
    lang_btn: "عربي",
    nav_services: "Services",
    nav_parts: "Spare Parts",
    nav_accessories: "Accessories",
    nav_gallery: "Gallery & Reviews",
    nav_booking: "Book Appointment",
    hero_badge: "BMW • MINI • ROLLS-ROYCE",
    hero_title: 'PRECISION. <span class="text-gradient-metallic">PERFORMANCE.</span> <span class="text-neon-accent">CARE.</span>',
    hero_desc: "Specialized engineering, dealer-level diagnostics, OEM spare parts, and M-Performance accessories tailored exclusively for Bavarian and British luxury machines.",
    hero_cta_primary: "Book Appointment",
    hero_cta_secondary: "Parts & Accessories",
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
    parts_tag: "SUPPLY & STYLING DIVISION",
    parts_title: 'SPARE PARTS & <span class="text-neon-accent">ACCESSORIES</span>',
    div_1_badge: "DIVISION 01",
    div_1_title: "OEM & Genuine Spare Parts",
    div_1_desc: "Direct sourcing and immediate availability of original mechanical, electrical, and suspension components for all BMW, MINI, and Rolls-Royce chassis.",
    div_1_li_1: "Original Engine & Drivetrain Components",
    div_1_li_2: "Electronic Control Modules & Sensors",
    div_1_li_3: "Brake Rotors, Pads & Adaptive Suspension Parts",
    div_1_li_4: "Cooling Systems & Turbocharger Assemblies",
    div_1_btn: "Request Part Availability",
    div_2_badge: "DIVISION 02",
    div_2_title: "M-Performance & Accessories",
    div_2_desc: "Aesthetic and aerodynamic upgrades engineered to elevate street presence, cabin ergonomics, and exterior carbon styling.",
    div_2_li_1: "Dry Carbon Fiber Lip Kits, Diffusers & Spoilers",
    div_2_li_2: "M-Sport Steering Wheels & Interior Trim",
    div_2_li_3: "LCI Headlight & Taillight Retrofits",
    div_2_li_4: "Performance Exhaust Tips & Forged Wheels",
    div_2_btn: "Order Accessories",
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
    lbl_service: "Required Division",
    opt_srv_1: "Diagnostics & Coding",
    opt_srv_2: "Engine Building",
    opt_srv_3: "Performance Tuning",
    opt_srv_4: "Repairs & Maintenance",
    opt_srv_5: "Spare Parts Inquiry",
    opt_srv_6: "Accessories Inquiry",
    lbl_date: "Preferred Date",
    lbl_time: "Preferred Time Slot",
    lbl_notes: "Technical Notes or Part Details",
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
    hero_cta_secondary: "قطع الغيار والإكسسوارات",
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
    parts_tag: "قسم التوريدات والتعديل الخارجي",
    parts_title: 'قطع الغيار <span class="text-neon-accent">والإكسسوارات</span>',
    div_1_badge: "القسم الأول",
    div_1_title: "قطع غيار أصلية ومعتمدة OEM",
    div_1_desc: "توفير فوري واستيراد مباشر لقطع الغيار الميكانيكية والكهربائية وأجزاء العفشة الأصلية لجميع موديلات BMW و MINI و Rolls-Royce.",
    div_1_li_1: "مكونات المحرك ومنظومة نقل الحركة الأصلية",
    div_1_li_2: "وحدات التحكم الإلكترونية والحساسات",
    div_1_li_3: "طنابير وتيل الفرامل ومساعدين التعليق المتكيف",
    div_1_li_4: "أنظمة التبريد ومجموعات التيربو",
    div_1_btn: "استعلم عن توافر قطعة غيار",
    div_2_badge: "القسم الثاني",
    div_2_title: "إكسسوارات وتعديلات M-Performance",
    div_2_desc: "تحديثات شكلية وإيروديناميكية تمنح سيارتك حضوراً هجومياً على الطريق ولمسات كاربون فايبر رياضية.",
    div_2_li_1: "سبويلرات ودفيوزرات وكيت كاربون فايبر جاف",
    div_2_li_2: "طارات M-Sport وتطعيمات المقصورة الداخلية",
    div_2_li_3: "تحديثات فوانيس LCI أمامية وخلفية",
    div_2_li_4: "مخارج عادم رياضية وجنوط Forged",
    div_2_btn: "اطلب إكسسوارات سيارتك",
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
    lbl_service: "القسم المطلوب",
    opt_srv_1: "كشف الأعطال والبرمجة",
    opt_srv_2: "تعديل وتجديد المحركات",
    opt_srv_3: "تعديل الأداء والـ Tuning",
    opt_srv_4: "الصيانة الدورية والإصلاح",
    opt_srv_5: "استفسار عن قطع غيار",
    opt_srv_6: "طلب إكسسوارات وتعديلات",
    lbl_date: "التاريخ المفضل",
    lbl_time: "التوقيت المفضل",
    lbl_notes: "ملاحظات فنية أو تفاصيل القطعة المطلوبة",
    btn_submit: "تأكيد الحجز والإرسال عبر واتساب",
    ticket_status: "تذكرة الواتساب جاهزة",
    btn_wa_workshop: "إرسال تفاصيل الحجز إلى واتساب الورشة",
    btn_wa_client: "إرسال رسالة تأكيد تلقائية لواتساب العميل",
    footer_tagline: "دقة هندسية. أداء رياضي. عناية فائقة.",
    footer_copy: '&copy; <span id="year">2026</span> Doksh Auto Service. جميع الحقوق محفوظة.',
    feedback_sending: "تم تجهيز تذكرة الحجز. جاري فتح واتساب..."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("doksh_lang") || "en";

  const langToggleBtn = document.getElementById("langToggle");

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

    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // Initialize saved or default language
  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ar" : "en";
      applyLanguage(nextLang);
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

  // Auto-Select Division when clicking Spare Parts / Accessories buttons
  const serviceSelect = document.getElementById("serviceType");
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = btn.getAttribute("data-preset");
      }
    });
  });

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
          `القسم: ${serviceText}\n` +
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
          `Division: ${serviceText}\n` +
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

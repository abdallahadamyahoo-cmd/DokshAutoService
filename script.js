document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  // Set Current Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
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
      const service = document.getElementById("serviceType").value;
      const date = document.getElementById("bookingDate").value;
      const time = document.getElementById("bookingTime").value;
      const notes = document.getElementById("notes").value.trim();

      const refCode = "DK-" + Math.floor(1000 + Math.random() * 9000);
      const workshopPhone = "201128289796";
      const clientWhatsApp = formatWhatsAppNumber(rawPhone);

      // Message sent to Workshop
      const workshopMsg = encodeURIComponent(
        `DOKSH AUTO SERVICE - NEW APPOINTMENT [${refCode}]\n` +
        `Client: ${name}\n` +
        `Phone: ${rawPhone}\n` +
        `Vehicle: ${model}\n` +
        `Division: ${service}\n` +
        `Date & Time: ${date} at ${time}\n` +
        `Notes: ${notes || "None"}`
      );

      // Automated Confirmation Message formatted for the Client
      const clientConfirmationMsg = encodeURIComponent(
        `DOKSH AUTO SERVICE | APPOINTMENT CONFIRMED\n` +
        `Reference: ${refCode}\n\n` +
        `Hello ${name},\n` +
        `Your bay reservation for your ${model} (${service}) is scheduled for ${date} at ${time}.\n\n` +
        `Location & Inquiries: 01128289796\n` +
        `Precision. Performance. Care.`
      );

      const workshopUrl = `https://wa.me/${workshopPhone}?text=${workshopMsg}`;
      const clientUrl = `https://wa.me/${clientWhatsApp}?text=${clientConfirmationMsg}`;

      ticketIdEl.textContent = `REF #${refCode}`;
      ticketSummaryEl.textContent = `Appointment logged for ${name} (${model}) — ${service} on ${date} at ${time}.`;
      sendToWorkshopBtn.href = workshopUrl;
      sendToClientBtn.href = clientUrl;

      dispatchTicket.hidden = false;
      formFeedback.textContent = "Appointment generated. Launching WhatsApp dispatch...";

      setTimeout(() => {
        window.open(workshopUrl, "_blank");
      }, 500);
    });
  }
});

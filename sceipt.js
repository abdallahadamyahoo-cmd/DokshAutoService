document.addEventListener("DOMContentLoaded", () => {
  // Set Current Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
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

  // Mobile Menu Toggle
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
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Booking Form Submission Handler
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("ownerName").value.trim();
      const phone = document.getElementById("ownerPhone").value.trim();
      const model = document.getElementById("carModel").value.trim();
      const service = document.getElementById("serviceType").value;
      const notes = document.getElementById("notes").value.trim();

      const message = encodeURIComponent(
        `Doksh Auto Service Booking Request\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Vehicle: ${model}\n` +
        `Service: ${service}\n` +
        `Notes: ${notes || "N/A"}`
      );

      formFeedback.textContent = "Redirecting to workshop dispatch...";

      setTimeout(() => {
        window.open(`https://wa.me/201128289796?text=${message}`, "_blank");
        bookingForm.reset();
        formFeedback.textContent = "Request prepared. Complete dispatch via WhatsApp.";
      }, 600);
    });
  }
});

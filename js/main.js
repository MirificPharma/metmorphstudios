// METAMORPH STUDIOS — site interactions

(function () {
  "use strict";

  /* Sticky navbar background on scroll */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 12) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav toggle */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.classList.toggle("active", isOpen);
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Scroll-reveal animations */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* Client Requirement form -> WhatsApp */
  var WHATSAPP_NUMBER = "916203675462";
  var form = document.getElementById("requirementForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var videoType = (data.get("videoType") || "").toString().trim();
      var level = (data.get("level") || "").toString().trim();
      var duration = (data.get("duration") || "").toString().trim();
      var deadline = (data.get("deadline") || "").toString().trim();
      var notes = (data.get("notes") || "").toString().trim();

      if (!name || !phone || !videoType || !level) {
        form.reportValidity();
        return;
      }

      var lines = [
        "Hi METAMORPH STUDIOS, I would like to share my project requirement:",
        "",
        "Name: " + name,
        "WhatsApp Number: " + phone,
        "Type of Video: " + videoType,
        "Editing Level: " + level
      ];
      if (duration) lines.push("Video Duration: " + duration);
      if (deadline) lines.push("Deadline: " + deadline);
      if (notes) lines.push("Additional Requirements: " + notes);

      var message = lines.join("\n");
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener");
    });
  }
})();

(function () {
  // 1. Theme toggle
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("nsx-theme", next);
      } catch (e) {}
    });
  }

  // 2. Mobile navigation menu
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  // 3. Project tag filters
  var filterButtons = document.querySelectorAll(".filter-chip[data-filter]");
  var projectCards = document.querySelectorAll("#projects-grid .project-card");
  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        projectCards.forEach(function (card) {
          var tags = (card.getAttribute("data-tags") || "").split(",").filter(Boolean);
          var match = filter === "all" || tags.indexOf(filter) !== -1;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // 4. Contact form mailto fallback when no Formspree endpoint is configured
  var contactForm = document.getElementById("contact-form");
  if (contactForm && contactForm.getAttribute("action") === "#") {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var to = contactForm.getAttribute("data-email") || "contact@nsxsoft.dev";
      var name = (document.getElementById("contact-name") || {}).value || "";
      var email = (document.getElementById("contact-email") || {}).value || "";
      var subject = (document.getElementById("contact-subject") || {}).value || "NSXSOFT Inquiry";
      var message = (document.getElementById("contact-message") || {}).value || "";

      var body = "From: " + name + " <" + email + ">\n\n" + message;
      var href =
        "mailto:" +
        encodeURIComponent(to) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      window.location.href = href;
    });
  }
})();

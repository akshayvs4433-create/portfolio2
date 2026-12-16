/* AKSHAY V S — PORTFOLIO INTERACTIONS
   Plain JavaScript: navigation, theme, reveal effects, typing and form checks. */

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  // Mobile navigation opens and closes with the menu button.
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme. The default is the requested deep navy theme.
  const savedTheme = localStorage.getItem("akshayPortfolioTheme");
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
    themeToggle.querySelector(".theme-icon").textContent = "☾";
  }

  themeToggle.addEventListener("click", function () {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("akshayPortfolioTheme", "dark");
      themeToggle.setAttribute("aria-label", "Switch to light mode");
      themeToggle.querySelector(".theme-icon").textContent = "☼";
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("akshayPortfolioTheme", "light");
      themeToggle.setAttribute("aria-label", "Switch to dark mode");
      themeToggle.querySelector(".theme-icon").textContent = "☾";
    }
  });

  // Reveal cards and text as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  // Highlight the navigation link for the section currently on screen.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navItems.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  // Typing effect for a short list of learning interests.
  const typingText = document.getElementById("typingText");
  const phrases = ["web development", "Python programming", "creative problem solving", "full-stack development"];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typePhrase() {
    const currentPhrase = phrases[phraseIndex];
    typingText.textContent = currentPhrase.substring(0, characterIndex);
    if (!deleting && characterIndex < currentPhrase.length) {
      characterIndex++;
      setTimeout(typePhrase, 85);
    } else if (deleting && characterIndex > 0) {
      characterIndex--;
      setTimeout(typePhrase, 42);
    } else {
      deleting = !deleting;
      if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typePhrase, deleting ? 1200 : 250);
    }
  }
  typePhrase();

  // Show the back-to-top control after scrolling down.
  window.addEventListener("scroll", function () {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Certificate preview: explains where the real image/link should be added.
  const previewModal = document.getElementById("previewModal");
  const modalClose = document.getElementById("modalClose");
  document.querySelectorAll(".certificate-card").forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (event.target.closest("a")) event.preventDefault();
      const title = card.querySelector("h3").textContent;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalDescription").textContent =
        "Replace this sample certificate card with your genuine certificate image and verification URL in index.html.";
      previewModal.hidden = false;
    });
  });
  function closePreview() { previewModal.hidden = true; }
  modalClose.addEventListener("click", closePreview);
  previewModal.addEventListener("click", function (event) {
    if (event.target === previewModal) closePreview();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePreview();
  });

  // Placeholder links should not navigate to an empty hash.
  document.querySelectorAll(".project-placeholder-link, .placeholder-action").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      alert("Replace this placeholder with your real project or certificate URL.");
    });
  });
  document.querySelectorAll(".needs-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      alert("Add your real LinkedIn profile URL to this link in index.html.");
    });
  });

  // Contact form validation only. No server is connected, so nothing is sent.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = [
      document.getElementById("name"),
      document.getElementById("email"),
      document.getElementById("subject"),
      document.getElementById("message")
    ];
    let isValid = true;

    fields.forEach(function (field) {
      field.classList.remove("invalid");
      if (field.value.trim() === "") {
        field.classList.add("invalid");
        isValid = false;
      }
    });

    const emailField = document.getElementById("email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value.trim() !== "" && !emailPattern.test(emailField.value.trim())) {
      emailField.classList.add("invalid");
      isValid = false;
    }

    if (!isValid) {
      formMessage.textContent = "Please complete every field and enter a valid email address.";
      formMessage.className = "form-note error";
      return;
    }

    formMessage.textContent = "Looks good! This is a front-end demo only — connect a backend or form service to receive messages.";
    formMessage.className = "form-note success";
    form.reset();
    fields.forEach(function (field) { field.classList.remove("invalid"); });
  });

  // Update the footer year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});

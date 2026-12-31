/* ==========================================================================
   Luke Wells Creative — Shared UI Interactions
   - Sticky glassmorphic header scroll state
   - Accessible mobile navigation drawer
   - IntersectionObserver scroll-reveal animations
   - Front-end newsletter signup with inline feedback
   - Shared full-screen artwork lightbox
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky Header Scroll State ---------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---------- Mobile Hamburger Drawer ---------- */
  function initMobileDrawer() {
    const toggle = document.querySelector("[data-drawer-toggle]");
    const drawer = document.querySelector("[data-drawer]");
    if (!toggle || !drawer) return;

    const closeTriggers = drawer.querySelectorAll("[data-drawer-close]");
    const drawerLinks = drawer.querySelectorAll(".nav-drawer__link");
    let lastFocused = null;

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");

      const firstClose = drawer.querySelector(".nav-drawer__close");
      if (firstClose) firstClose.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");

      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    toggle.addEventListener("click", () => {
      if (drawer.classList.contains("is-open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    closeTriggers.forEach((btn) => btn.addEventListener("click", closeDrawer));
    drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-group]");
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ---------- Newsletter Form (Front-End UI Only) ---------- */
  function initNewsletter() {
    const form = document.querySelector("[data-newsletter-form]");
    if (!form) return;

    const input = form.querySelector('input[type="email"]');
    const status = form.querySelector("[data-newsletter-status]");
    const button = form.querySelector('button[type="submit"]');

    function setStatus(message, isError) {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle("is-error", Boolean(isError));
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!input) return;

      const email = input.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!validEmail) {
        setStatus("Please enter a valid email address to claim your wallpaper pack.", true);
        input.focus();
        return;
      }

      /* Placeholder front-end feedback — swap with your email provider endpoint later */
      setStatus(
        "Welcome to the studio dispatch. Once connected to a mailing service, your High-Res Fantasy Wallpaper Pack link will be sent to " +
          email +
          ".",
        false
      );
      input.value = "";

      if (button) {
        const originalText = button.textContent;
        button.textContent = "Joined";
        button.disabled = true;
        window.setTimeout(() => {
          button.textContent = originalText;
          button.disabled = false;
        }, 3200);
      }
    });
  }

  /* ---------- Shared Full-Screen Lightbox ---------- */
  const Lightbox = (function () {
    let root = null;
    let imgEl = null;
    let spinnerEl = null;
    let titleEl = null;
    let categoryEl = null;
    let metaEl = null;
    let descEl = null;
    let counterEl = null;
    let prevBtn = null;
    let nextBtn = null;
    let closeBtn = null;
    let items = [];
    let currentIndex = 0;
    let lastFocused = null;

    function cacheElements() {
      root = document.querySelector("[data-lightbox]");
      if (!root) return false;

      imgEl = root.querySelector("[data-lightbox-img]");
      spinnerEl = root.querySelector("[data-lightbox-spinner]");
      titleEl = root.querySelector("[data-lightbox-title]");
      categoryEl = root.querySelector("[data-lightbox-category]");
      metaEl = root.querySelector("[data-lightbox-meta]");
      descEl = root.querySelector("[data-lightbox-desc]");
      counterEl = root.querySelector("[data-lightbox-counter]");
      prevBtn = root.querySelector("[data-lightbox-prev]");
      nextBtn = root.querySelector("[data-lightbox-next]");
      closeBtn = root.querySelector("[data-lightbox-close]");
      return true;
    }

    function render() {
      if (!root || !items.length) return;

      const item = items[currentIndex];
      const data = window.LWPortfolioData;
      const src = data ? data.getImageSrc(item.file) : "Images/Portfolio/" + encodeURI(item.file);
      const catLabel = data ? data.getCategoryLabel(item.category) : item.category;

      if (titleEl) titleEl.textContent = item.title;
      if (categoryEl) categoryEl.textContent = catLabel;
      if (metaEl) {
        const parts = [item.year, item.medium].filter(Boolean);
        metaEl.textContent = parts.join(" • ");
        metaEl.hidden = parts.length === 0;
      }
      if (descEl) descEl.textContent = item.description || "";
      if (counterEl) counterEl.textContent = currentIndex + 1 + " / " + items.length;

      if (prevBtn) prevBtn.disabled = items.length < 2;
      if (nextBtn) nextBtn.disabled = items.length < 2;

      if (imgEl) {
        imgEl.classList.add("is-loading");
        if (spinnerEl) spinnerEl.classList.add("is-visible");

        const tempImg = new Image();
        tempImg.onload = () => {
          imgEl.src = src;
          imgEl.alt = item.title;
          imgEl.classList.remove("is-loading");
          if (spinnerEl) spinnerEl.classList.remove("is-visible");
        };
        tempImg.onerror = () => {
          imgEl.src = src;
          imgEl.alt = item.title;
          imgEl.classList.remove("is-loading");
          if (spinnerEl) spinnerEl.classList.remove("is-visible");
        };
        tempImg.src = src;
      }
    }

    function open(list, index) {
      if (!root && !cacheElements()) return;
      if (!list || !list.length) return;

      items = list;
      currentIndex = Math.max(0, Math.min(index, list.length - 1));
      lastFocused = document.activeElement;

      render();
      root.classList.add("is-open");
      root.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");

      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (!root || !root.classList.contains("is-open")) return;

      root.classList.remove("is-open");
      root.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");

      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function step(delta) {
      if (!items.length || items.length < 2) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      render();
    }

    function init() {
      if (!cacheElements()) return;

      if (closeBtn) closeBtn.addEventListener("click", close);
      if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => step(1));

      root.querySelectorAll("[data-lightbox-backdrop]").forEach((el) => {
        el.addEventListener("click", close);
      });

      document.addEventListener("keydown", (event) => {
        if (!root.classList.contains("is-open")) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      });
    }

    return { init: init, open: open, close: close };
  })();

  window.LWLightbox = Lightbox;

  /* ---------- Featured Portfolio & Artwork Lightbox Triggers ---------- */
  function initFeaturedTriggers() {
    if (!window.LWPortfolioData) return;

    const allItems = window.LWPortfolioData.items;
    const featuredContainer = document.querySelector("[data-featured-grid]");

    if (featuredContainer) {
      const featuredItems = allItems.filter((item) => item.featured);
      featuredContainer.querySelectorAll("[data-artwork-id]").forEach((button) => {
        button.addEventListener("click", () => {
          const id = button.getAttribute("data-artwork-id");
          const index = featuredItems.findIndex((item) => item.id === id);
          if (index !== -1) {
            Lightbox.open(featuredItems, index);
          }
        });
      });
    }

    document.querySelectorAll("[data-open-artwork]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const id = trigger.getAttribute("data-open-artwork");
        const index = allItems.findIndex((item) => item.id === id);
        if (index !== -1) {
          Lightbox.open(allItems, index);
        }
      });
    });
  }

  /* ---------- Auto-Populated Client Logos Marquee ---------- */
  function initClientLogos() {
    const containers = document.querySelectorAll("[data-client-logos]");
    if (!containers.length || !window.LWPortfolioData || !window.LWPortfolioData.clientLogos) return;

    const logos = window.LWPortfolioData.clientLogos;
    const getSrc = window.LWPortfolioData.getClientLogoSrc;

    containers.forEach((container) => {
      const track = document.createElement("div");
      track.className = "clients-track";

      /* Create two identical halves, each repeated 3x so even ultrawide screens never show a gap */
      for (let half = 0; half < 2; half++) {
        const group = document.createElement("div");
        group.className = "clients-group";
        if (half === 1) group.setAttribute("aria-hidden", "true");

        for (let repeat = 0; repeat < 3; repeat++) {
          logos.forEach((logo) => {
            const img = document.createElement("img");
            img.className = "client-logo";
            img.src = getSrc(logo.file);
            img.alt = half === 0 && repeat === 0 ? logo.name : "";
            img.loading = "eager";
            img.decoding = "async";
            group.appendChild(img);
          });
        }

        track.appendChild(group);
      }

      container.innerHTML = "";
      container.appendChild(track);
    });
  }

  /* ---------- Dynamic Copyright Year ---------- */
  function initYear() {
    const yearEl = document.querySelector("[data-current-year]");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initMobileDrawer();
    initScrollReveal();
    initNewsletter();
    Lightbox.init();
    initFeaturedTriggers();
    initClientLogos();
    initYear();
  });
})();

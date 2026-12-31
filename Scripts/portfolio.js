/* ==========================================================================
   Luke Wells Creative — Portfolio Gallery Controller
   Renders data-driven artwork cards from Scripts/portfolio-data.js,
   handles instant pill filtering, and opens the shared lightbox.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.LWPortfolioData;
    const grid = document.querySelector("[data-gallery-grid]");
    const pills = Array.from(document.querySelectorAll("[data-filter]"));
    const countEl = document.querySelector("[data-gallery-count]");
    const statusEl = document.querySelector("[data-filter-status]");

    if (!data || !grid) return;

    let activeFilter = "all";
    let filteredItems = data.items.slice();

    /* Populate counts inside filter pills */
    pills.forEach((pill) => {
      const cat = pill.getAttribute("data-filter");
      const badge = pill.querySelector("[data-filter-count]");
      if (!badge) return;
      const total =
        cat === "all"
          ? data.items.length
          : data.items.filter((item) => item.category === cat).length;
      badge.textContent = String(total);
    });

    function createArtworkCard(item, index) {
      const article = document.createElement("article");
      article.className = "gallery-item";
      article.style.animationDelay = Math.min(index * 35, 280) + "ms";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "plate";
      button.setAttribute("aria-label", "Inspect " + item.title);

      const frame = document.createElement("span");
      frame.className = "plate__frame";

      const img = document.createElement("img");
      img.className = "plate__img";
      img.src = data.getImageSrc(item.file);
      img.alt = item.title + " — " + data.getCategoryLabel(item.category) + " by Luke Wells";
      img.loading = index < 4 ? "eager" : "lazy";
      img.decoding = "async";

      const overlay = document.createElement("span");
      overlay.className = "plate__overlay";

      const cat = document.createElement("span");
      cat.className = "plate__cat";
      cat.textContent = data.getCategoryLabel(item.category);

      const title = document.createElement("span");
      title.className = "plate__title";
      title.textContent = item.title;

      const hint = document.createElement("span");
      hint.className = "plate__hint";
      hint.textContent = "Inspect Full Resolution";

      overlay.appendChild(cat);
      overlay.appendChild(title);
      overlay.appendChild(hint);

      frame.appendChild(img);
      frame.appendChild(overlay);
      button.appendChild(frame);
      article.appendChild(button);

      button.addEventListener("click", () => {
        if (window.LWLightbox) {
          window.LWLightbox.open(filteredItems, index);
        }
      });

      return article;
    }

    function renderGallery(category) {
      activeFilter = data.categories[category] ? category : "all";
      filteredItems =
        activeFilter === "all"
          ? data.items.slice()
          : data.items.filter((item) => item.category === activeFilter);

      /* Update pill active states */
      pills.forEach((pill) => {
        const isActive = pill.getAttribute("data-filter") === activeFilter;
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-pressed", String(isActive));
      });

      /* Update counts & status text */
      if (countEl) {
        countEl.textContent = String(filteredItems.length);
      }
      if (statusEl) {
        const label = data.getCategoryLabel(activeFilter);
        statusEl.textContent =
          "Showing " +
          filteredItems.length +
          (filteredItems.length === 1 ? " piece" : " pieces") +
          (activeFilter === "all" ? "" : " in " + label);
      }

      /* Render cards cleanly */
      grid.innerHTML = "";

      if (!filteredItems.length) {
        const empty = document.createElement("div");
        empty.className = "gallery-empty";
        empty.textContent = "No works found in this category yet.";
        grid.appendChild(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      filteredItems.forEach((item, index) => {
        fragment.appendChild(createArtworkCard(item, index));
      });
      grid.appendChild(fragment);
    }

    /* Wire filter pills */
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const category = pill.getAttribute("data-filter") || "all";
        renderGallery(category);

        /* Keep URL query in sync without full reload */
        if (window.history && typeof window.history.replaceState === "function") {
          const url = new URL(window.location.href);
          if (category === "all") {
            url.searchParams.delete("category");
          } else {
            url.searchParams.set("category", category);
          }
          window.history.replaceState({}, "", url.toString());
        }
      });
    });

    /* Check initial category from query string (?category=book-covers) */
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category") || "all";
    renderGallery(initialCategory);
  });
})();

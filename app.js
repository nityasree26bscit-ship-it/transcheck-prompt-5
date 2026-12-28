(function () {
  "use strict";

  const state = {
    route: "home",
    categoryGroup: "all",
    searchQuery: "",
    searchCategory: "all",
    certFilter: "all",
    speedFilter: "all",
    activeDocId: null,
    selectedSpeed: "standard"
  };

  const categoryMap = new Map(window.CATEGORIES.map((c) => [c.id, c]));

  // Cached DOM references
  const els = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    sidebarClose: document.getElementById("sidebarClose"),
    topbarSearchForm: document.getElementById("topbarSearchForm"),
    topbarSearchInput: document.getElementById("topbarSearchInput"),
    heroSearchForm: document.getElementById("heroSearchForm"),
    heroSearchInput: document.getElementById("heroSearchInput"),
    servicesGrid: document.getElementById("servicesGrid"),
    homeCategoryGrid: document.getElementById("homeCategoryGrid"),
    popularDocsList: document.getElementById("popularDocsList"),
    categoriesGrid: document.getElementById("categoriesGrid"),
    categoryGroupFilters: document.getElementById("categoryGroupFilters"),
    mainSearchInput: document.getElementById("mainSearchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchCategoryChips: document.getElementById("searchCategoryChips"),
    certFilter: document.getElementById("certFilter"),
    speedFilter: document.getElementById("speedFilter"),
    searchResultCount: document.getElementById("searchResultCount"),
    searchResultsGrid: document.getElementById("searchResultsGrid"),
    searchEmptyState: document.getElementById("searchEmptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    navCategoryCount: document.getElementById("navCategoryCount"),
    navDocCount: document.getElementById("navDocCount"),
    homeTotalDocs: document.getElementById("homeTotalDocs"),
    newTranslationBtn: document.getElementById("newTranslationBtn"),
    openRequestFromSidebar: document.getElementById("openRequestFromSidebar"),
    docModalBackdrop: document.getElementById("docModalBackdrop"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalCancelBtn: document.getElementById("modalCancelBtn"),
    modalRequestBtn: document.getElementById("modalRequestBtn"),
    modalIcon: document.getElementById("modalIcon"),
    modalCategory: document.getElementById("modalCategory"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    modalPrice: document.getElementById("modalPrice"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const trimmed = query.trim();
    if (!trimmed) return safe;

    const terms = trimmed
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

    if (!terms.length) return safe;
    const regex = new RegExp(`(${terms.join("|")})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  function getDocCountByCategory(catId) {
    return window.DOCUMENTS.filter((d) => d.categoryId === catId).length;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3200);
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarBackdrop.classList.remove("open");
  }

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.sidebarBackdrop.classList.add("open");
  }

  // Navigation
  function navigate(route, options = {}) {
    state.route = route;

    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${route}`);
    });

    document.querySelectorAll(".nav-item[data-route]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.route === route);
    });

    if (route === "search") {
      if (typeof options.query === "string") {
        state.searchQuery = options.query;
      }
      if (typeof options.category === "string") {
        state.searchCategory = options.category;
      }
      if (typeof options.cert === "string") {
        state.certFilter = options.cert;
      }
      if (typeof options.speed === "string") {
        state.speedFilter = options.speed;
      }
      syncSearchInputs();
      renderSearchCategoryChips();
      renderSearchResults();
      if (options.focusSearch) {
        setTimeout(() => els.mainSearchInput.focus(), 40);
      }
    }

    if (route === "categories") {
      renderCategories();
    }

    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncSearchInputs() {
    els.mainSearchInput.value = state.searchQuery;
    els.topbarSearchInput.value = state.searchQuery;
    els.certFilter.value = state.certFilter;
    els.speedFilter.value = state.speedFilter;
    els.clearSearchBtn.hidden = !state.searchQuery.trim();
  }

  // Render Home Page
  function renderHome() {
    els.navCategoryCount.textContent = String(window.CATEGORIES.length);
    els.navDocCount.textContent = String(window.DOCUMENTS.length);
    els.homeTotalDocs.textContent = `${window.DOCUMENTS.length} Documents`;

    els.servicesGrid.innerHTML = window.SERVICES.map(
      (s) => `
      <article class="service-card">
        <div class="service-top">
          <div class="stat-icon ${s.iconClass}">${window.ICONS[s.icon]}</div>
          <span class="badge ${s.badgeClass}">${escapeHtml(s.badge)}</span>
        </div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.description)}</p>
        <div class="service-footer">
          <span>${escapeHtml(s.turnaround)}</span>
          <span class="price-inline">${escapeHtml(s.price)}</span>
        </div>
        <button class="btn btn-secondary btn-sm full-width" type="button" data-service-filter="${escapeHtml(s.searchTerm)}">
          View eligible documents
        </button>
      </article>`
    ).join("");

    // Show the 5 requested core categories + 1 extra for balanced 3x2 grid
    const featured = window.CATEGORIES.slice(0, 6);
    els.homeCategoryGrid.innerHTML = featured
      .map((cat) => {
        const count = getDocCountByCategory(cat.id);
        return `
        <button class="mini-cat-card" type="button" data-open-cat="${cat.id}">
          <div class="mini-cat-icon ${cat.colorClass}">${window.ICONS[cat.icon]}</div>
          <div>
            <div class="mini-cat-title">${escapeHtml(cat.name)}</div>
            <div class="mini-cat-count">${count} document${count === 1 ? "" : "s"}</div>
          </div>
        </button>`;
      })
      .join("");

    const popularDocs = window.DOCUMENTS.filter((d) => d.popular).slice(0, 5);
    els.popularDocsList.innerHTML = popularDocs
      .map((doc) => {
        const cat = categoryMap.get(doc.categoryId);
        return `
        <button class="popular-item" type="button" data-open-doc="${doc.id}">
          <div>
            <strong>${escapeHtml(doc.title)}</strong>
            <span>${escapeHtml(cat ? cat.name : "")} · ${escapeHtml(doc.certification)}</span>
          </div>
          <span class="popular-price">$${doc.price}</span>
        </button>`;
      })
      .join("");
  }

  // Render Document Categories Page
  function renderCategories() {
    const list =
      state.categoryGroup === "all"
        ? window.CATEGORIES
        : window.CATEGORIES.filter((c) => c.group === state.categoryGroup);

    els.categoriesGrid.innerHTML = list
      .map((cat) => {
        const count = getDocCountByCategory(cat.id);
        return `
        <article class="category-card">
          <div class="category-card-head">
            <div class="category-icon-lg ${cat.colorClass}">${window.ICONS[cat.icon]}</div>
            <span class="badge ${cat.badgeClass}">${count} docs</span>
          </div>
          <h3>${escapeHtml(cat.name)}</h3>
          <p class="category-desc">${escapeHtml(cat.description)}</p>
          <div class="category-examples">
            ${cat.examples.map((ex) => `<span class="example-pill">${escapeHtml(ex)}</span>`).join("")}
          </div>
          <div class="category-meta">
            <span>Turnaround: <strong>${escapeHtml(cat.turnaround)}</strong></span>
            <span>From <strong>${escapeHtml(cat.startingPrice)}</strong></span>
          </div>
          <button class="btn btn-primary btn-sm full-width" type="button" data-open-cat="${cat.id}">
            View ${escapeHtml(cat.name)}
          </button>
        </article>`;
      })
      .join("");
  }

  // Render Search Category Filter Chips
  function renderSearchCategoryChips() {
    const allChip = `
      <button class="search-chip ${state.searchCategory === "all" ? "active" : ""}" type="button" data-search-cat="all">
        All (${window.DOCUMENTS.length})
      </button>`;

    const catChips = window.CATEGORIES.map((cat) => {
      const count = getDocCountByCategory(cat.id);
      const active = state.searchCategory === cat.id ? "active" : "";
      return `
      <button class="search-chip ${active}" type="button" data-search-cat="${cat.id}">
        ${escapeHtml(cat.name)} (${count})
      </button>`;
    }).join("");

    els.searchCategoryChips.innerHTML = allChip + catChips;
  }

  // Score and filter documents for quick, accurate search
  function getFilteredDocuments() {
    const rawQuery = state.searchQuery.trim().toLowerCase();
    const terms = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];

    return window.DOCUMENTS.map((doc) => {
      const cat = categoryMap.get(doc.categoryId);
      if (state.searchCategory !== "all" && doc.categoryId !== state.searchCategory) return null;
      if (state.certFilter !== "all" && doc.certification !== state.certFilter) return null;
      if (state.speedFilter === "express" && !doc.expressAvailable) return null;

      if (!terms.length) {
        return { doc, cat, score: doc.popular ? 2 : 1 };
      }

      const title = doc.title.toLowerCase();
      const catName = cat ? cat.name.toLowerCase() : "";
      const desc = doc.description.toLowerCase();
      const cert = doc.certification.toLowerCase();
      const keywords = doc.keywords.join(" ").toLowerCase();
      const accepted = doc.acceptedBy.join(" ").toLowerCase();
      const combined = `${title} ${catName} ${desc} ${cert} ${keywords} ${accepted}`;

      // Every query token must match somewhere for accurate narrowing
      let score = 0;
      for (const term of terms) {
        if (!combined.includes(term)) return null;
        if (title === rawQuery) score += 20;
        else if (title.startsWith(term)) score += 10;
        else if (title.includes(term)) score += 7;
        if (catName.includes(term)) score += 5;
        if (keywords.includes(term)) score += 4;
        if (desc.includes(term)) score += 2;
        if (cert.includes(term) || accepted.includes(term)) score += 2;
      }

      if (doc.popular) score += 1;
      return { doc, cat, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  }

  // Render Search Results
  function renderSearchResults() {
    const results = getFilteredDocuments();
    const total = results.length;
    const queryLabel = state.searchQuery.trim()
      ? ` for "${state.searchQuery.trim()}"`
      : "";
    const catObj =
      state.searchCategory !== "all" ? categoryMap.get(state.searchCategory) : null;
    const catLabel = catObj ? ` in ${catObj.name}` : "";

    els.searchResultCount.textContent =
      total === 1
        ? `Showing 1 document${queryLabel}${catLabel}`
        : `Showing ${total} documents${queryLabel}${catLabel}`;

    els.searchEmptyState.hidden = total > 0;
    els.searchResultsGrid.hidden = total === 0;

    els.searchResultsGrid.innerHTML = results
      .map(({ doc, cat }) => {
        const iconClass = cat ? cat.colorClass : "icon-blue";
        const badgeClass = cat ? cat.badgeClass : "badge-blue";
        const iconSvg = cat ? window.ICONS[cat.icon] : window.ICONS.shield;

        return `
        <article class="result-card">
          <div class="result-top">
            <div class="result-icon ${iconClass}">${iconSvg}</div>
            <div class="result-title-wrap">
              <h3>${highlightMatch(doc.title, state.searchQuery)}</h3>
              <span class="badge ${badgeClass}">${escapeHtml(cat ? cat.name : "")}</span>
            </div>
          </div>

          <p class="result-desc">${highlightMatch(doc.description, state.searchQuery)}</p>

          <div class="result-specs">
            <span>Type: <strong>${escapeHtml(doc.certification)}</strong></span>
            <span>Turnaround: <strong>${escapeHtml(doc.turnaround)}</strong></span>
            <span>Accepted by: <strong>${escapeHtml(doc.acceptedBy.slice(0, 2).join(", "))}</strong></span>
          </div>

          <div class="result-footer">
            <div>
              <span class="price-inline">$${doc.price}</span>
              <span style="font-size:12px;color:var(--text-muted)"> base fee</span>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-open-doc="${doc.id}">
              View Details
            </button>
          </div>
        </article>`;
      })
      .join("");
  }

  // Modal
  function openDocModal(docId) {
    const doc = window.DOCUMENTS.find((d) => d.id === docId);
    if (!doc) return;
    const cat = categoryMap.get(doc.categoryId);

    state.activeDocId = doc.id;
    state.selectedSpeed = "standard";

    els.modalIcon.className = `modal-icon ${cat ? cat.colorClass : "icon-blue"}`;
    els.modalIcon.innerHTML = cat ? window.ICONS[cat.icon] : window.ICONS.shield;
    els.modalCategory.textContent = cat ? cat.name : "Public Document";
    els.modalTitle.textContent = doc.title;

    els.modalBody.innerHTML = `
      <p class="modal-desc">${escapeHtml(doc.description)}</p>
      <div class="detail-grid">
        <div class="detail-box">
          <span>Certification Type</span>
          <strong>${escapeHtml(doc.certification)} Translation</strong>
        </div>
        <div class="detail-box">
          <span>Standard Turnaround</span>
          <strong>${escapeHtml(doc.turnaround)}</strong>
        </div>
        <div class="detail-box" style="grid-column: 1 / -1">
          <span>Commonly Accepted By</span>
          <strong>${escapeHtml(doc.acceptedBy.join(" • "))}</strong>
        </div>
      </div>

      <div class="modal-option-group">
        <div class="modal-option-label">Choose Delivery Speed</div>
        <div class="option-toggle-row">
          <button type="button" class="option-pill active" data-speed-opt="standard">
            <strong>Standard Delivery</strong>
            <span>${escapeHtml(doc.turnaround)} · $${doc.price}</span>
          </button>
          <button type="button" class="option-pill" data-speed-opt="express">
            <strong>Express 24-Hour</strong>
            <span>Priority QA · $${doc.price + 18}</span>
          </button>
        </div>
      </div>

      <div class="modal-option-group">
        <div class="modal-option-label">Submission Checklist</div>
        <ul class="checklist">
          ${doc.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
      </div>
    `;

    els.modalPrice.textContent = `$${doc.price}`;
    els.docModalBackdrop.hidden = false;
  }

  function closeDocModal() {
    els.docModalBackdrop.hidden = true;
    state.activeDocId = null;
  }

  // Event Listeners
  function bindEvents() {
    // Sidebar mobile controls
    els.mobileMenuBtn.addEventListener("click", openSidebar);
    els.sidebarClose.addEventListener("click", closeSidebar);
    els.sidebarBackdrop.addEventListener("click", closeSidebar);

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const routeBtn = e.target.closest("[data-route]");
      if (routeBtn) {
        navigate(routeBtn.dataset.route, {
          focusSearch: routeBtn.dataset.route === "search"
        });
        return;
      }

      const quickCat = e.target.closest("[data-quick-cat]");
      if (quickCat) {
        navigate("search", { category: quickCat.dataset.quickCat, query: "", cert: "all", speed: "all" });
        return;
      }

      const openCat = e.target.closest("[data-open-cat]");
      if (openCat) {
        navigate("search", { category: openCat.dataset.openCat, query: "", cert: "all", speed: "all" });
        return;
      }

      const searchTermBtn = e.target.closest("[data-search-term]");
      if (searchTermBtn) {
        navigate("search", {
          query: searchTermBtn.dataset.searchTerm,
          category: "all",
          cert: "all",
          speed: "all"
        });
        return;
      }

      const serviceBtn = e.target.closest("[data-service-filter]");
      if (serviceBtn) {
        const term = serviceBtn.dataset.serviceFilter;
        if (term === "express") {
          navigate("search", { query: "", category: "all", cert: "all", speed: "express" });
        } else {
          navigate("search", { query: "", category: "all", cert: term, speed: "all" });
        }
        return;
      }

      const searchCatChip = e.target.closest("[data-search-cat]");
      if (searchCatChip) {
        state.searchCategory = searchCatChip.dataset.searchCat;
        renderSearchCategoryChips();
        renderSearchResults();
        return;
      }

      const openDoc = e.target.closest("[data-open-doc]");
      if (openDoc) {
        openDocModal(openDoc.dataset.openDoc);
        return;
      }

      const speedOpt = e.target.closest("[data-speed-opt]");
      if (speedOpt && state.activeDocId) {
        const doc = window.DOCUMENTS.find((d) => d.id === state.activeDocId);
        if (!doc) return;
        state.selectedSpeed = speedOpt.dataset.speedOpt;
        els.modalBody.querySelectorAll("[data-speed-opt]").forEach((btn) => {
          btn.classList.toggle("active", btn === speedOpt);
        });
        const total = state.selectedSpeed === "express" ? doc.price + 18 : doc.price;
        els.modalPrice.textContent = `$${total}`;
      }
    });

    // Category group filter chips
    els.categoryGroupFilters.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-group]");
      if (!chip) return;
      state.categoryGroup = chip.dataset.group;
      els.categoryGroupFilters.querySelectorAll(".filter-chip").forEach((b) => {
        b.classList.toggle("active", b === chip);
      });
      renderCategories();
    });

    // Topbar search
    els.topbarSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      navigate("search", {
        query: els.topbarSearchInput.value,
        category: "all"
      });
    });

    els.topbarSearchInput.addEventListener("input", () => {
      if (state.route === "search") {
        state.searchQuery = els.topbarSearchInput.value;
        els.mainSearchInput.value = state.searchQuery;
        els.clearSearchBtn.hidden = !state.searchQuery.trim();
        renderSearchResults();
      }
    });

    // Hero search
    els.heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      navigate("search", {
        query: els.heroSearchInput.value,
        category: "all",
        cert: "all",
        speed: "all"
      });
    });

    // Main search input (instant results)
    els.mainSearchInput.addEventListener("input", () => {
      state.searchQuery = els.mainSearchInput.value;
      els.topbarSearchInput.value = state.searchQuery;
      els.clearSearchBtn.hidden = !state.searchQuery.trim();
      renderSearchResults();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      syncSearchInputs();
      renderSearchResults();
      els.mainSearchInput.focus();
    });

    els.certFilter.addEventListener("change", () => {
      state.certFilter = els.certFilter.value;
      renderSearchResults();
    });

    els.speedFilter.addEventListener("change", () => {
      state.speedFilter = els.speedFilter.value;
      renderSearchResults();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.searchQuery = "";
      state.searchCategory = "all";
      state.certFilter = "all";
      state.speedFilter = "all";
      syncSearchInputs();
      renderSearchCategoryChips();
      renderSearchResults();
    });

    // New translation CTA buttons
    const jumpToSearch = () => {
      navigate("search", { focusSearch: true });
      showToast("Select a document to start your translation request.");
    };
    els.newTranslationBtn.addEventListener("click", jumpToSearch);
    els.openRequestFromSidebar.addEventListener("click", jumpToSearch);

    // Modal controls
    els.modalCloseBtn.addEventListener("click", closeDocModal);
    els.modalCancelBtn.addEventListener("click", closeDocModal);
    els.docModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.docModalBackdrop) closeDocModal();
    });

    els.modalRequestBtn.addEventListener("click", () => {
      const doc = window.DOCUMENTS.find((d) => d.id === state.activeDocId);
      if (!doc) return;
      const speedLabel = state.selectedSpeed === "express" ? "Express 24-Hour" : "Standard";
      closeDocModal();
      showToast(`Started ${speedLabel} translation request for "${doc.title}".`);
    });

    // Keyboard shortcuts: "/" focuses search, "Escape" closes modal
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        if (state.route === "search") {
          els.mainSearchInput.focus();
        } else {
          els.topbarSearchInput.focus();
        }
      } else if (e.key === "Escape") {
        if (!els.docModalBackdrop.hidden) closeDocModal();
        closeSidebar();
      }
    });
  }

  // Initialize
  renderHome();
  renderCategories();
  renderSearchCategoryChips();
  renderSearchResults();
  bindEvents();
  navigate("categories");
})();

// U2 Living Interactive Mockup v2 — Application Logic
(function () {
  "use strict";

  const DATA = window.U2_DATA;
  const CBM_40HQ = 68;

  const state = {
    lang: "en",             // "en" | "zh-Hant" | "zh-Hans"
    mode: "public-a",       // "public-a" | "public-b" | "public-c" | "trade"
    route: "home",          // "home" | "collections" | "product" | "showroom" | "factory" | "about" | "contact" | "apply" | "portal"
    selectedProductId: "bono-306",
    demoBarHidden: false,
    mobileMenuOpen: false,

    // Carousel
    slideIndex: 0,
    carouselPaused: false,
    carouselTimer: null,

    // Trade Catalogue Filters (targeted DOM update to prevent focus loss)
    filterCat: "all",
    filterPort: "all",
    searchQuery: "",

    // 3D Showroom
    showroomRoomIdx: 0,
    showroomHotspotIdx: 0,

    // FAQ
    openFaqIdx: 0,

    // Trade Buyer Persona (updated dynamically if user submits Apply form!)
    buyer: {
      name: "Elena Morales",
      company: "Pacific Home Retailers",
      market: "Australia & New Zealand",
      email: "buying@pacifichome.example",
      tier: "Tier 2 · Founding Partner",
      accountMgr: "M. Chan · U2 HK Trade Desk"
    },

    // Saved Shortlist & Sample Requests (Phase 2 accurate — ZERO Phase 4 order tracking!)
    savedIds: ["bono-306", "mari-120", "agata-bed"],
    samples: [
      { id: "SMP-104", sku: "BONO-306", item: "Ochre & Slate Chenille Swatch Book", status: "Dispatched via DHL", date: "18 Dec 2026" },
      { id: "SMP-109", sku: "MARI-120", item: "12mm Carrara Sintered Stone Corner Tile", status: "Preparing at Dongguan QC", date: "26 Dec 2026" }
    ],

    // Active Draft Quote (intentionally starts with Shenzhen + Ningbo mix so Victor sees the multi-port warning!)
    quote: [
      { productId: "bono-306", qty: 40, swatch: "Ochre Chenille" },
      { productId: "mari-120", qty: 25, swatch: "White Marble / Dove Grey" },
      { productId: "ptxd-1215", qty: 35, swatch: "Mixed Grey Rattan" }
    ],

    // 3-Step Apply Form (persists all fields including checkboxes!)
    applyStep: 1,
    applySubmitted: false,
    apply: {
      fullName: "",
      company: "",
      market: "Australia",
      email: "",
      messaging: "",
      businessType: "Furniture Retailer / Chain",
      annualContainers: "5–15 containers / year",
      categories: ["Sofa (Recliners / Sofabed / 321 & Corners)", "Dining (Dining Table & Chairs)"],
      notes: ""
    },

    // OTP Sign-In Modal
    otpStep: 1,
    otpEmail: "buying@pacifichome.example",
    otpCode: ""
  };

  // Safe HTML escaping
  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    return (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.en[key] || key;
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || "";
  }

  function isTrade() {
    return state.mode === "trade";
  }

  function getProduct(id) {
    return DATA.products.find(p => p.id === id) || DATA.products[0];
  }

  function getUnitPrice(p, qty) {
    if (!p.bands || !p.bands.length) return p.tier2Price;
    let price = p.bands[0].price;
    for (const b of p.bands) {
      if (qty >= b.min) price = b.price;
    }
    return price;
  }

  function getQuoteStats() {
    let totalCbm = 0;
    let totalUsd = 0;
    let totalUnits = 0;
    const ports = new Set();
    const moqIssues = [];

    for (const item of state.quote) {
      const p = getProduct(item.productId);
      const unitPrice = getUnitPrice(p, item.qty);
      totalCbm += p.cbm * item.qty;
      totalUsd += unitPrice * item.qty;
      totalUnits += item.qty;
      ports.add(p.port);
      if (item.qty < p.moq) {
        moqIssues.push({ sku: p.sku, qty: item.qty, moq: p.moq });
      }
    }
    const fillPct = Math.min(100, Math.round((totalCbm / CBM_40HQ) * 100));
    return {
      totalCbm,
      totalUsd,
      totalUnits,
      ports: Array.from(ports),
      isMultiPort: ports.size > 1,
      moqIssues,
      fillPct,
      overCapacity: totalCbm > CBM_40HQ
    };
  }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  // Navigation
  function navigate(route, opts) {
    opts = opts || {};
    state.route = route;
    state.mobileMenuOpen = false;
    if (opts.cat) state.filterCat = opts.cat;
    if (opts.productId) state.selectedProductId = opts.productId;
    if (route === "portal" && !isTrade()) {
      openOtpModal();
      return;
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMode(newMode) {
    state.mode = newMode;
    if (!isTrade() && (state.route === "portal" || state.route === "product")) {
      state.route = "collections";
    }
    renderAll();
    const labelMap = {
      "public-a": t("modeA"),
      "public-b": t("modeB"),
      "public-c": t("modeC"),
      "trade": t("modeTrade")
    };
    showToast("View switched: " + labelMap[newMode]);
  }

  // Header & Demo Bar
  function renderDemoBar() {
    const bar = document.getElementById("demoBar");
    const restore = document.getElementById("restoreDemoBtn");
    bar.classList.toggle("hidden", state.demoBarHidden);
    restore.classList.toggle("visible", state.demoBarHidden);
    restore.textContent = t("showDemo");
    document.getElementById("demoLabelText").textContent = t("demoLabel");
    document.getElementById("hideDemoBtn").textContent = t("hideDemo");

    const modes = [
      { id: "public-a", label: t("modeA"), cls: "" },
      { id: "public-b", label: t("modeB"), cls: "" },
      { id: "public-c", label: t("modeC"), cls: "" },
      { id: "trade", label: t("modeTrade"), cls: "trade-pill" }
    ];
    document.getElementById("modePills").innerHTML = modes.map(m =>
      `<button type="button" class="mode-pill ${m.cls} ${state.mode === m.id ? "active" : ""}" data-mode="${m.id}">${esc(m.label)}</button>`
    ).join("");
  }

  function renderHeader() {
    const navItems = [
      { route: "home", label: t("navHome") },
      { route: "collections", label: isTrade() ? t("navCatalogue") : t("navCollections") },
      { route: "showroom", label: t("navShowroom") },
      { route: "factory", label: t("navFactory") },
      { route: "about", label: t("navAbout") },
      { route: "contact", label: t("navContact") }
    ];
    if (isTrade()) {
      navItems.push({ route: "portal", label: t("navPortal") });
    }

    const navHtml = navItems.map(item =>
      `<button type="button" class="nav-link ${state.route === item.route ? "active" : ""}" data-route="${item.route}">${esc(item.label)}</button>`
    ).join("");

    document.getElementById("desktopNav").innerHTML = navHtml;
    const mob = document.getElementById("mobileNav");
    mob.innerHTML = navHtml;
    mob.classList.toggle("open", state.mobileMenuOpen);
    document.getElementById("mobileMenuBtn").setAttribute("aria-expanded", String(state.mobileMenuOpen));

    // Language toggle: EN / 繁中 / 简中 (aligned with Claude v2!)
    const langs = [
      { id: "en", label: "EN" },
      { id: "zh-Hant", label: "繁中" },
      { id: "zh-Hans", label: "简中" }
    ];
    document.getElementById("langSwitch").innerHTML = langs.map(l =>
      `<button type="button" class="lang-btn ${state.lang === l.id ? "active" : ""}" data-lang="${l.id}">${l.label}</button>`
    ).join("");

    const ctas = document.getElementById("headerCtas");
    if (isTrade()) {
      ctas.innerHTML = `
        <button type="button" class="btn btn-sage btn-sm quote-btn" id="openQuoteHeaderBtn">
          ${esc(t("btnQuote"))} <span class="quote-badge">${state.quote.length}</span>
        </button>
      `;
    } else {
      ctas.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" id="openOtpHeaderBtn">${esc(t("btnSignIn"))}</button>
        <button type="button" class="btn btn-primary btn-sm" data-route="apply">${esc(t("btnApply"))}</button>
      `;
    }

    // Mode context strip
    const bannerMap = {
      "public-a": { badge: "PUBLIC · OPTION A", cls: "badge-terracotta", text: t("modeBannerA") },
      "public-b": { badge: "PUBLIC · OPTION B", cls: "badge-warm", text: t("modeBannerB") },
      "public-c": { badge: "PUBLIC · OPTION C", cls: "badge-dark", text: t("modeBannerC") },
      "trade": { badge: "TRADE TIER 2", cls: "badge-sage", text: t("modeBannerTrade") }
    };
    const b = bannerMap[state.mode];
    const bannerEl = document.getElementById("modeBanner");
    if (state.demoBarHidden) {
      bannerEl.style.display = "none";
    } else {
      bannerEl.style.display = "block";
      bannerEl.innerHTML = `
        <div class="container mode-context-inner">
          <div class="mode-context-text">
            <span class="badge ${b.cls}">${esc(b.badge)}</span>
            <span>${esc(b.text)}</span>
          </div>
          ${!isTrade()
            ? `<button type="button" class="btn btn-outline btn-sm" data-mode="trade">Preview Trade View →</button>`
            : `<button type="button" class="btn btn-outline btn-sm" data-mode="public-a">Switch to Public View</button>`}
        </div>
      `;
    }
  }

  // Shared Unlock Conversion Band (Victor's core public conversion engine)
  function renderUnlockSection() {
    const items = t("unlockItems");
    return `
      <section class="section-tight">
        <div class="container">
          <div class="unlock-box">
            <div>
              <div class="eyebrow eyebrow-light">${esc(t("unlockEyebrow"))}</div>
              <h2 style="color:#FFF;margin-bottom:12px;">${esc(t("unlockTitle"))}</h2>
              <p style="color:var(--ink-light-muted);">${esc(t("unlockSub"))}</p>
              <ul class="unlock-list">
                ${items.map(it => `<li><span class="unlock-check" aria-hidden="true">✓</span><span>${esc(it)}</span></li>`).join("")}
              </ul>
            </div>
            <div class="unlock-side">
              <span class="badge badge-sage" style="margin-bottom:12px;">Zero Competitor Scraping</span>
              <h3 style="color:#FFF;margin-bottom:8px;">Ready to source with U2 Living?</h3>
              <p class="small" style="color:var(--ink-light-muted);margin-bottom:18px;">${esc(t("unlockApproval"))}</p>
              <div style="display:flex;flex-direction:column;gap:10px;">
                <button type="button" class="btn btn-primary btn-lg" data-route="apply">${esc(t("unlockCta"))} →</button>
                <button type="button" class="btn btn-ghost-light" id="unlockOtpBtn">${esc(t("unlockSignIn"))}</button>
              </div>
              <p class="xs" style="color:#AFA496;margin-top:12px;">Secured via 6-digit email OTP · No public pricing leaks · Dedicated HK trade desk</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // Render Public Showcase Grid (respects Option A / Option B / Option C strictly!)
  function renderPublicShowcaseCards(limit) {
    if (state.mode === "public-a") {
      const list = limit ? DATA.publicCollectionsA.slice(0, limit) : DATA.publicCollectionsA;
      return `
        <div class="grid-3">
          ${list.map(c => `
            <article class="card card-interactive showcase-card">
              <div class="img-frame">
                <img src="${esc(c.img)}" alt="${esc(loc(c.series))}" loading="lazy">
              </div>
              <div class="card-body">
                <div class="eyebrow" style="margin-bottom:4px;">${esc(loc(c.division))}</div>
                <h3 style="margin-bottom:6px;">${esc(loc(c.series))}</h3>
                <p class="small muted">${esc(loc(c.note))}</p>
                <div class="lock-strip">
                  <span>🔒 ${esc(t("lockedCta"))}</span>
                </div>
                <div style="margin-top:12px;">
                  <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-route="apply">${esc(t("btnApply"))} →</button>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    if (state.mode === "public-b") {
      const list = limit ? DATA.publicMoodsB.slice(0, limit) : DATA.publicMoodsB;
      return `
        <div class="grid-3">
          ${list.map(m => `
            <article class="card card-interactive showcase-card-mood">
              <div class="img-frame">
                <img src="${esc(m.img)}" alt="${esc(loc(m.title))}" loading="lazy">
              </div>
              <div class="card-body">
                <span class="badge badge-warm" style="margin-bottom:8px;">Room Installation</span>
                <h3 style="margin-bottom:6px;">${esc(loc(m.title))}</h3>
                <p class="small muted">${esc(loc(m.context))}</p>
                <div class="lock-strip">
                  <span>🔒 Individual collections &amp; specs trade-only</span>
                  <button type="button" class="btn btn-outline btn-sm" data-route="apply">Apply →</button>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    // Option C: Editorial Craft & Atmosphere (dark luxury framing + tight detail crop, NO blurry photos)
    const list = limit ? DATA.publicEditorialC.slice(0, limit) : DATA.publicEditorialC;
    return `
      <div class="grid-3">
        ${list.map(e => `
          <article class="card card-interactive showcase-card-editorial">
            <div class="img-frame">
              <img src="${esc(e.img)}" alt="${esc(loc(e.title))}" class="crop-editorial-detail ${e.cropClass || ""}" loading="lazy">
              <div class="editorial-vignette"></div>
              <span class="editorial-caption-tag">${esc(loc(e.tag))}</span>
            </div>
            <div class="card-body">
              <h3 style="color:#FFF;margin-bottom:6px;">${esc(loc(e.title))}</h3>
              <p class="small" style="color:var(--ink-light-muted);">${esc(loc(e.caption))}</p>
              <div class="lock-strip">
                <span>🔒 Full silhouettes &amp; SKUs behind trade login</span>
                <button type="button" class="btn btn-ghost-light btn-sm" data-route="apply">Apply</button>
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  // HOME PAGE (Swipable 5-Slide Carousel + 4-Stat Band + 4 Categories + Mode-Specific Showcase + Unlock Box + Testimonials + FAQ)
  function renderHome() {
    const slides = DATA.heroSlides;
    const isEditorial = state.mode === "public-c";

    const sectionTitleMap = {
      "public-a": { eyebrow: "Option A · Collection Series Preview", title: "Signature Collection Series", sub: "Collection-level atmosphere only — zero SKU numbers, feature lists, materials, dimensions, or pricing exposed publicly." },
      "public-b": { eyebrow: "Option B · Styled Room Installations", title: "Curated Market Installations", sub: "Multi-piece room scenes showing aesthetic and market fit without isolating individual product lines." },
      "public-c": { eyebrow: "Option C · Craftsmanship & Editorial Atmosphere", title: "Material Discipline & Export Craft", sub: "Moody architectural framing and close-up craftsmanship signals — deliberate luxury presentation without exposing full designs." },
      "trade": { eyebrow: "Tier 2 Trade Highlights", title: "Featured Export-Ready SKUs", sub: "Direct access to FOB Shenzhen & FOB Ningbo container economics, MOQ tiers, and draft quote builder." }
    };
    const st = sectionTitleMap[state.mode];

    return `
      <!-- Swipable Hero Carousel Banner -->
      <section class="hero-carousel" id="heroCarousel" aria-roledescription="carousel" aria-label="Featured U2 Living Collections">
        <div class="carousel-track" id="carouselTrack" style="transform:translateX(-${state.slideIndex * 100}%);">
          ${slides.map((s, idx) => `
            <div class="carousel-slide ${isEditorial ? "editorial-mood" : ""}" aria-hidden="${idx !== state.slideIndex}">
              <img src="${esc(s.img)}" alt="${esc(loc(s.title))}" ${idx === 0 ? "" : 'loading="lazy"'}>
              <div class="carousel-scrim"></div>
              <div class="carousel-content">
                <div class="container">
                  <div class="carousel-copy">
                    <div class="eyebrow eyebrow-light">${esc(loc(s.eyebrow))}</div>
                    <h1>${esc(loc(s.title))}</h1>
                    <p>${esc(loc(s.body))}</p>
                    <div class="carousel-ctas">
                      <button type="button" class="btn btn-primary btn-lg" ${s.cta1.route ? `data-route="${s.cta1.route}"` : ""} ${s.cta1.cat ? `data-cat="${s.cta1.cat}"` : ""}>${esc(loc(s.cta1.label))} →</button>
                      <button type="button" class="btn btn-ghost-light btn-lg" ${s.cta2.action ? `data-action="${s.cta2.action}"` : `data-route="${s.cta2.route}"`}>${esc(loc(s.cta2.label))}</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="carousel-controls">
          <div class="carousel-controls-inner">
            <div class="carousel-dots" id="carouselDots" role="tablist" aria-label="Choose hero slide">
              ${slides.map((s, i) => `<button type="button" class="carousel-dot ${i === state.slideIndex ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}: ${esc(loc(s.eyebrow))}"></button>`).join("")}
            </div>
            <div class="carousel-arrows">
              <span class="carousel-swipe-hint">${esc(t("swipeHint"))}</span>
              <button type="button" class="carousel-arrow" id="carouselPauseBtn" aria-label="${state.carouselPaused ? "Play carousel" : "Pause carousel"}">${state.carouselPaused ? "▶" : "❚❚"}</button>
              <button type="button" class="carousel-arrow" id="carouselPrevBtn" aria-label="Previous slide">‹</button>
              <button type="button" class="carousel-arrow" id="carouselNextBtn" aria-label="Next slide">›</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 4-Stat Trust Band -->
      <section class="stats-band" aria-label="Key trade credentials">
        <div class="container stats-grid">
          ${t("stats").map(stItem => `
            <div class="stat-item">
              <div class="stat-num">${esc(stItem.num)}</div>
              <div class="stat-label">${esc(stItem.label)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- 4 Core Category Tiles -->
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow">${esc(t("catEyebrow"))}</div>
              <h2>${esc(t("catHeading"))}</h2>
              <p class="muted" style="margin-top:8px;">${esc(isTrade() ? t("catSubTrade") : t("catSubPublic"))}</p>
            </div>
            <button type="button" class="btn btn-outline" data-route="collections">${esc(isTrade() ? "Open Full Trade Catalogue" : "View Public Showcase")} →</button>
          </div>
          <div class="grid-4">
            ${DATA.categories.map(cat => `
              <button type="button" class="cat-tile" data-route="collections" data-cat="${cat.id}">
                <img src="${esc(cat.img)}" alt="${esc(loc(cat.name))}" class="${isEditorial ? "crop-editorial-detail" : ""}" loading="lazy">
                <div class="cat-tile-overlay">
                  <div class="cat-tile-meta">${isTrade() ? esc(cat.tradeCount) : "Export Division"}</div>
                  <h3>${esc(loc(cat.name))}</h3>
                  <p>${esc(loc(cat.publicDesc))}</p>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- Mode-Specific Showcase (Public Options A/B/C OR Trade Featured SKUs) -->
      <section class="section ${isEditorial ? "section-dark" : "section-warm"}">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow ${isEditorial ? "eyebrow-light" : ""}">${esc(st.eyebrow)}</div>
              <h2 style="${isEditorial ? "color:#FFF;" : ""}">${esc(st.title)}</h2>
              <p style="margin-top:8px;color:${isEditorial ? "var(--ink-light-muted)" : "var(--ink-muted)"};">${esc(st.sub)}</p>
            </div>
            ${!isTrade() ? `
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm ${state.mode === "public-a" ? "btn-primary" : "btn-outline"}" style="${isEditorial && state.mode !== "public-a" ? "color:#FFF;border-color:#5A5248;" : ""}" data-mode="public-a">Option A</button>
                <button type="button" class="btn btn-sm ${state.mode === "public-b" ? "btn-primary" : "btn-outline"}" style="${isEditorial && state.mode !== "public-b" ? "color:#FFF;border-color:#5A5248;" : ""}" data-mode="public-b">Option B</button>
                <button type="button" class="btn btn-sm ${state.mode === "public-c" ? "btn-primary" : "btn-outline"}" data-mode="public-c">Option C</button>
              </div>
            ` : `<button type="button" class="btn btn-sage" data-route="collections">Browse All 15 Trade SKUs →</button>`}
          </div>

          ${isTrade()
            ? `<div class="grid-3">${DATA.products.slice(0, 6).map(renderTradeProductCard).join("")}</div>`
            : renderPublicShowcaseCards(6)}
        </div>
      </section>

      <!-- Approved Trade Members Unlock Box (Public only) -->
      ${!isTrade() ? renderUnlockSection() : ""}

      <!-- Self-Serve 3D Showroom Teaser Strip -->
      <section class="section">
        <div class="container">
          <div class="card teaser-split">
            <div class="img-frame" style="height:100%;min-height:310px;">
              <img src="assets/showroom-recliners-4.webp" alt="U2 Living 3D Virtual Showroom preview" loading="lazy">
            </div>
            <div class="card-body" style="padding:36px;">
              <div class="eyebrow">${esc(t("showroomEyebrow"))}</div>
              <h2 style="margin-bottom:12px;">${esc(t("showroomTitle"))}</h2>
              <p class="muted">${esc(isTrade() ? t("showroomSubTrade") : t("showroomSubPublic"))}</p>
              <p class="xs muted" style="margin-top:8px;">Note: 24/7 self-serve 3D Matterport walkthrough (no live video scheduling required).</p>
              <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-dark" data-route="showroom">Enter 3D Showroom Preview →</button>
                <button type="button" class="btn btn-outline" data-route="factory">Factory &amp; QC Story</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Qualitative Buyer Testimonials -->
      <section class="section section-warm">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow">${esc(t("testimonialsEyebrow"))}</div>
              <h2>${esc(t("testimonialsTitle"))}</h2>
            </div>
          </div>
          <div class="grid-3">
            ${DATA.testimonials.map(tm => `
              <div class="card">
                <div class="card-body">
                  <p style="font-family:var(--font-serif);font-size:1.05rem;line-height:1.55;margin-bottom:16px;">“${esc(tm.quote)}”</p>
                  <div style="font-weight:700;font-size:0.88rem;">${esc(tm.author)}</div>
                  <div class="xs muted">${esc(tm.market)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- Prospective Buyer FAQ -->
      <section class="section">
        <div class="container" style="max-width:880px;">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow">${esc(t("faqEyebrow"))}</div>
              <h2>${esc(t("faqTitle"))}</h2>
            </div>
          </div>
          <div class="faq-list">
            ${DATA.faqs.map((f, idx) => `
              <div class="faq-item ${state.openFaqIdx === idx ? "open" : ""}">
                <button type="button" class="faq-q" data-faq="${idx}" aria-expanded="${state.openFaqIdx === idx}">
                  <span>${esc(f.q)}</span>
                  <span>${state.openFaqIdx === idx ? "−" : "+"}</span>
                </button>
                <div class="faq-a">${esc(f.a)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  // Trade Product Card (ONLY rendered when state.mode === "trade")
  function renderTradeProductCard(p) {
    const isSaved = state.savedIds.includes(p.id);
    const portCls = p.port === "FOB Shenzhen" ? "badge-sz" : "badge-nb";
    return `
      <article class="card card-interactive product-card">
        <div class="img-frame">
          <img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="product-card-top">
            <span class="sku-code">${esc(p.sku)}</span>
            <span class="badge ${portCls}">${esc(p.port)}</span>
          </div>
          <h3 style="margin-bottom:6px;">${esc(p.name)}</h3>
          <p class="xs muted">${esc(p.tagline)}</p>
          <div class="spec-pills">
            <span class="spec-pill">CBM ${p.cbm}</span>
            <span class="spec-pill">40HQ: ${p.load40hq}</span>
            <span class="spec-pill">MOQ ${p.moq}</span>
            <span class="spec-pill">${esc(p.leadTime)}</span>
          </div>
          <div class="price-row">
            <div>
              <div class="xs muted">Tier 2 FOB</div>
              <div class="price-val">$${p.tier2Price}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" data-save="${p.id}" aria-label="Save ${esc(p.name)}">${isSaved ? "★" : "☆"}</button>
              <button type="button" class="btn btn-outline btn-sm" data-route="product" data-product="${p.id}">Specs</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-quote="${p.id}">+ Quote</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // COLLECTIONS / TRADE CATALOGUE PAGE
  function renderCollections() {
    if (!isTrade()) {
      const isEditorial = state.mode === "public-c";
      return `
        <section class="section ${isEditorial ? "section-dark" : ""}">
          <div class="container">
            <div class="section-head">
              <div class="section-head-copy">
                <div class="eyebrow ${isEditorial ? "eyebrow-light" : ""}">Public Showcase · Zero Competitor Leaks</div>
                <h1 style="font-size:clamp(1.9rem,3.4vw,2.6rem);${isEditorial ? "color:#FFF;" : ""}">
                  ${state.mode === "public-a" ? "Collection Series Showcase (Option A)" : state.mode === "public-b" ? "Room Installations & Atmosphere (Option B)" : "Editorial Craft & Materiality (Option C)"}
                </h1>
                <p style="margin-top:10px;color:${isEditorial ? "var(--ink-light-muted)" : "var(--ink-muted)"};">
                  Phase 1 public view intentionally removes filter sidebars, SKU numbers, dimensions, fabric counts, CBM loading ratios, and FOB pricing. Compare all three public options below.
                </p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm ${state.mode === "public-a" ? "btn-primary" : "btn-outline"}" style="${isEditorial && state.mode !== "public-a" ? "color:#FFF;border-color:#5A5248;" : ""}" data-mode="public-a">Option A · Series</button>
                <button type="button" class="btn btn-sm ${state.mode === "public-b" ? "btn-primary" : "btn-outline"}" style="${isEditorial && state.mode !== "public-b" ? "color:#FFF;border-color:#5A5248;" : ""}" data-mode="public-b">Option B · Moods</button>
                <button type="button" class="btn btn-sm ${state.mode === "public-c" ? "btn-primary" : "btn-outline"}" data-mode="public-c">Option C · Craft</button>
              </div>
            </div>
            ${renderPublicShowcaseCards()}
          </div>
        </section>
        ${renderUnlockSection()}
      `;
    }

    // Trade Catalogue with Filter Sidebar (Victor's official 4-category + sub-category tree!)
    const cats = [
      { id: "all", label: "All Categories (15)" },
      { id: "living", label: "Sofa · Recliners / Sofabed / 321 (7)" },
      { id: "bedroom", label: "Bed · Upholstered Beds & Mattress (2)" },
      { id: "dining", label: "Dining · Tables & Chairs (3)" },
      { id: "outdoor", label: "U2 Outdoor · Lounge / Balcony / Pods (3)" }
    ];
    const ports = ["all", "FOB Shenzhen", "FOB Ningbo"];

    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:24px;">
            <div>
              <div class="eyebrow">Tier 2 Approved Catalogue · Phase 2</div>
              <h1 style="font-size:clamp(1.8rem,3vw,2.4rem);">Trade Product Catalogue</h1>
              <p class="small muted" id="tradeCountLabel" style="margin-top:6px;"></p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <span class="badge badge-sz">FOB Shenzhen (Dongguan)</span>
              <span class="badge badge-nb">FOB Ningbo (Haining)</span>
            </div>
          </div>

          <div class="catalogue-layout">
            <aside class="filter-panel" aria-label="Catalogue filters">
              <div class="filter-group">
                <label class="filter-label" for="catSearchInput">Search SKU or Name</label>
                <input id="catSearchInput" class="input" type="search" placeholder="e.g. BONO-306, Mari, PTXD..." value="${esc(state.searchQuery)}">
              </div>
              <div class="filter-group">
                <span class="filter-label">Category</span>
                <div class="filter-chips">
                  ${cats.map(c => `<button type="button" class="filter-chip ${state.filterCat === c.id ? "active" : ""}" data-filter-cat="${c.id}"><span>${esc(c.label)}</span></button>`).join("")}
                </div>
              </div>
              <div class="filter-group">
                <span class="filter-label">FOB Loading Port</span>
                <div class="filter-chips">
                  ${ports.map(pt => `<button type="button" class="filter-chip ${state.filterPort === pt ? "active" : ""}" data-filter-port="${esc(pt)}"><span>${pt === "all" ? "All Ports (Shenzhen & Ningbo)" : esc(pt)}</span></button>`).join("")}
                </div>
                <p class="xs muted" style="margin-top:10px;">Tip: Dongguan (Shenzhen) and Haining (Ningbo) are ~1,300 km apart. Filter by one port for clean single-container consolidation.</p>
              </div>
            </aside>

            <div id="tradeGridWrap"></div>
          </div>
        </div>
      </section>
    `;
  }

  function updateTradeGrid() {
    const wrap = document.getElementById("tradeGridWrap");
    const countEl = document.getElementById("tradeCountLabel");
    if (!wrap) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = DATA.products.filter(p => {
      if (state.filterCat !== "all" && p.category !== state.filterCat) return false;
      if (state.filterPort !== "all" && p.port !== state.filterPort) return false;
      if (q && !(p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q))) return false;
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${DATA.products.length} gated trade SKUs · Prices strictly server-gated per buyer tier`;
    }

    if (!filtered.length) {
      wrap.innerHTML = `<div class="card"><div class="card-body"><p class="muted">No SKUs match your current filters. Clear search or switch loading ports.</p></div></div>`;
      return;
    }
    wrap.innerHTML = `<div class="grid-3">${filtered.map(renderTradeProductCard).join("")}</div>`;
  }

  // PRODUCT DETAIL PAGE (Trade Only)
  function renderProductDetail() {
    const p = getProduct(state.selectedProductId);
    const portCls = p.port === "FOB Shenzhen" ? "badge-sz" : "badge-nb";
    const initQty = p.moq;

    return `
      <section class="section-tight">
        <div class="container">
          <button type="button" class="btn btn-outline btn-sm" data-route="collections" style="margin-bottom:20px;">← Back to Trade Catalogue</button>

          <div class="pdp-grid">
            <div>
              <div class="img-frame pdp-hero-img">
                <img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}">
              </div>
              <div class="alert-box alert-info" style="margin-top:16px;">
                <span>🔐</span>
                <div>
                  <strong>Protected Spec Sheet Asset:</strong> Technical spec sheet PDFs and compliance certificates for <code>${esc(p.sku)}</code> are served via <strong>private Supabase Storage short-lived signed URLs</strong> (never public CDN links).
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-body" style="padding:26px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                  <span class="sku-code">${esc(p.sku)} · HS ${esc(p.hsCode)}</span>
                  <span class="badge ${portCls}">${esc(p.port)} (${esc(p.hub)})</span>
                </div>
                <h1 style="font-size:1.85rem;margin-bottom:8px;">${esc(p.name)}</h1>
                <p class="small muted">${esc(p.tagline)}</p>

                <div class="tier-bands" aria-label="Tier 2 quantity price bands">
                  ${p.bands.map((b, i) => `
                    <div class="tier-band ${i === 1 ? "active" : ""}">
                      <div class="tier-band-qty">${esc(b.range)}</div>
                      <div class="tier-band-price">$${b.price}</div>
                    </div>
                  `).join("")}
                </div>

                <table class="spec-table">
                  <tr><th>Overall Dimensions</th><td>${esc(p.dims)}</td></tr>
                  <tr><th>Carton Packing</th><td>${esc(p.carton)}</td></tr>
                  <tr><th>Volume / Unit</th><td>${p.cbm} CBM</td></tr>
                  <tr><th>Container Loading</th><td>40HQ: ${p.load40hq} · 20GP: ${p.load20gp}</td></tr>
                  <tr><th>Minimum Order (MOQ)</th><td>${p.moq} units</td></tr>
                  <tr><th>FOB Loading Port</th><td>${esc(p.port)} (${esc(p.hub)} factory hub)</td></tr>
                  <tr><th>Standard Lead Time</th><td>${esc(p.leadTime)}</td></tr>
                  <tr><th>Compliance Certs</th><td>${esc(p.certs.join(" · "))}</td></tr>
                </table>

                <div class="field">
                  <label for="pdpSwatchSelect">Finish / Fabric Swatch</label>
                  <select id="pdpSwatchSelect" class="select">
                    ${p.swatches.map(sw => `<option value="${esc(sw)}">${esc(sw)}</option>`).join("")}
                  </select>
                </div>

                <div class="cbm-box">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                    <label for="pdpQtyInput" style="font-size:0.84rem;font-weight:700;">Live 40HQ Yield Estimator (68 CBM)</label>
                    <input id="pdpQtyInput" type="number" min="1" step="5" value="${initQty}" class="input" style="width:96px;text-align:center;" data-pdp-id="${p.id}">
                  </div>
                  <div id="pdpCalcOutput"></div>
                </div>

                <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-lg" style="flex:1;" id="pdpAddBtn" data-pdp-id="${p.id}">Add to Draft Quote</button>
                  <button type="button" class="btn btn-outline" id="pdpSampleBtn" data-pdp-id="${p.id}">Request Swatch / Sample</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function updatePdpCalc() {
    const input = document.getElementById("pdpQtyInput");
    const out = document.getElementById("pdpCalcOutput");
    if (!input || !out) return;
    const p = getProduct(input.dataset.pdpId);
    const qty = Math.max(1, parseInt(input.value, 10) || 1);
    const cbm = qty * p.cbm;
    const pct = Math.min(100, Math.round((cbm / CBM_40HQ) * 100));
    const unitPrice = getUnitPrice(p, qty);
    const total = unitPrice * qty;
    const belowMoq = qty < p.moq;

    out.innerHTML = `
      <div class="cbm-bar-track"><div class="cbm-bar-fill ${cbm > CBM_40HQ ? "over" : ""}" style="width:${pct}%"></div></div>
      <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
        <span><strong>${cbm.toFixed(2)} CBM</strong> (${pct}% of 1× 40HQ)</span>
        <span><strong>$${total.toLocaleString()}</strong> ($${unitPrice}/unit)</span>
      </div>
      ${belowMoq ? `<div class="xs" style="color:var(--amber);margin-top:6px;font-weight:600;">⚠ Below SKU MOQ (${p.moq} units) — mixed-container exception requires HK desk confirmation.</div>` : ""}
    `;
  }

  // 3D VIRTUAL SHOWROOM (Phase 3 Self-Serve Matterport Concept — NO Live Video Tour wording!)
  function renderShowroom() {
    const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
    const hs = room.hotspots[state.showroomHotspotIdx] || room.hotspots[0];
    const prod = getProduct(hs.productId);

    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:22px;">
            <div class="section-head-copy">
              <div class="eyebrow">${esc(t("showroomEyebrow"))}</div>
              <h1 style="font-size:clamp(1.8rem,3.2vw,2.5rem);">${esc(t("showroomTitle"))}</h1>
              <p class="muted" style="margin-top:8px;">${esc(isTrade() ? t("showroomSubTrade") : t("showroomSubPublic"))}</p>
            </div>
            <span class="badge badge-warm">Self-Serve 3D Matterport · No Live Video Scheduling</span>
          </div>

          <div class="showroom-tabs" role="tablist">
            ${DATA.showroomRooms.map((r, i) => `
              <button type="button" class="showroom-tab ${i === state.showroomRoomIdx ? "active" : ""}" data-room="${i}">
                ${esc(loc(r.name))}
              </button>
            `).join("")}
          </div>

          <div class="showroom-wrap">
            <div class="showroom-stage">
              <img src="${esc(room.img)}" alt="${esc(loc(room.name))}">
              ${room.hotspots.map((h, i) => `
                <button type="button" class="hotspot ${i === state.showroomHotspotIdx ? "active" : ""}"
                  style="left:${h.x}%;top:${h.y}%;" data-hotspot="${i}"
                  aria-label="Inspect hotspot ${i + 1}">
                  ${i + 1}
                </button>
              `).join("")}
            </div>

            <div class="showroom-panel">
              ${isTrade() ? `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="sku-code">${esc(prod.sku)}</span>
                  <span class="badge ${prod.port === "FOB Shenzhen" ? "badge-sz" : "badge-nb"}">${esc(prod.port)}</span>
                </div>
                <div class="img-frame" style="border-radius:8px;aspect-ratio:16/10;margin-bottom:14px;">
                  <img src="${esc(prod.img)}" alt="${esc(prod.name)}" class="${prod.cropClass || ""}">
                </div>
                <h3 style="margin-bottom:6px;">${esc(prod.name)}</h3>
                <p class="xs muted">${esc(prod.tagline)}</p>
                <div class="spec-pills">
                  <span class="spec-pill">CBM ${prod.cbm}</span>
                  <span class="spec-pill">40HQ: ${prod.load40hq}</span>
                  <span class="spec-pill">MOQ ${prod.moq}</span>
                </div>
                <div class="price-row">
                  <div><div class="xs muted">Tier 2 FOB</div><div class="price-val">$${prod.tier2Price}</div></div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="btn btn-outline btn-sm" data-route="product" data-product="${prod.id}">Full Specs</button>
                    <button type="button" class="btn btn-primary btn-sm" data-add-quote="${prod.id}">+ Quote</button>
                  </div>
                </div>
              ` : `
                <span class="badge badge-terracotta" style="margin-bottom:10px;">Showroom Hotspot #${state.showroomHotspotIdx + 1}</span>
                <h3 style="margin-bottom:8px;">${esc(hs.publicSeries)}</h3>
                <p class="small muted">Part of U2 Living's curated export division. In public preview mode, individual model codes, dimensions, container loading ratios, and FOB prices remain protected.</p>
                <div class="alert-box alert-info" style="margin-top:14px;">
                  <span>🔒</span>
                  <div>Approve your trade account to unlock full hotspot specifications, signed spec sheets, and direct 40HQ container quoting inside the 3D tour.</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px;">
                  <button type="button" class="btn btn-primary" data-route="apply">${esc(t("btnApply"))} →</button>
                  <button type="button" class="btn btn-outline" data-action="openOtp">${esc(t("btnSignIn"))}</button>
                </div>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // FACTORY & QC PAGE (High-trust conversion engine — NO street addresses publicly!)
  function renderFactory() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow">Manufacturing &amp; Quality Assurance</div>
              <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem);">Audited Manufacturing Across Dongguan &amp; Haining.</h1>
              <p class="muted" style="margin-top:10px;">Managed from Hong Kong for over 30 years. Every container follows a documented 4-stage inspection workflow before port gate-in — protecting your retail floor from arrival defects.</p>
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:36px;">
            <div class="card">
              <div class="card-body" style="padding:28px;">
                <span class="badge badge-sz" style="margin-bottom:10px;">South China Hub · FOB Shenzhen</span>
                <h3 style="margin-bottom:8px;">Dongguan Indoor Manufacturing Network</h3>
                <p class="small muted">Dedicated production lines for motion seating, sleeper sectionals, sintered-stone dining ensembles, and U2 Italia flat-pack bedroom suites. Consolidates smoothly via Shenzhen / Yantian port.</p>
                <p class="xs muted" style="margin-top:10px;">Note: Exact factory addresses and audit schedules are shared privately with approved trade partners.</p>
              </div>
            </div>
            <div class="card">
              <div class="card-body" style="padding:28px;">
                <span class="badge badge-nb" style="margin-bottom:10px;">East China Hub · FOB Ningbo</span>
                <h3 style="margin-bottom:8px;">Haining Outdoor &amp; Specialty Hub</h3>
                <p class="small muted">Specialized UV-stabilized PE rattan weaving, recycled HDPE coastal furniture, and powder-coated outdoor frames shipping directly through Ningbo / Shanghai port.</p>
                <p class="xs muted" style="margin-top:10px;">Tip: Mixing Dongguan and Haining items requires two port shipments or inland consolidation — flagged automatically in our Trade Quote Builder.</p>
              </div>
            </div>
          </div>

          <div class="grid-4">
            <div class="card"><div class="card-body"><div class="eyebrow">Stage 01</div><h3>Incoming Materials</h3><p class="small muted" style="margin-top:6px;">FSC timber moisture verification, REACH chemical compliance, and foam density checks.</p></div></div>
            <div class="card"><div class="card-body"><div class="eyebrow">Stage 02</div><h3>In-Line Frame &amp; Mechanism</h3><p class="small muted" style="margin-top:6px;">Cycle testing on recliner mechanisms, weld integrity on outdoor frames, and stitching alignment.</p></div></div>
            <div class="card"><div class="card-body"><div class="eyebrow">Stage 03</div><h3>Pre-Shipment AQL &amp; Drop Test</h3><p class="small muted" style="margin-top:6px;">Export carton drop tests, moisture barrier inspection, and third-party SGS / BV sign-off where required.</p></div></div>
            <div class="card"><div class="card-body"><div class="eyebrow">Stage 04</div><h3>Container Loading Supervision</h3><p class="small muted" style="margin-top:6px;">Photo-documented 40HQ loading sequence, seal verification, and clean customs packing lists.</p></div></div>
          </div>
        </div>
      </section>
      ${!isTrade() ? renderUnlockSection() : ""}
    `;
  }

  // ABOUT & SOURCING NOTES PAGE
  function renderAbout() {
    return `
      <section class="section">
        <div class="container">
          <div class="grid-2" style="align-items:center;margin-bottom:48px;">
            <div>
              <div class="eyebrow">Established 1997 · Hong Kong Export Heritage</div>
              <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem);margin-bottom:14px;">30 Years Bridging Asian Craftsmanship &amp; Global Retail Floors.</h1>
              <p class="muted">Founded in 1997, U2 Living serves over 600 active furniture retailers, importers, and hospitality groups across 70+ countries — spanning North &amp; South America, Europe, the Middle East, Asia, Africa, and Oceania across our proprietary <strong>bono</strong>, <strong>EUROLINE</strong>, <strong>U2 Dining</strong>, <strong>U2 Bedroom / SleepMaster</strong>, and <strong>U2 Outdoor</strong> lines.</p>
              <p class="muted">Guided by Integrity, Passion, Innovation, Service, Responsibility, and Honesty, U2 Living also gives back through community charity foundations supporting underprivileged children and school-building initiatives.</p>
            </div>
            <div class="img-frame" style="border-radius:var(--radius-lg);aspect-ratio:16/11;">
              <img src="assets/dining-mari.webp" alt="U2 Living curated dining installation" loading="lazy">
            </div>
          </div>

          <div class="eyebrow">Sourcing Notes</div>
          <h2 style="margin-bottom:22px;">Practical Guidance for Container Importers</h2>
          <div class="grid-3">
            <div class="card"><div class="card-body"><span class="badge badge-warm" style="margin-bottom:8px;">Container Strategy</span><h3>Planning Around Lunar New Year 2027</h3><p class="small muted" style="margin-top:8px;">With CNY falling on Saturday, 6 Feb 2027, factory lines typically pause ~Feb 1–16. Lock Spring 2027 bookings early to hold Q1 shipping slots.</p></div></div>
            <div class="card"><div class="card-body"><span class="badge badge-warm" style="margin-bottom:8px;">Logistics</span><h3>Shenzhen vs. Ningbo Port Consolidation</h3><p class="small muted" style="margin-top:8px;">Understanding why indoor lines (Dongguan) and outdoor lines (Haining) load at separate ports saves unexpected inland trucking surcharges.</p></div></div>
            <div class="card"><div class="card-body"><span class="badge badge-warm" style="margin-bottom:8px;">Compliance</span><h3>Preparing REACH, FSC &amp; SGS Paperwork</h3><p class="small muted" style="margin-top:8px;">Approved trade buyers download compliance certificates via protected signed links directly from the Phase 2 Trade Portal.</p></div></div>
          </div>
        </div>
      </section>
    `;
  }

  // CONTACT PAGE (HK Office + Regional Hubs + WhatsApp Business + WeCom QR — NO factory street addresses!)
  function renderContact() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-head-copy">
              <div class="eyebrow">Direct Trade Support</div>
              <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem);">Speak With Our Hong Kong Trade Desk</h1>
              <p class="muted" style="margin-top:8px;">Reach our export team by email, WhatsApp Business, or WeCom. Factory visits in Dongguan and Haining are arranged by appointment for verified trade accounts.</p>
            </div>
          </div>

          <div class="grid-3" style="margin-bottom:28px;">
            <div class="card"><div class="card-body">
              <div class="eyebrow">Headquarters &amp; Sales</div>
              <h3>Hong Kong &amp; Dongguan Desk</h3>
              <p class="small muted" style="margin-top:8px;">Direct commercial team for trade onboarding, container quoting, compliance documentation, and export scheduling.</p>
              <p class="small" style="margin-top:10px;"><strong>Email:</strong> Sales@u2living.com<br><strong>Phone:</strong> +86 769 27380293<br><strong>Hours:</strong> Mon–Fri, 09:00–18:00 HKT</p>
            </div></div>
            <div class="card"><div class="card-body">
              <div class="eyebrow">Instant Messaging</div>
              <h3>WhatsApp &amp; WeChat Official</h3>
              <div style="display:flex;gap:14px;align-items:center;margin-top:10px;">
                <img src="assets/u2-wechat-qr.png" alt="U2 Living Official WeChat QR" style="width:86px;height:86px;border-radius:8px;border:1px solid var(--border);flex-shrink:0;">
                <div>
                  <p class="small" style="margin-bottom:6px;"><strong>WhatsApp / WeChat:</strong><br>+86 13712436608</p>
                  <button type="button" class="btn btn-sage btn-sm" id="waClickBtn">Open WhatsApp</button>
                </div>
              </div>
            </div></div>
            <div class="card"><div class="card-body">
              <div class="eyebrow">Regional Network</div>
              <h3>Dongguan · Haining · Global</h3>
              <p class="small muted" style="margin-top:8px;">QC &amp; sample hubs in Dongguan (FOB Shenzhen) and Haining fabric/outdoor office (FOB Ningbo), serving 600+ partners across 70+ countries since 1997.</p>
              <p class="xs muted" style="margin-top:10px;">Showroom &amp; factory site addresses shared upon trade approval.</p>
            </div></div>
          </div>

          <div class="alert-box alert-info">
            <span>📅</span>
            <div><strong>CIFF Guangzhou Spring 2027 (Mar 18–21, 2027):</strong> Visiting the fair? Trade booth check-ins run on our dedicated fast-capture portal (<code>fair.u2living.com</code>) and sync directly to your Trade Account shortlist.</div>
          </div>
        </div>
      </section>
    `;
  }

  // 3-STEP TRADE APPLICATION (Phase 1 Accurate: NO file upload in Phase 1, NO "Save & Continue Later", persists checkboxes!)
  function renderApply() {
    if (state.applySubmitted) {
      return `
        <section class="section">
          <div class="container" style="max-width:740px;">
            <div class="card"><div class="card-body" style="padding:36px;text-align:center;">
              <span class="badge badge-sage" style="margin-bottom:12px;">Application Received</span>
              <h1 style="font-size:2rem;margin-bottom:10px;">Thank you, ${esc(state.apply.fullName || "Partner")}.</h1>
              <p class="muted">We have logged the trade registration for <strong>${esc(state.apply.company || "your company")}</strong> (${esc(state.apply.market)}). Our Hong Kong trade desk reviews applications manually within <strong>2–3 business days</strong>.</p>
              <div class="alert-box alert-sage" style="text-align:left;margin:20px 0;">
                <span>✓</span>
                <div><strong>Stakeholder Demo Shortcut:</strong> Want to see what happens once Victor approves this account? Click below to preview the Phase 2 Trade Portal greeted as <strong>${esc(state.apply.company || state.buyer.company)}</strong>.</div>
              </div>
              <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-sage btn-lg" id="demoApproveBtn">Simulate Approval → Enter Trade Portal</button>
                <button type="button" class="btn btn-outline" data-route="home">Return Home</button>
              </div>
            </div></div>
          </div>
        </section>
      `;
    }

    const a = state.apply;
    const catOptions = ["Sofa (Recliners / Sofabed / 321 & Corners)", "Bed (Upholstered Beds & Mattress)", "Dining (Dining Table & Chairs)", "U2 Outdoor (Lounge / Balcony / Dining / Pods)"];

    return `
      <section class="section-tight">
        <div class="container" style="max-width:780px;">
          <div class="eyebrow">Trade Account Registration · Phase 1</div>
          <h1 style="font-size:clamp(1.8rem,3.2vw,2.4rem);margin-bottom:8px;">Apply for Approved Trade Access</h1>
          <p class="muted" style="margin-bottom:24px;">Open to verified furniture retailers, distributors, importers, and hospitality procurement groups. Approval typically completes in 2–3 business days.</p>

          <div class="stepper" role="list">
            <div class="step-item ${state.applyStep === 1 ? "active" : state.applyStep > 1 ? "done" : ""}">1. Contact &amp; Company</div>
            <div class="step-item ${state.applyStep === 2 ? "active" : state.applyStep > 2 ? "done" : ""}">2. Sourcing Profile</div>
            <div class="step-item ${state.applyStep === 3 ? "active" : ""}">3. Review &amp; Submit</div>
          </div>

          <div class="card"><div class="card-body" style="padding:28px;">
            ${state.applyStep === 1 ? `
              <div class="form-grid">
                <div class="field">
                  <label for="appName">Full Name *</label>
                  <input id="appName" class="input" type="text" required placeholder="e.g. Elena Morales" value="${esc(a.fullName)}">
                </div>
                <div class="field">
                  <label for="appCompany">Company Name *</label>
                  <input id="appCompany" class="input" type="text" required placeholder="e.g. Pacific Home Retailers" value="${esc(a.company)}">
                </div>
                <div class="field">
                  <label for="appEmail">Business Email *</label>
                  <input id="appEmail" class="input" type="email" required placeholder="buying@yourcompany.com" value="${esc(a.email)}">
                </div>
                <div class="field">
                  <label for="appMarket">Destination Country / Market *</label>
                  <input id="appMarket" class="input" type="text" required placeholder="e.g. Australia, Puerto Rico, UK" value="${esc(a.market)}">
                </div>
              </div>
              <div class="field">
                <label for="appMessaging">WhatsApp or WeCom Handle (Recommended for faster onboarding)</label>
                <input id="appMessaging" class="input" type="text" placeholder="+61 ... or WeChat ID" value="${esc(a.messaging)}">
              </div>
              <div style="display:flex;justify-content:flex-end;margin-top:16px;">
                <button type="button" class="btn btn-primary" id="applyNext1">Continue to Sourcing Profile →</button>
              </div>
            ` : state.applyStep === 2 ? `
              <div class="form-grid">
                <div class="field">
                  <label for="appType">Business Type</label>
                  <select id="appType" class="select">
                    ${["Furniture Retailer / Chain", "Wholesale Importer / Distributor", "Hospitality / Contract Buyer", "Interior Design Procurement"].map(opt =>
                      `<option value="${esc(opt)}" ${a.businessType === opt ? "selected" : ""}>${esc(opt)}</option>`
                    ).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="appVol">Estimated Annual Volume</label>
                  <select id="appVol" class="select">
                    ${["1–4 containers / year", "5–15 containers / year", "16–40 containers / year", "40+ containers / year"].map(opt =>
                      `<option value="${esc(opt)}" ${a.annualContainers === opt ? "selected" : ""}>${esc(opt)}</option>`
                    ).join("")}
                  </select>
                </div>
              </div>
              <div class="field">
                <label>Divisions of Interest (state persists across steps)</label>
                <div class="checkbox-grid">
                  ${catOptions.map(c => `
                    <label class="check-card">
                      <input type="checkbox" name="appCats" value="${esc(c)}" ${a.categories.includes(c) ? "checked" : ""}>
                      <span>${esc(c)}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
              <div class="field">
                <label for="appNotes">Sourcing Notes / Target Delivery Window</label>
                <textarea id="appNotes" class="textarea" rows="3" placeholder="Optional: target port, container mix, or upcoming seasonal launch...">${esc(a.notes)}</textarea>
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:16px;">
                <button type="button" class="btn btn-outline" id="applyBack2">← Back</button>
                <button type="button" class="btn btn-primary" id="applyNext2">Review Application →</button>
              </div>
            ` : `
              <h3 style="margin-bottom:12px;">Confirm Your Trade Details</h3>
              <table class="spec-table">
                <tr><th>Applicant</th><td>${esc(a.fullName || "—")} (${esc(a.email || "—")})</td></tr>
                <tr><th>Company &amp; Market</th><td>${esc(a.company || "—")} · ${esc(a.market || "—")}</td></tr>
                <tr><th>Business Profile</th><td>${esc(a.businessType)} · ${esc(a.annualContainers)}</td></tr>
                <tr><th>Selected Divisions</th><td>${esc(a.categories.join(", ") || "None selected")}</td></tr>
                ${a.messaging ? `<tr><th>WhatsApp / WeCom</th><td>${esc(a.messaging)}</td></tr>` : ""}
              </table>
              <div class="alert-box alert-info">
                <span>🛡</span>
                <div>
                  <strong>Phase 1 Verification &amp; Privacy:</strong> No document upload is required online today — our HK trade desk verifies business registration directly during review. Declined application records are automatically purged after <strong>12 months</strong> under HK PDPO baseline retention rules.
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;margin-top:18px;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-outline" id="applyBack3">← Edit Sourcing Profile</button>
                <button type="button" class="btn btn-primary btn-lg" id="applySubmitBtn">Submit Trade Application</button>
              </div>
            `}
          </div></div>
        </div>
      </section>
    `;
  }

  // TRADE PORTAL DASHBOARD (Phase 2 Accurate — ZERO Phase 4 ERP Order Tracking!)
  function renderPortal() {
    const qs = getQuoteStats();
    const savedProducts = state.savedIds.map(getProduct);

    return `
      <section class="section-tight">
        <div class="container">
          <div class="dash-welcome">
            <div>
              <span class="badge badge-sage" style="margin-bottom:10px;">${esc(state.buyer.tier)}</span>
              <h1 style="color:#FFF;font-size:clamp(1.6rem,3vw,2.2rem);">Welcome back, ${esc(state.buyer.name)}</h1>
              <p style="color:var(--ink-light-muted);margin-top:4px;">${esc(state.buyer.company)} · ${esc(state.buyer.market)}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-route="collections">Browse Trade Catalogue</button>
              <button type="button" class="btn btn-ghost-light" id="dashOpenQuoteBtn">Open Draft Quote (${state.quote.length})</button>
            </div>
          </div>

          <div class="grid-4" style="margin-bottom:24px;">
            <div class="card"><div class="card-body"><div class="xs muted">Active Draft Quote</div><div class="stat-num" style="margin-top:4px;">$${qs.totalUsd.toLocaleString()}</div><div class="xs muted">${qs.totalCbm.toFixed(1)} / 68 CBM (${qs.fillPct}% of 40HQ)</div></div></div>
            <div class="card"><div class="card-body"><div class="xs muted">Saved Shortlist</div><div class="stat-num" style="margin-top:4px;">${savedProducts.length} SKUs</div><div class="xs muted">Quick-reorder reference</div></div></div>
            <div class="card"><div class="card-body"><div class="xs muted">Open Sample Requests</div><div class="stat-num" style="margin-top:4px;">${state.samples.length}</div><div class="xs muted">Swatches &amp; material tiles</div></div></div>
            <div class="card"><div class="card-body"><div class="xs muted">Pricing Tier</div><div class="stat-num" style="margin-top:4px;">Tier 2</div><div class="xs muted">FOB Shenzhen &amp; Ningbo</div></div></div>
          </div>

          <div class="dash-grid">
            <div style="display:flex;flex-direction:column;gap:22px;">
              <!-- Active Draft Quote Card with Live 40HQ CBM Bar + Multi-Port Status -->
              <div class="card">
                <div class="card-body" style="padding:24px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
                    <div>
                      <div class="eyebrow" style="margin-bottom:2px;">Active Draft RFQ · Q-2704</div>
                      <h3>Container Quote Builder</h3>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm" id="dashQuoteEditBtn">Edit &amp; Export U2 RFQ PDF</button>
                  </div>

                  <div class="cbm-box" style="margin-top:8px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.85rem;">
                      <span><strong>40HQ Container Fill:</strong> ${qs.totalCbm.toFixed(2)} / ${CBM_40HQ} CBM</span>
                      <strong>${qs.fillPct}%</strong>
                    </div>
                    <div class="cbm-bar-track"><div class="cbm-bar-fill ${qs.overCapacity ? "over" : ""}" style="width:${qs.fillPct}%"></div></div>
                    <div class="xs muted">Ports in draft: ${qs.ports.map(esc).join(" + ") || "None"} · Est. FOB Total: <strong>$${qs.totalUsd.toLocaleString()}</strong></div>
                  </div>

                  ${qs.isMultiPort ? `
                    <div class="alert-box alert-warn">
                      <span>⚠</span>
                      <div><strong>Multi-Port Consolidation Notice:</strong> This draft mixes <strong>FOB Shenzhen</strong> (Dongguan) and <strong>FOB Ningbo</strong> (Haining) items (~1,300 km apart). Open the quote drawer to review separate container loading by port.</div>
                    </div>
                  ` : ""}

                  ${qs.moqIssues.length ? `
                    <div class="alert-box alert-warn">
                      <span>⚠</span>
                      <div><strong>MOQ Check:</strong> ${qs.moqIssues.map(m => `${esc(m.sku)} (${m.qty}/${m.moq})`).join(", ")} currently below standard MOQ.</div>
                    </div>
                  ` : ""}
                </div>
              </div>

              <!-- Saved Shortlist -->
              <div class="card">
                <div class="card-body" style="padding:24px;">
                  <div class="eyebrow" style="margin-bottom:2px;">Shortlist</div>
                  <h3 style="margin-bottom:14px;">Saved Trade Products</h3>
                  <div class="grid-3">
                    ${savedProducts.map(p => `
                      <div class="card">
                        <div class="img-frame" style="aspect-ratio:16/10;"><img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}" loading="lazy"></div>
                        <div class="card-body" style="padding:12px;">
                          <div class="sku-code">${esc(p.sku)}</div>
                          <div style="font-weight:600;font-size:0.86rem;margin:3px 0;">${esc(p.name)}</div>
                          <div class="xs muted">$${p.tier2Price} · ${esc(p.port)}</div>
                          <button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px;" data-route="product" data-product="${p.id}">Open Specs</button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              </div>

              <!-- Sample Requests Tracker (Phase 2 accurate — replaces removed Phase 4 PO Tracking!) -->
              <div class="card">
                <div class="card-body" style="padding:24px;">
                  <div class="eyebrow" style="margin-bottom:2px;">Material &amp; Swatch Fulfillment</div>
                  <h3 style="margin-bottom:12px;">Recent Sample Requests</h3>
                  <table class="spec-table">
                    <tr><th>Ref</th><th>SKU &amp; Sample</th><th>Status</th></tr>
                    ${state.samples.map(s => `
                      <tr>
                        <td><code>${esc(s.id)}</code></td>
                        <td><strong>${esc(s.sku)}</strong> — ${esc(s.item)}<div class="xs muted">${esc(s.date)}</div></td>
                        <td><span class="badge badge-sage">${esc(s.status)}</span></td>
                      </tr>
                    `).join("")}
                  </table>
                  <p class="xs muted" style="margin-top:10px;">Note: Confirmed container POs, PI invoices, and shipment tracking are handled directly via your HK Account Manager (ERP portal sync is scheduled for Phase 4).</p>
                </div>
              </div>
            </div>

            <!-- Right Sidebar -->
            <div style="display:flex;flex-direction:column;gap:20px;">
              <div class="card" style="background:var(--bg-dark);color:#FFF;border-color:#352F29;">
                <div class="card-body" style="padding:22px;">
                  <span class="badge badge-terracotta" style="margin-bottom:10px;">Tier 2 Partner Offer</span>
                  <h3 style="color:#FFF;margin-bottom:8px;">Spring 2027 Pre-Season Allocation</h3>
                  <p class="small" style="color:var(--ink-light-muted);">Lock Dongguan production slots ahead of the post-CNY rush (Feb 1–16 shutdown) with priority mixed-container consolidation.</p>
                  <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-top:12px;" data-route="collections">Add Spring SKUs to Quote</button>
                </div>
              </div>

              <div class="card">
                <div class="card-body" style="padding:22px;">
                  <div class="eyebrow">Dedicated Contact</div>
                  <h3 style="margin-bottom:4px;">${esc(state.buyer.accountMgr)}</h3>
                  <p class="xs muted">Hong Kong Trade Desk · Direct Export Liaison</p>
                  <p class="small muted" style="margin-top:10px;">For custom fabric options, multi-port logistics, or factory visits in Dongguan &amp; Haining:</p>
                  <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
                    <button type="button" class="btn btn-sage btn-sm" id="portalWaBtn">Message on WhatsApp Business</button>
                    <button type="button" class="btn btn-outline btn-sm" id="portalWecomBtn">Connect on WeCom</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // QUOTE DRAWER (with 40HQ CBM Meter, Multi-Port Shenzhen/Ningbo Warning & MOQ Validation)
  function renderQuoteDrawer() {
    const body = document.getElementById("quoteDrawerBody");
    const foot = document.getElementById("quoteDrawerFoot");
    const qs = getQuoteStats();

    if (!state.quote.length) {
      body.innerHTML = `<p class="muted">Your draft container quote is empty. Add SKUs from the Trade Catalogue to calculate 40HQ container fill.</p>`;
      foot.innerHTML = `<button type="button" class="btn btn-primary" style="width:100%;" id="emptyQuoteBrowseBtn">Browse Trade Catalogue</button>`;
      return;
    }

    body.innerHTML = `
      <div class="cbm-box" style="margin-top:0;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
          <span><strong>40HQ Fill Meter</strong> (${CBM_40HQ} CBM max)</span>
          <strong>${qs.totalCbm.toFixed(2)} CBM (${qs.fillPct}%)</strong>
        </div>
        <div class="cbm-bar-track"><div class="cbm-bar-fill ${qs.overCapacity ? "over" : ""}" style="width:${qs.fillPct}%"></div></div>
        ${qs.overCapacity ? `<div class="xs" style="color:var(--terracotta);font-weight:600;">Exceeds 1× 40HQ (${CBM_40HQ} CBM) — split into ${Math.ceil(qs.totalCbm / CBM_40HQ)} containers.</div>` : `<div class="xs muted">${(CBM_40HQ - qs.totalCbm).toFixed(2)} CBM remaining in current 40HQ.</div>`}
      </div>

      ${qs.isMultiPort ? `
        <div class="alert-box alert-warn" style="margin-bottom:14px;">
          <span>⚠</span>
          <div>
            <strong>Multi-Port Consolidation Warning:</strong> You have mixed <strong>FOB Shenzhen</strong> (Dongguan) and <strong>FOB Ningbo</strong> (Haining) SKUs in one quote (~1,300 km apart). These normally ship as separate containers unless inland consolidation is quoted.
          </div>
        </div>
      ` : ""}

      ${state.quote.map((item, idx) => {
        const p = getProduct(item.productId);
        const unitPrice = getUnitPrice(p, item.qty);
        const belowMoq = item.qty < p.moq;
        const step = p.moq >= 50 ? 10 : 5;
        return `
          <div class="quote-item">
            <img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <div>
                  <span class="sku-code">${esc(p.sku)}</span>
                  <span class="badge ${p.port === "FOB Shenzhen" ? "badge-sz" : "badge-nb"}" style="margin-left:4px;font-size:0.65rem;padding:2px 6px;">${esc(p.port)}</span>
                  <div style="font-weight:600;font-size:0.86rem;margin-top:2px;">${esc(p.name)}</div>
                  <div class="xs muted">${esc(item.swatch)} · ${(p.cbm * item.qty).toFixed(2)} CBM</div>
                </div>
                <button type="button" class="icon-close" style="width:26px;height:26px;font-size:0.8rem;" data-q-del="${idx}" aria-label="Remove item">✕</button>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <div class="qty-ctrl">
                  <button type="button" class="qty-btn" data-q-step="${idx}" data-delta="-${step}" aria-label="Decrease quantity">−</button>
                  <input type="text" class="qty-num" value="${item.qty}" readonly aria-label="Quantity">
                  <button type="button" class="qty-btn" data-q-step="${idx}" data-delta="${step}" aria-label="Increase quantity">+</button>
                </div>
                <div style="text-align:right;">
                  <div style="font-weight:700;font-size:0.9rem;">$${(unitPrice * item.qty).toLocaleString()}</div>
                  <div class="xs muted">$${unitPrice}/unit</div>
                </div>
              </div>
              ${belowMoq ? `<div class="xs" style="color:var(--amber);font-weight:600;margin-top:5px;">⚠ Below MOQ (${p.moq} units)</div>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    `;

    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
        <span class="small muted">Estimated FOB Total (${qs.totalUnits} units)</span>
        <span style="font-family:var(--font-serif);font-size:1.35rem;font-weight:600;">$${qs.totalUsd.toLocaleString()} USD</span>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-primary" style="flex:1;" id="submitQuoteBtn">Send RFQ to HK Desk</button>
        <button type="button" class="btn btn-outline" id="exportPdfBtn">U2 RFQ PDF</button>
      </div>
    `;
  }

  // 6-DIGIT EMAIL OTP MODAL (NO magic links + WhatsApp/WeCom China fallback!)
  function renderOtpModal() {
    const body = document.getElementById("otpModalBody");
    if (state.otpStep === 1) {
      body.innerHTML = `
        <p class="small muted" style="margin-bottom:14px;">Enter your approved business email to receive a one-time <strong>6-digit verification code</strong> (we use OTP codes rather than magic links so corporate security scanners never invalidate your login).</p>
        <div class="field">
          <label for="otpEmailInput">Approved Business Email</label>
          <input id="otpEmailInput" class="input" type="email" value="${esc(state.otpEmail)}" placeholder="buying@yourcompany.com">
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;" id="sendOtpBtn">Send 6-Digit Code</button>
        <div class="alert-box alert-info" style="margin-top:14px;">
          <span>💬</span>
          <div class="xs"><strong>QQ / 163 / Corporate Firewall Note:</strong> If a verification code does not arrive within 60 seconds, message our HK Trade Desk on <strong>WhatsApp Business</strong> or <strong>WeCom</strong> for manual verification.</div>
        </div>
      `;
    } else {
      body.innerHTML = `
        <p class="small muted">We sent a 6-digit code to <strong>${esc(state.otpEmail)}</strong>. Enter it below to unlock your Tier 2 Trade Portal.</p>
        <div class="field" style="margin-top:12px;">
          <label for="otpCodeInput">6-Digit Verification Code</label>
          <input id="otpCodeInput" class="input" type="text" inputmode="numeric" maxlength="6" placeholder="482916" value="${esc(state.otpCode)}" style="letter-spacing:0.35em;font-size:1.3rem;text-align:center;font-weight:700;">
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button type="button" class="btn btn-sage" style="flex:1;" id="verifyOtpBtn">Verify &amp; Enter Trade Portal</button>
          <button type="button" class="btn btn-outline btn-sm" id="autofillOtpBtn">Autofill Demo</button>
        </div>
        <p class="xs muted" style="margin-top:12px;">Demo code: <code>482916</code> · Session expires after 30 days (with immediate server-side Postgres <code>members.is_active</code> enforcement).</p>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top:8px;" id="otpBackBtn">← Change Email</button>
      `;
    }
  }

  function renderLegalModal() {
    document.getElementById("legalModalBody").innerHTML = `
      <h4 style="margin:0 0 6px;">Hong Kong PDPO Baseline &amp; International Compliance</h4>
      <p class="small muted">U2 Living processes B2B trade inquiries solely for account verification, wholesale quoting, and export logistics. Declined trade applications are retained for a maximum of <strong>12 months</strong> before deletion.</p>
      <h4 style="margin:14px 0 6px;">Confidential Trade Pricing &amp; Anti-Scraping Terms</h4>
      <p class="small muted">Approved trade accounts agree not to republish U2 Living wholesale price sheets, SKU dimensions, or gated product documentation to public marketplaces or third-party factories.</p>
      <h4 style="margin:14px 0 6px;">Legacy Category Notice</h4>
      <p class="small muted">U2 Living focuses on four core export divisions (Motion &amp; Living, Contemporary Dining, U2 Italia Bedroom, U2 Outdoor). Legacy inquiries for archived Electrical or Accessories lines are handled directly via <code>trade@u2living.com</code>.</p>
    `;
  }

  function renderFooter() {
    document.getElementById("siteFooter").innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
              <span class="brand-mark" style="background:var(--terracotta);">U2</span>
              <span class="serif" style="font-size:1.2rem;color:#FFF;letter-spacing:0.04em;">U2 LIVING</span>
            </div>
            <p class="small" style="color:#BFB5A7;">${esc(t("footerTag"))}</p>
          </div>
          <div>
            <div class="footer-title">Explore</div>
            <ul class="footer-links">
              <li><button type="button" data-route="collections">${esc(isTrade() ? t("navCatalogue") : t("navCollections"))}</button></li>
              <li><button type="button" data-route="showroom">${esc(t("navShowroom"))}</button></li>
              <li><button type="button" data-route="factory">${esc(t("navFactory"))}</button></li>
              <li><button type="button" data-route="about">${esc(t("navAbout"))}</button></li>
            </ul>
          </div>
          <div>
            <div class="footer-title">Trade Access</div>
            <ul class="footer-links">
              <li><button type="button" data-route="apply">${esc(t("btnApply"))}</button></li>
              <li><button type="button" data-action="openOtp">${esc(t("btnSignIn"))}</button></li>
              <li><button type="button" data-route="contact">${esc(t("navContact"))}</button></li>
            </ul>
          </div>
          <div>
            <div class="footer-title">Compliance &amp; Legal</div>
            <ul class="footer-links">
              <li><button type="button" data-action="openLegal">Privacy Policy (HK PDPO / GDPR)</button></li>
              <li><button type="button" data-action="openLegal">Terms of Trade</button></li>
              <li><button type="button" data-action="openLegal">Cookie Notice</button></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2027 U2 Living Ltd. (Hong Kong). All rights reserved.</span>
          <span>SGS · BV · REACH · FSC Audited Partner Network</span>
        </div>
      </div>
    `;
  }

  // Drawer & Modal Controls
  function closeOverlays() {
    document.getElementById("backdrop").classList.remove("open");
    document.getElementById("quoteDrawer").classList.remove("open");
    document.getElementById("otpModal").classList.remove("open");
    document.getElementById("legalModal").classList.remove("open");
  }
  function openQuoteDrawer() {
    closeOverlays();
    renderQuoteDrawer();
    document.getElementById("backdrop").classList.add("open");
    document.getElementById("quoteDrawer").classList.add("open");
  }
  function openOtpModal() {
    closeOverlays();
    state.otpStep = 1;
    renderOtpModal();
    document.getElementById("backdrop").classList.add("open");
    document.getElementById("otpModal").classList.add("open");
  }
  function openLegalModal() {
    closeOverlays();
    renderLegalModal();
    document.getElementById("backdrop").classList.add("open");
    document.getElementById("legalModal").classList.add("open");
  }

  // Carousel Engine (Swipe + Autoplay + Hover Pause + Dots + Arrows)
  function stopCarouselTimer() {
    if (state.carouselTimer) {
      clearInterval(state.carouselTimer);
      state.carouselTimer = null;
    }
  }
  function startCarouselTimer() {
    stopCarouselTimer();
    if (state.route !== "home" || state.carouselPaused) return;
    state.carouselTimer = setInterval(() => {
      goToSlide((state.slideIndex + 1) % DATA.heroSlides.length);
    }, 6000);
  }
  function goToSlide(idx) {
    const total = DATA.heroSlides.length;
    state.slideIndex = ((idx % total) + total) % total;
    const track = document.getElementById("carouselTrack");
    if (track) {
      track.style.transform = `translateX(-${state.slideIndex * 100}%)`;
      const slides = track.querySelectorAll(".carousel-slide");
      slides.forEach((el, i) => el.setAttribute("aria-hidden", String(i !== state.slideIndex)));
    }
    document.querySelectorAll("#carouselDots .carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === state.slideIndex);
    });
  }

  function bindCarouselSwipe() {
    const carousel = document.getElementById("heroCarousel");
    const track = document.getElementById("carouselTrack");
    if (!carousel || !track) return;

    let startX = 0;
    let deltaX = 0;
    let dragging = false;

    carousel.addEventListener("mouseenter", stopCarouselTimer);
    carousel.addEventListener("mouseleave", startCarouselTimer);

    carousel.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      dragging = true;
      startX = e.clientX;
      deltaX = 0;
      track.classList.add("dragging");
      stopCarouselTimer();
    });
    carousel.addEventListener("pointermove", e => {
      if (!dragging) return;
      deltaX = e.clientX - startX;
      const pct = (deltaX / carousel.offsetWidth) * 100;
      track.style.transform = `translateX(${-state.slideIndex * 100 + pct}%)`;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("dragging");
      if (deltaX < -45) goToSlide(state.slideIndex + 1);
      else if (deltaX > 45) goToSlide(state.slideIndex - 1);
      else goToSlide(state.slideIndex);
      startCarouselTimer();
    };
    carousel.addEventListener("pointerup", endDrag);
    carousel.addEventListener("pointercancel", endDrag);
    carousel.addEventListener("pointerleave", endDrag);

    startCarouselTimer();
  }

  // Main Render
  function renderAll() {
    stopCarouselTimer();
    renderDemoBar();
    renderHeader();

    const app = document.getElementById("app");
    switch (state.route) {
      case "home": app.innerHTML = renderHome(); bindCarouselSwipe(); break;
      case "collections": app.innerHTML = renderCollections(); updateTradeGrid(); break;
      case "product": app.innerHTML = renderProductDetail(); updatePdpCalc(); break;
      case "showroom": app.innerHTML = renderShowroom(); break;
      case "factory": app.innerHTML = renderFactory(); break;
      case "about": app.innerHTML = renderAbout(); break;
      case "contact": app.innerHTML = renderContact(); break;
      case "apply": app.innerHTML = renderApply(); break;
      case "portal": app.innerHTML = renderPortal(); break;
      default: app.innerHTML = renderHome(); bindCarouselSwipe();
    }
    renderFooter();
    bindDynamicInputs();
  }

  // Bind targeted inputs that must NOT trigger full-app innerHTML re-render!
  function bindDynamicInputs() {
    const search = document.getElementById("catSearchInput");
    if (search) {
      search.addEventListener("input", e => {
        state.searchQuery = e.target.value;
        updateTradeGrid();
      });
    }
    const pdpQty = document.getElementById("pdpQtyInput");
    if (pdpQty) {
      pdpQty.addEventListener("input", updatePdpCalc);
    }
  }

  function addToQuote(productId, qtyOverride, swatchOverride) {
    const p = getProduct(productId);
    const qty = qtyOverride || p.moq;
    const swatch = swatchOverride || p.swatches[0];
    const existing = state.quote.find(q => q.productId === productId);
    if (existing) existing.qty += qty;
    else state.quote.push({ productId, qty, swatch });
    renderHeader();
    showToast(`Added ${qty} × ${p.sku} to Draft Quote`);
    openQuoteDrawer();
  }

  // Global Event Delegation
  document.addEventListener("click", e => {
    const target = e.target.closest("button");
    if (!target) return;

    if (target.id === "brandHomeBtn") { navigate("home"); return; }
    if (target.id === "hideDemoBtn") { state.demoBarHidden = true; renderDemoBar(); renderHeader(); return; }
    if (target.id === "restoreDemoBtn") { state.demoBarHidden = false; renderDemoBar(); renderHeader(); return; }
    if (target.id === "mobileMenuBtn") { state.mobileMenuOpen = !state.mobileMenuOpen; renderHeader(); return; }
    if (target.id === "openQuoteHeaderBtn" || target.id === "dashOpenQuoteBtn" || target.id === "dashQuoteEditBtn") { openQuoteDrawer(); return; }
    if (target.id === "openOtpHeaderBtn" || target.id === "unlockOtpBtn") { openOtpModal(); return; }
    if (target.id === "closeQuoteBtn" || target.id === "closeOtpBtn" || target.id === "closeLegalBtn") { closeOverlays(); return; }
    if (target.id === "emptyQuoteBrowseBtn") { closeOverlays(); navigate("collections"); return; }

    // Mode switch
    if (target.dataset.mode) { setMode(target.dataset.mode); return; }

    // Language switch
    if (target.dataset.lang) { state.lang = target.dataset.lang; renderAll(); return; }

    // Route navigation
    if (target.dataset.route) {
      navigate(target.dataset.route, { cat: target.dataset.cat, productId: target.dataset.product });
      return;
    }

    // Special actions
    if (target.dataset.action === "openOtp") { openOtpModal(); return; }
    if (target.dataset.action === "openLegal") { openLegalModal(); return; }

    // Carousel controls
    if (target.id === "carouselPrevBtn") { goToSlide(state.slideIndex - 1); startCarouselTimer(); return; }
    if (target.id === "carouselNextBtn") { goToSlide(state.slideIndex + 1); startCarouselTimer(); return; }
    if (target.id === "carouselPauseBtn") {
      state.carouselPaused = !state.carouselPaused;
      target.textContent = state.carouselPaused ? "▶" : "❚❚";
      if (state.carouselPaused) stopCarouselTimer(); else startCarouselTimer();
      return;
    }
    if (target.dataset.slide != null) { goToSlide(parseInt(target.dataset.slide, 10)); startCarouselTimer(); return; }

    // Catalogue Filters (no focus loss!)
    if (target.dataset.filterCat) {
      state.filterCat = target.dataset.filterCat;
      document.querySelectorAll("[data-filter-cat]").forEach(b => b.classList.toggle("active", b.dataset.filterCat === state.filterCat));
      updateTradeGrid();
      return;
    }
    if (target.dataset.filterPort) {
      state.filterPort = target.dataset.filterPort;
      document.querySelectorAll("[data-filter-port]").forEach(b => b.classList.toggle("active", b.dataset.filterPort === state.filterPort));
      updateTradeGrid();
      return;
    }

    // Save / Quote actions
    if (target.dataset.save) {
      const id = target.dataset.save;
      const idx = state.savedIds.indexOf(id);
      if (idx >= 0) { state.savedIds.splice(idx, 1); showToast("Removed from shortlist"); }
      else { state.savedIds.push(id); showToast("Saved to shortlist"); }
      updateTradeGrid();
      return;
    }
    if (target.dataset.addQuote) { addToQuote(target.dataset.addQuote); return; }
    if (target.id === "pdpAddBtn") {
      const qty = Math.max(1, parseInt(document.getElementById("pdpQtyInput").value, 10) || 1);
      const sw = document.getElementById("pdpSwatchSelect").value;
      addToQuote(target.dataset.pdpId, qty, sw);
      return;
    }
    if (target.id === "pdpSampleBtn") {
      const p = getProduct(target.dataset.pdpId);
      state.samples.unshift({
        id: "SMP-" + (110 + state.samples.length),
        sku: p.sku,
        item: document.getElementById("pdpSwatchSelect").value + " Swatch Sample",
        status: "Requested · HK Desk Review",
        date: "Today"
      });
      showToast(`Sample requested for ${p.sku} — visible in Trade Portal`);
      return;
    }

    // Quote Drawer controls
    if (target.dataset.qStep != null) {
      const idx = parseInt(target.dataset.qStep, 10);
      const delta = parseInt(target.dataset.delta, 10);
      state.quote[idx].qty = Math.max(1, state.quote[idx].qty + delta);
      renderQuoteDrawer();
      if (state.route === "portal") renderAll();
      return;
    }
    if (target.dataset.qDel != null) {
      state.quote.splice(parseInt(target.dataset.qDel, 10), 1);
      renderHeader();
      renderQuoteDrawer();
      if (state.route === "portal") renderAll();
      return;
    }
    if (target.id === "submitQuoteBtn") {
      showToast("Draft RFQ Q-2704 sent to U2 HK Trade Desk!");
      closeOverlays();
      return;
    }
    if (target.id === "exportPdfBtn") {
      showToast("Generated U2 Living branded wholesale RFQ PDF (demo)");
      return;
    }

    // 3D Showroom tabs & hotspots
    if (target.dataset.room != null) {
      state.showroomRoomIdx = parseInt(target.dataset.room, 10);
      state.showroomHotspotIdx = 0;
      renderAll();
      return;
    }
    if (target.dataset.hotspot != null) {
      state.showroomHotspotIdx = parseInt(target.dataset.hotspot, 10);
      renderAll();
      return;
    }

    // FAQ
    if (target.dataset.faq != null) {
      const idx = parseInt(target.dataset.faq, 10);
      state.openFaqIdx = state.openFaqIdx === idx ? -1 : idx;
      renderAll();
      return;
    }

    // Apply 3-Step Form
    if (target.id === "applyNext1") {
      const name = document.getElementById("appName").value.trim();
      const company = document.getElementById("appCompany").value.trim();
      const email = document.getElementById("appEmail").value.trim();
      const market = document.getElementById("appMarket").value.trim();
      if (!name || !company || !email) { showToast("Please fill in Name, Company, and Business Email."); return; }
      state.apply.fullName = name;
      state.apply.company = company;
      state.apply.email = email;
      state.apply.market = market || "International";
      state.apply.messaging = document.getElementById("appMessaging").value.trim();
      state.applyStep = 2;
      renderAll();
      return;
    }
    if (target.id === "applyBack2") {
      captureApplyStep2();
      state.applyStep = 1;
      renderAll();
      return;
    }
    if (target.id === "applyNext2") {
      captureApplyStep2();
      state.applyStep = 3;
      renderAll();
      return;
    }
    if (target.id === "applyBack3") {
      state.applyStep = 2;
      renderAll();
      return;
    }
    if (target.id === "applySubmitBtn") {
      state.applySubmitted = true;
      renderAll();
      return;
    }
    if (target.id === "demoApproveBtn") {
      if (state.apply.fullName) state.buyer.name = state.apply.fullName;
      if (state.apply.company) state.buyer.company = state.apply.company;
      if (state.apply.market) state.buyer.market = state.apply.market;
      if (state.apply.email) state.buyer.email = state.apply.email;
      state.mode = "trade";
      state.applySubmitted = false;
      state.applyStep = 1;
      navigate("portal");
      showToast(`Trade account approved for ${state.buyer.company}!`);
      return;
    }

    // OTP Modal Flow
    if (target.id === "sendOtpBtn") {
      const email = document.getElementById("otpEmailInput").value.trim();
      if (!email || !email.includes("@")) { showToast("Please enter a valid business email."); return; }
      state.otpEmail = email;
      state.otpCode = "";
      state.otpStep = 2;
      renderOtpModal();
      showToast("6-digit verification code sent (demo: 482916)");
      return;
    }
    if (target.id === "autofillOtpBtn") {
      state.otpCode = "482916";
      const inp = document.getElementById("otpCodeInput");
      if (inp) inp.value = "482916";
      return;
    }
    if (target.id === "otpBackBtn") {
      state.otpStep = 1;
      renderOtpModal();
      return;
    }
    if (target.id === "verifyOtpBtn") {
      const code = (document.getElementById("otpCodeInput").value || "").trim();
      if (code.length !== 6) { showToast("Enter the 6-digit code (try 482916)."); return; }
      state.buyer.email = state.otpEmail;
      state.mode = "trade";
      closeOverlays();
      navigate("portal");
      showToast("Signed in via 6-digit OTP · Tier 2 Trade Portal unlocked");
      return;
    }

    // Messaging demo buttons
    if (target.id === "waClickBtn" || target.id === "portalWaBtn") {
      showToast("Opens WhatsApp Business chat with U2 HK Trade Desk");
      return;
    }
    if (target.id === "wecomClickBtn" || target.id === "portalWecomBtn") {
      showToast("Displays U2 Living WeCom Trade Desk QR code");
      return;
    }
  });

  function captureApplyStep2() {
    const typeEl = document.getElementById("appType");
    const volEl = document.getElementById("appVol");
    const notesEl = document.getElementById("appNotes");
    if (typeEl) state.apply.businessType = typeEl.value;
    if (volEl) state.apply.annualContainers = volEl.value;
    if (notesEl) state.apply.notes = notesEl.value;
    state.apply.categories = Array.from(document.querySelectorAll('input[name="appCats"]:checked')).map(cb => cb.value);
  }

  // Backdrop click + Escape key + Carousel Arrow keys
  document.getElementById("backdrop").addEventListener("click", closeOverlays);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeOverlays();
    if (state.route === "home" && !e.target.closest("input, textarea, select")) {
      if (e.key === "ArrowRight") { goToSlide(state.slideIndex + 1); startCarouselTimer(); }
      if (e.key === "ArrowLeft") { goToSlide(state.slideIndex - 1); startCarouselTimer(); }
    }
  });

  // Optional URL screenshot mode (?shot=...) for clean deliverables capture
  function applyUrlShotPreset() {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get("shot");
    if (!shot) return;
    state.demoBarHidden = true;
    state.carouselPaused = true;
    const presets = {
      "home-a": () => { state.mode = "public-a"; state.route = "home"; },
      "col-a": () => { state.mode = "public-a"; state.route = "collections"; },
      "col-b": () => { state.mode = "public-b"; state.route = "collections"; },
      "col-c": () => { state.mode = "public-c"; state.route = "collections"; },
      "apply": () => { state.mode = "public-a"; state.route = "apply"; state.applyStep = 1; },
      "trade-cat": () => { state.mode = "trade"; state.route = "collections"; },
      "portal-quote": () => { state.mode = "trade"; state.route = "portal"; },
      "otp": () => { state.mode = "public-a"; state.route = "home"; },
      "showroom": () => { state.mode = "trade"; state.route = "showroom"; }
    };
    if (presets[shot]) presets[shot]();
    renderAll();
    if (shot === "portal-quote") openQuoteDrawer();
    if (shot === "otp") { openOtpModal(); state.otpStep = 2; state.otpCode = "482916"; renderOtpModal(); }
  }

  // Boot
  renderAll();
  applyUrlShotPreset();
})();

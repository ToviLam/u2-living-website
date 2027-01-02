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

    // Weekly Top Deals (Luxury Escapes-inspired filters, wishlist, live countdown & unlock modal)
    dealFilter: "all",
    savedDealIds: [],
    activeUnlockDealId: null,
    countdownBaseTs: Date.now(),
    countdownTimer: null,

    // Trade Catalogue Filters (targeted DOM update to prevent focus loss)
    filterCat: "all",
    filterPort: "all",
    searchQuery: "",

    // Virtual Model Residence Showroom (TRUE 360° WebGL Sphere + Zillow Floor Rings + Persistent Side Menu!)
    showroomRoomIdx: 0,
    showroomHotspotIdx: 0,
    showroomDockTab: "inspect",   // "inspect" | "container"
    showroomZoom: false,
    showroomSwatchIdx: 0,
    showroomSizeIdx: 0,
    showroomQty: null,
    panoViewer: null,

    // FAQ
    openFaqIdx: 0,

    // Trade Buyer Persona (updated dynamically if user submits Apply form!)
    buyer: {
      name: "Elena Morales",
      company: "Pacific Home Retailers",
      market: "Australia & New Zealand",
      email: "buying@pacifichome.example",
      tier: "Tier 2 · Founding Partner",
      accountMgr: "U2 Living Trade Contact"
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
    otpCode: "",

    // CIFF Guangzhou fair.u2living.com Silent-Visitor QR + 6 PM Vetting App State
    fair: {
      viewTab: "visitor", // "visitor" (Silent Buyer QR Phone) | "admin" (U2 6 PM Vetting & Trending Dashboard)
      tierPlan: "t2",     // "t1" (Minimal HKD 2-5K) | "t2" (Lean Qualified HKD 6-12K) | "t3" (Premium Deferred)
      visitorStep: "browse", // "browse" | "unlock" | "sent"
      savedPieces: ["Bono Motion Series", "U2 Dining · Sintered Stone"],
      vName: "",
      vCompany: "",
      vChannel: "WhatsApp",
      vContact: "",
      vMarket: "Australia / Pacific",
      vOrderSize: "Multi-Container (2+ 40HQ)",
      swatchCode: "U2-CIFF-2708",
      scansTotal: 184,
      pieceScans: [
        { name: "Bono Motion Series", cat: "Sofa", img: "assets/recliner-mustard.webp", scans: 54 },
        { name: "Euroline Corner Sofabed", cat: "Sofa", img: "assets/sofa-terracotta-sleeper.webp", scans: 41 },
        { name: "U2 Dining · Sintered Stone", cat: "Dining", img: "assets/dining-mari.webp", scans: 38 },
        { name: "U2 Outdoor · All-Weather Lounge", cat: "U2 Outdoor", img: "assets/outdoor-curved-lounge.webp", scans: 29 }
      ],
      leads: [
        { id: "CIFF-041", name: "Liam O'Connor", company: "Harbour Living Pty Ltd", country: "Australia", channel: "WhatsApp", contact: "+61 412 889 201", tier: "A", cats: ["Sofa", "Bed"], vol: "Multi-Container (2+ 40HQ)", status: "Approved · Portal Active", time: "10:42 AM" },
        { id: "CIFF-042", name: "Sofia Alvarez", company: "Casa Moderna Chile", country: "Latin America", channel: "Email", contact: "salvarez@casamoderna.example", tier: "A", cats: ["Dining", "U2 Outdoor"], vol: "Container (1× 40HQ)", status: "Pending 6 PM Vetting", time: "11:18 AM" },
        { id: "CIFF-043", name: "Wang Wei (Unverified Gmail)", company: "Foshan Quick Trade", country: "Mainland China", channel: "WeChat", contact: "wx_foshan88", tier: "C", cats: ["Sofa"], vol: "Sample / Single Piece", status: "Flagged · Hold Specs", time: "01:05 PM" }
      ]
    },

    // LinkedIn -> Website -> Analytics Go/Kill Animated Video Player State
    video: {
      scene: 0,       // 0..3
      playing: true,
      elapsed: 0,     // 0..280 (tenths of a second = 28s total)
      timer: null,
      scenario: "stop" // "keep" | "stop" (Scene 4 interactive toggle!)
    }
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

  // Strict Postgres enum helper: fob_port ("shenzhen" | "ningbo")
  function formatPort(code) {
    return code === "ningbo" ? "FOB Ningbo" : "FOB Shenzhen";
  }
  function portBadgeCls(code) {
    return code === "ningbo" ? "badge-nb" : "badge-sz";
  }

  function getQuoteStats() {
    let totalCbm = 0;
    let totalUsd = 0;
    let totalUnits = 0;
    const ports = new Set();
    const moqIssues = [];

    for (const item of state.quote) {
      const p = getProduct(item.productId);
      const unitPrice = item.promoPrice != null ? item.promoPrice : getUnitPrice(p, item.qty);
      const effMoq = item.promoMoq != null ? item.promoMoq : p.moq;
      totalCbm += p.cbm * item.qty;
      totalUsd += unitPrice * item.qty;
      totalUnits += item.qty;
      ports.add(p.fob_port);
      if (item.qty < effMoq) {
        moqIssues.push({ sku: p.sku, qty: item.qty, moq: effMoq });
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
    if (!isTrade() && (state.route === "portal" || state.route === "product" || state.route === "fair" || state.route === "linkedin-video")) {
      state.route = "home";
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
    document.getElementById("demoLabelText").textContent = "DEMO";
    document.getElementById("hideDemoBtn").textContent = "Hide";

    const modes = [
      { id: "public-a", label: "Option A · Collections", title: t("modeA"), cls: "" },
      { id: "public-b", label: "Option B · Moods", title: t("modeB"), cls: "" },
      { id: "public-c", label: "Option C · Editorial", title: t("modeC"), cls: "" },
      { id: "trade", label: "Trade Portal + Filler", title: t("modeTrade"), cls: "trade-pill" }
    ];
    document.getElementById("modePills").innerHTML = modes.map(m =>
      `<button type="button" class="mode-pill ${m.cls} ${state.mode === m.id && state.route !== "fair" && state.route !== "linkedin-video" ? "active" : ""}" data-mode="${m.id}" title="${esc(m.title)}">${esc(m.label)}</button>`
    ).join("") +
    `<button type="button" class="mode-pill ${state.route === "fair" ? "active" : ""}" data-route="fair" style="border-color:#B4553E;" title="CIFF Guangzhou Offline Booth Lead Capture App">🎪 fair.u2living.com</button>` +
    `<button type="button" class="mode-pill ${state.route === "linkedin-video" ? "active" : ""}" data-route="linkedin-video" style="border-color:#3E6B52;" title="Playable Explainer: LinkedIn Ads → Website Analytics → Keep/Stop Rule">▶ LinkedIn → Analytics Video</button>`;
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
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${!isTrade() && state.route === "home"
              ? `<button type="button" class="btn btn-outline btn-sm" id="jumpShowcaseBtn">Compare A/B/C Cards ↓</button>`
              : ""}
            ${!isTrade()
              ? `<button type="button" class="btn btn-outline btn-sm" data-mode="trade">Preview Trade View →</button>`
              : `<button type="button" class="btn btn-outline btn-sm" data-mode="public-a">Switch to Public View</button>`}
          </div>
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
              <p class="xs" style="color:#AFA496;margin-top:12px;">Secured via 6-digit email OTP · No public pricing leaks · Direct U2 Living support</p>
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

  function formatCountdown(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = n => String(n).padStart(2, "0");
    return `${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
  }

  function startDealCountdowns() {
    if (state.countdownTimer) clearInterval(state.countdownTimer);
    state.countdownTimer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - state.countdownBaseTs) / 1000);
      document.querySelectorAll("[data-countdown-base]").forEach(el => {
        const base = parseInt(el.dataset.countdownBase, 10) || 0;
        el.textContent = formatCountdown(base - elapsed);
      });
    }, 1000);
  }

  // WEEKLY TOP DEALS SECTION (Luxury Escapes-Inspired Two-Layer Anti-Copying Funnel)
  function renderWeeklyDealsSection() {
    const tradeOn = isTrade();
    const isEditorial = !tradeOn && state.mode === "public-c";
    const allDeals = DATA.weeklyDeals || [];
    const elapsed = Math.floor((Date.now() - state.countdownBaseTs) / 1000);
    const visibleDeals = state.dealFilter === "all"
      ? allDeals
      : allDeals.filter(d => d.category === state.dealFilter);

    const filters = [
      { id: "all", label: `All Weekly Offers (${allDeals.length})` },
      { id: "living", label: "Sofa & Motion" },
      { id: "dining", label: "Dining" },
      { id: "outdoor", label: "U2 Outdoor" },
      { id: "hidden", label: "🔒 Hidden Member-Only" }
    ];

    return `
      <section class="section weekly-deals-band ${isEditorial ? "editorial-dark" : ""}" id="weeklyDealsSection" aria-label="Weekly Trade Allocations">
        <div class="container">
          <div class="section-head" style="margin-bottom:18px;">
            <div class="section-head-copy">
              <div class="weekly-meta-bar" style="margin-bottom:8px;">
                <span class="weekly-live-pill ${tradeOn ? "trade-on" : ""}">
                  <span class="weekly-live-dot"></span>
                  ${tradeOn ? "Trade Member Layer · Weekly FOB Unlocked" : "Public Teaser Layer · Refreshes Every Monday"}
                </span>
                <span class="xs ${isEditorial ? "" : "muted"}" style="${isEditorial ? "color:#B7ADA0;" : ""}">4 Active Factory Allocations · Limited Container Slots</span>
              </div>
              <h2 class="weekly-heading-em" style="${isEditorial ? "color:#FFF;" : ""}">
                ${tradeOn ? "This Week's <em>Exclusive</em> Member Allocations" : "This Week's <em>Exclusive</em> Trade Allocations"}
              </h2>
              <p style="margin-top:6px;color:${isEditorial ? "var(--ink-light-muted)" : "var(--ink-muted)"};">
                ${tradeOn
                  ? "Your approved Tier 2 account unlocks live weekly FOB rates, reduced Flex MOQs, hidden flagship designs, and 1-click container quoting."
                  : "Every Monday, U2 Living releases limited factory-consolidation runs with sharper 40HQ rates and lower mixed-container entry. Preview what's included below — exact SKUs, hidden designs & FOB pricing unlock upon trade approval."}
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              ${tradeOn
                ? `<button type="button" class="btn btn-outline btn-sm" data-deals-layer="public-a">Switch to Public Teaser View</button>`
                : `<button type="button" class="btn btn-primary btn-sm" data-deals-layer="trade">Preview Trade Member Layer →</button>`}
            </div>
          </div>

          <!-- Luxury Escapes-Style Inline Category Filter Pills -->
          <div class="deal-filter-bar">
            <div class="deal-filter-pills" role="tablist" aria-label="Filter weekly deals">
              ${filters.map(f => `
                <button type="button" class="deal-filter-pill ${state.dealFilter === f.id ? "active" : ""}" data-deal-filter="${f.id}">${esc(f.label)}</button>
              `).join("")}
            </div>
            <span class="xs ${isEditorial ? "" : "muted"}" style="${isEditorial ? "color:#BDB3A6;" : ""}">
              ${tradeOn ? "Tier 2 FOB active · Click any offer to add to 40HQ Quote" : "Inspired by private-club merchandising · Zero competitor price leaks"}
            </span>
          </div>

          <div class="deals-grid-2">
            ${visibleDeals.map(d => {
              const p = getProduct(d.productId);
              const isSavedDeal = state.savedDealIds.includes(d.id);
              const isHiddenBlur = !tradeOn && d.hiddenPublic;
              const timeLeftStr = formatCountdown(d.endsInSeconds - elapsed);

              if (tradeOn) {
                const usedPct = Math.round(((d.slotsTotal - d.slotsLeft) / d.slotsTotal) * 100);
                return `
                  <article class="deal-card">
                    <div class="deal-media">
                      <img src="${esc(d.img)}" alt="${esc(p.name)}" loading="lazy">
                      <span class="deal-ribbon ${d.hiddenPublic ? "hidden-pill" : ""}">${d.hiddenPublic ? "🔓 Hidden Member Offer Unlocked" : esc(d.publicRibbon)}</span>
                      <button type="button" class="deal-wish-btn ${isSavedDeal ? "saved" : ""}" data-save-deal="${d.id}" aria-label="Save deal">${isSavedDeal ? "♥ Saved" : "♡ Save"}</button>
                    </div>
                    <div class="deal-body">
                      <div class="deal-loc-row">
                        <div>
                          <span class="sku-code">${esc(p.sku)}</span>
                          <span class="badge ${portBadgeCls(p.fob_port)}" style="margin-left:5px;">${esc(formatPort(p.fob_port))}</span>
                        </div>
                        <span class="deal-countdown-pill">🔥 Ends in <span data-countdown-base="${d.endsInSeconds}">${timeLeftStr}</span></span>
                      </div>
                      <h3 style="font-size:1.14rem;margin-bottom:4px;">${esc(p.name)}</h3>
                      <p class="xs muted">${esc(d.tradeHook)}</p>

                      <ul class="deal-inclusions">
                        ${d.publicInclusions.map(inc => `<li><span class="deal-inc-check">✓</span><span>${esc(inc)}</span></li>`).join("")}
                      </ul>

                      <div class="deal-price-box">
                        <div class="deal-price-row">
                          <div>
                            <div class="xs muted" style="margin-bottom:2px;">Weekly Member FOB (vs. Standard Tier 2)</div>
                            <span class="deal-promo-usd">$${d.promoPrice}</span>
                            <span class="deal-std-usd">$${d.standardPrice}</span>
                            <span class="xs muted"> / unit</span>
                          </div>
                          <div style="text-align:right;">
                            <span class="deal-save-badge-mint">−${d.savingsPct}% OFF</span>
                            <div class="xs" style="color:#166534;font-weight:700;margin-top:4px;">Save ~$${d.savingsPer40hq.toLocaleString()} / 40HQ</div>
                          </div>
                        </div>
                        <div class="xs muted" style="margin-top:8px;padding-top:8px;border-top:1px solid #EAE0D2;">
                          <strong>Weekly Flex MOQ: ${d.promoMoq} units</strong> (std ${p.moq}) · ${p.cbm} CBM · ${p.load40hq} pcs / 40HQ
                        </div>
                      </div>

                      <div class="deal-slots-wrap">
                        <div style="display:flex;justify-content:space-between;" class="xs">
                          <span style="color:var(--terracotta-dark);font-weight:700;">${d.slotsLeft} of ${d.slotsTotal} container slots remaining</span>
                          <span class="muted">${esc(d.validUntil)}</span>
                        </div>
                        <div class="deal-slots-bar"><div class="deal-slots-fill" style="width:${Math.max(25, usedPct)}%"></div></div>
                      </div>

                      <div style="display:flex;gap:8px;margin-top:auto;padding-top:14px;">
                        <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-add-deal="${d.id}">+ Add Deal (${d.promoMoq} pcs) to Quote</button>
                        <button type="button" class="btn btn-outline btn-sm" data-route="product" data-product="${p.id}">View Specs</button>
                      </div>
                    </div>
                  </article>
                `;
              }

              // PUBLIC LAYER (Luxury Escapes-inspired: clear inclusions + live countdown + % savings range + blurred padlock on Hidden Offer!)
              const pubTitle = state.mode === "public-b" ? d.publicTitleB : (state.mode === "public-c" ? d.publicTitleC : d.publicTitleA);
              return `
                <article class="deal-card ${isEditorial ? "editorial-card" : ""}">
                  <div class="deal-media">
                    <img src="${esc(d.img)}" alt="${esc(pubTitle)}" class="${isHiddenBlur ? "deal-hidden-blur" : (isEditorial ? "crop-editorial-detail" : "")}" loading="lazy">
                    ${isHiddenBlur ? `
                      <div class="deal-hidden-lock-overlay">
                        <div class="deal-lock-circle">🔒</div>
                        <div style="font-size:0.78rem;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;">Hidden Trade Member Offer</div>
                        <div style="font-size:0.72rem;opacity:0.9;">Design &amp; unadvertised rate unlocked upon approval</div>
                      </div>
                    ` : ""}
                    <span class="deal-ribbon ${isHiddenBlur ? "hidden-pill" : ""}">${esc(d.publicRibbon)}</span>
                    <button type="button" class="deal-wish-btn ${isSavedDeal ? "saved" : ""}" data-save-deal="${d.id}" aria-label="Save offer">${isSavedDeal ? "♥ Saved" : "♡ Save"}</button>
                  </div>
                  <div class="deal-body">
                    <div class="deal-loc-row">
                      <span class="deal-loc-text">${esc(d.locationTag)}</span>
                      <span class="deal-countdown-pill">🔥 Ends in <span data-countdown-base="${d.endsInSeconds}">${timeLeftStr}</span></span>
                    </div>
                    <h3 style="font-size:1.14rem;margin-bottom:4px;${isEditorial ? "color:#FFF;" : ""}">${esc(pubTitle)}</h3>
                    <p class="small" style="color:${isEditorial ? "var(--ink-light-muted)" : "var(--ink-muted)"};">${esc(d.publicHeadline)}</p>

                    <ul class="deal-inclusions">
                      ${d.publicInclusions.map(inc => `<li><span class="deal-inc-check">✓</span><span>${esc(inc)}</span></li>`).join("")}
                      <li style="font-size:0.75rem;color:var(--terracotta);font-weight:700;padding-left:18px;">+ ${d.moreInclusionsCount} more trade inclusions inside</li>
                    </ul>

                    <div class="deal-save-green">
                      ${esc(d.publicSaveHeadline)}
                    </div>

                    <div class="deal-locked-strip">
                      <div>
                        <div class="xs" style="font-weight:700;color:${isEditorial ? "#F6F2EC" : "var(--ink-espresso)"};">🔒 Member-Only Rate &amp; Flex MOQ</div>
                        <div class="deal-masked-vals">${esc(d.publicMaskedRate)}</div>
                      </div>
                      <button type="button" class="btn btn-primary btn-sm" data-open-unlock-modal="${d.id}">${isHiddenBlur ? "Unlock Hidden Offer" : "Unlock Trade Rate"} →</button>
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>

          <div class="deal-footer-note">
            <div class="small">
              ${tradeOn
                ? `<strong>Weekly Trade Digest Active:</strong> Approved members receive Monday 09:00 HKT allocation alerts with exact FOB sheets and live 40HQ slot availability directly from U2 Living.`
                : `<strong>Free Trade Membership · Zero Obligation:</strong> Join 600+ active furniture buyers across 100+ countries to receive Monday 09:00 HKT weekly factory allocations &amp; hidden member-only offers.`}
            </div>
            ${!tradeOn
              ? `<button type="button" class="btn btn-dark btn-sm" data-open-unlock-modal="wk-all">Unlock Weekly Member Pricing (Free) →</button>`
              : `<button type="button" class="btn btn-sage btn-sm" data-action="openQuote">Review Active 40HQ Quote →</button>`}
          </div>
        </div>
      </section>
    `;
  }

  // HOME PAGE (Swipable 5-Slide Carousel + 4-Stat Band + Weekly Top Deals + 4 Categories + Mode-Specific Showcase + Unlock Box + Testimonials + FAQ)
  function renderHome() {
    const slides = DATA.heroSlides;
    const isEditorial = state.mode === "public-c";
    const isMoodB = state.mode === "public-b";

    // Distinct Slide 1 hero framing across Public Option A / Option B / Option C so the difference is unmistakable above the fold!
    const heroSlide1Override = {
      "public-a": {
        chip: "Option A · Collection Series",
        chipCls: "",
        title: null,
        body: null
      },
      "public-b": {
        chip: "Option B · Room Moods Only (Zero Collection Names)",
        chipCls: "chip-b",
        title: "Curated Residential & Hospitality Spaces.",
        body: "Multi-piece room installations showing aesthetic fit and material quality — zero collection names, SKU codes, or individual product details exposed publicly."
      },
      "public-c": {
        chip: "Option C · Dark Editorial Craft",
        chipCls: "chip-c",
        title: "Material Discipline & Architectural Craft.",
        body: "Deliberate dark-editorial presentation focused on tactile weaves, mineral surfaces, and audited craftsmanship — maximum design protection for trade partners."
      }
    }[state.mode] || null;

    const sectionTitleMap = {
      "public-a": { eyebrow: "Option A · Collection Series Preview", title: "Signature Collection Series", sub: "Collection-level atmosphere only — zero SKU numbers, feature lists, materials, dimensions, or pricing exposed publicly." },
      "public-b": { eyebrow: "Option B · Styled Room Installations", title: "Curated Market Installations", sub: "Multi-piece room scenes showing aesthetic and market fit without isolating individual product lines." },
      "public-c": { eyebrow: "Option C · Craftsmanship & Editorial Atmosphere", title: "Material Discipline & Craftsmanship", sub: "Moody architectural framing and close-up craftsmanship signals — deliberate luxury presentation without exposing full designs." },
      "trade": { eyebrow: "Tier 2 Trade Highlights", title: "Featured Trade SKUs", sub: "Direct access to FOB Shenzhen & FOB Ningbo container economics, MOQ tiers, and draft quote builder." }
    };
    const st = sectionTitleMap[state.mode];

    return `
      <!-- Swipable Hero Carousel Banner (Slides 1-3: Scale-Locked Live-Action Human Brand Films!) -->
      <section class="hero-carousel" id="heroCarousel" aria-roledescription="carousel" aria-label="Featured U2 Living Collections">
        <div class="carousel-track" id="carouselTrack" style="transform:translateX(-${state.slideIndex * 100}%);">
          ${slides.map((s, idx) => {
            const ov = (idx === 0 && heroSlide1Override) ? heroSlide1Override : null;
            const slideTitle = (ov && ov.title) ? ov.title : loc(s.title);
            const slideBody = (ov && ov.body) ? ov.body : loc(s.body);
            return `
            <div class="carousel-slide ${isEditorial ? "editorial-mood" : ""} ${isMoodB ? "mood-b-frame" : ""}" aria-hidden="${idx !== state.slideIndex}">
              ${s.video
                ? `<video ${idx === state.slideIndex ? "autoplay" : ""} muted loop playsinline preload="${idx === 0 ? "auto" : "metadata"}" poster="${esc(s.img)}" aria-hidden="true"><source src="${esc(s.video)}" type="video/mp4"></video><span class="hero-film-badge"><span class="hero-film-dot"></span>${esc(s.videoBadge || "Live Mood Film · AI Demo")}</span>`
                : `<img src="${esc(s.img)}" alt="${esc(slideTitle)}" ${idx === 0 ? "" : 'loading="lazy"'}>`}
              <div class="carousel-scrim"></div>
              <div class="carousel-content">
                <div class="container">
                  <div class="carousel-copy">
                    ${ov && !state.demoBarHidden ? `<div class="hero-mode-chip ${ov.chipCls}">${esc(ov.chip)}</div>` : ""}
                    <div class="eyebrow eyebrow-light">${esc(loc(s.eyebrow))}</div>
                    <h1>${esc(slideTitle)}</h1>
                    <p>${esc(slideBody)}</p>
                    <div class="carousel-ctas">
                      <button type="button" class="btn btn-primary btn-lg" ${s.cta1.route ? `data-route="${s.cta1.route}"` : ""} ${s.cta1.cat ? `data-cat="${s.cta1.cat}"` : ""}>${esc(loc(s.cta1.label))} →</button>
                      <button type="button" class="btn btn-ghost-light btn-lg" ${s.cta2.action ? `data-action="${s.cta2.action}"` : `data-route="${s.cta2.route}"`}>${esc(loc(s.cta2.label))}</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
          }).join("")}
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
      <section class="stats-band ${isEditorial ? "stats-dark" : ""}" aria-label="Key trade credentials">
        <div class="container stats-grid">
          ${t("stats").map(stItem => `
            <div class="stat-item">
              <div class="stat-num">${esc(stItem.num)}</div>
              <div class="stat-label">${esc(stItem.label)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Weekly Top Deals — Two-Layer (Public Teaser vs. Trade Member Allocation) -->
      ${renderWeeklyDealsSection()}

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
                  <div class="cat-tile-meta">${isTrade() ? esc(cat.tradeCount) : "Core Division"}</div>
                  <h3>${esc(loc(cat.name))}</h3>
                  <p>${esc(loc(cat.publicDesc))}</p>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- Mode-Specific Showcase (Public Options A/B/C OR Trade Featured SKUs) -->
      <section class="section ${isEditorial ? "section-dark" : "section-warm"}" id="publicShowcaseSection">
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
              <p class="xs muted" style="margin-top:8px;">AI-staged standard residential spaces (Living, Dining, Bedroom, Outdoor Terrace) — walk room-to-room and build a 40HQ container from the persistent side menu.</p>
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
    const portCls = portBadgeCls(p.fob_port);
    return `
      <article class="card card-interactive product-card">
        <div class="img-frame">
          <img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="product-card-top">
            <span class="sku-code">${esc(p.sku)}</span>
            <span class="badge ${portCls}">${esc(formatPort(p.fob_port))}</span>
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
    const cntByCat = c => DATA.products.filter(p => p.category === c).length;
    const cats = [
      { id: "all", label: `All Categories (${DATA.products.length})` },
      { id: "living", label: `Sofa · Recliners / Sofabed / 321 (${cntByCat("living")})` },
      { id: "bedroom", label: `Bed · Upholstered Beds & Mattress (${cntByCat("bedroom")})` },
      { id: "dining", label: `Dining · Tables & Chairs (${cntByCat("dining")})` },
      { id: "outdoor", label: `U2 Outdoor · Lounge / Balcony / Pods (${cntByCat("outdoor")})` }
    ];
    const ports = ["all", "shenzhen", "ningbo"];

    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:16px;">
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

          <div class="alert-box alert-info" style="margin-bottom:20px;padding:10px 14px;font-size:0.8rem;">
            <span>📋</span>
            <div><strong>Illustrative Hero Set (${DATA.products.length} SKUs Shown):</strong> Sample FOB, CBM, MOQ &amp; tier pricing are loaded here for live Quote Drawer demonstration. The production Trade Catalogue supports all <strong>200+ U2 Living SKUs</strong> once U2 Living signs off the Wave 4 Product Master.</div>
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
                  ${ports.map(pt => `<button type="button" class="filter-chip ${state.filterPort === pt ? "active" : ""}" data-filter-port="${esc(pt)}"><span>${pt === "all" ? "All Ports (Shenzhen & Ningbo)" : esc(formatPort(pt))}</span></button>`).join("")}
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
      if (state.filterPort !== "all" && p.fob_port !== state.filterPort) return false;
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
    const portCls = portBadgeCls(p.fob_port);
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
                  <span class="badge ${portCls}">${esc(formatPort(p.fob_port))} (${esc(p.hub)})</span>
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
                  <tr><th>FOB Loading Port</th><td>${esc(formatPort(p.fob_port))} (${esc(p.hub)} factory hub)</td></tr>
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
      ${belowMoq ? `<div class="xs" style="color:var(--amber);margin-top:6px;font-weight:600;">⚠ Below SKU MOQ (${p.moq} units) — mixed-container exception requires U2 Living confirmation.</div>` : ""}
    `;
  }

  function destroyPanoViewer() {
    if (state.panoViewer) {
      try { state.panoViewer.destroy(); } catch (_) {}
      state.panoViewer = null;
    }
  }

  function mountPanoViewer() {
    destroyPanoViewer();
    const stage = document.getElementById("panoStage");
    if (!stage || !window.U2Pano360) return;
    const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
    state.panoViewer = window.U2Pano360.createViewer(stage, {
      panoKey: room.panoKey,
      panoSrc: room.img,
      initYawDeg: room.initYaw || 0,
      initPitchDeg: room.initPitch || -12,
      initFov: room.initFov || 76
    });
  }

  function renderShowroomDockInner() {
    const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
    const hs = room.hotspots[state.showroomHotspotIdx] || room.hotspots[0];
    const prod = getProduct(hs.productId);
    const tradeOn = isTrade();
    const qs = getQuoteStats();

    const swatches = hs.swatches || prod.swatches.map(s => ({ name: s, hex: "#C8B8A2" }));
    const activeSwatch = swatches[state.showroomSwatchIdx] || swatches[0];
    const sizes = hs.sizes || [{ label: "Standard", dims: prod.dims, cbm: prod.cbm, load40hq: prod.load40hq, priceDelta: 0 }];
    const activeSize = sizes[state.showroomSizeIdx] || sizes[0];
    const unitFob = Math.max(45, prod.tier2Price + (activeSize.priceDelta || 0));
    const addQty = state.showroomQty != null ? state.showroomQty : prod.moq;
    const addCbm = (activeSize.cbm * addQty).toFixed(2);

    return `
      <div class="dock-tabs" role="tablist">
        <button type="button" class="dock-tab ${state.showroomDockTab === "inspect" ? "active" : ""}" data-dock-tab="inspect">
          Piece Details (${state.showroomHotspotIdx + 1}/${room.hotspots.length})
        </button>
        <button type="button" class="dock-tab ${state.showroomDockTab === "container" ? "active" : ""}" data-dock-tab="container">
          ${tradeOn ? `40HQ Container (${state.quote.length})` : "🔒 40HQ Container"}
        </button>
      </div>

      <div class="dock-body">
        ${state.showroomDockTab === "container" ? (
          tradeOn ? `
            <div class="cbm-box" style="margin-top:0;margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
                <span><strong>Live 40HQ Fill</strong> (68 CBM)</span>
                <strong>${qs.totalCbm.toFixed(1)} CBM (${qs.fillPct}%)</strong>
              </div>
              <div class="cbm-bar-track"><div class="cbm-bar-fill ${qs.overCapacity ? "over" : ""}" style="width:${qs.fillPct}%"></div></div>
              <div class="xs muted">${qs.overCapacity ? "Exceeds 1× 40HQ — split into 2 containers." : `${(CBM_40HQ - qs.totalCbm).toFixed(1)} CBM free · Keep dragging 360° & walking rooms!`}</div>
            </div>

            ${qs.isMultiPort ? `
              <div class="alert-box alert-warn" style="margin-bottom:10px;padding:9px 11px;font-size:0.75rem;">
                <span>⚠</span>
                <div><strong>Mixed Ports:</strong> FOB Shenzhen + FOB Ningbo items in one quote (~1,300 km apart).</div>
              </div>
            ` : ""}

            ${renderContainerFillerPanel(qs)}

            <div style="max-height:210px;overflow-y:auto;margin-top:10px;">
              ${state.quote.map((item, idx) => {
                const qp = getProduct(item.productId);
                const up = item.promoPrice != null ? item.promoPrice : getUnitPrice(qp, item.qty);
                return `
                  <div class="dock-quote-mini">
                    <div>
                      <strong>${esc(qp.sku)}</strong> <span class="xs muted">× ${item.qty}</span>
                      <div class="xs muted">${esc(item.swatch)} · ${(qp.cbm * item.qty).toFixed(1)} CBM</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <strong>$${(up * item.qty).toLocaleString()}</strong>
                      <button type="button" class="icon-close" style="width:22px;height:22px;font-size:0.72rem;" data-sr-q-del="${idx}" aria-label="Remove">✕</button>
                    </div>
                  </div>
                `;
              }).join("") || `<p class="xs muted">No pieces added yet — click any hotspot in the 360° room.</p>`}
            </div>

            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
              <span class="xs muted">Est. FOB Total</span>
              <strong style="font-family:var(--font-serif);font-size:1.18rem;">$${qs.totalUsd.toLocaleString()} USD</strong>
            </div>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" id="srSubmitRfqBtn">Send RFQ to U2 Living</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="openQuote">Full Drawer</button>
            </div>
          ` : `
            <div class="alert-box alert-info" style="margin-bottom:14px;">
              <span>🔒</span>
              <div><strong>Trade Member Container Builder:</strong> Sign in to add pieces directly while walking 360° room-to-room and auto-fill unused 40HQ CBM space.</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-bottom:8px;" data-sr-mode="trade">Preview Trade Side Menu →</button>
            <button type="button" class="btn btn-outline btn-sm" style="width:100%;" data-route="apply">${esc(t("btnApply"))} →</button>
          `
        ) : (
          tradeOn ? `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
              <span class="sku-code">${esc(prod.sku)}</span>
              <span class="badge ${portBadgeCls(prod.fob_port)}">${esc(formatPort(prod.fob_port))}</span>
            </div>
            <div class="img-frame" style="border-radius:10px;aspect-ratio:16/9;margin-bottom:10px;">
              <img src="${esc(activeSwatch.img || prod.img)}" alt="${esc(prod.name)}" class="${activeSwatch.img ? "" : (prod.cropClass || "")}">
            </div>
            <h3 style="font-size:1.08rem;margin-bottom:4px;">${esc(prod.name)}</h3>
            <p class="xs muted">${esc(hs.materialNote || prod.tagline)}</p>

            <div style="margin-top:11px;">
              <div class="xs" style="font-weight:700;">Material &amp; Color: <span style="color:var(--terracotta-dark);">${esc(activeSwatch.name)}</span></div>
              <div class="swatch-row">
                ${swatches.map((sw, idx) => `
                  <button type="button" class="swatch-pill ${idx === state.showroomSwatchIdx ? "active" : ""}" data-sr-swatch="${idx}">
                    <span class="swatch-dot" style="background:${esc(sw.hex)};"></span>
                    <span>${esc(sw.name)}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div style="margin-top:11px;">
              <div class="xs" style="font-weight:700;">Size / Configuration: <span class="muted">${esc(activeSize.dims)}</span></div>
              <div class="size-row">
                ${sizes.map((sz, idx) => `
                  <button type="button" class="size-pill ${idx === state.showroomSizeIdx ? "active" : ""}" data-sr-size="${idx}">${esc(sz.label)}</button>
                `).join("")}
              </div>
            </div>

            <div class="deal-price-box" style="margin-top:12px;padding:10px 12px;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <div>
                  <span class="xs muted">Tier 2 FOB · </span>
                  <strong style="font-family:var(--font-serif);font-size:1.3rem;color:var(--terracotta-dark);">$${unitFob}</strong>
                  <span class="xs muted">/unit</span>
                </div>
                <span class="xs"><strong>${activeSize.cbm} CBM</strong> · ${activeSize.load40hq}/40HQ</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:8px;border-top:1px solid #EAE0D2;">
                <div class="qty-ctrl">
                  <button type="button" class="qty-btn" data-sr-qty-delta="-5" aria-label="Decrease">−</button>
                  <input type="text" class="qty-num" value="${addQty}" readonly aria-label="Qty">
                  <button type="button" class="qty-btn" data-sr-qty-delta="5" aria-label="Increase">+</button>
                </div>
                <div class="xs" style="text-align:right;">
                  <strong>${addCbm} CBM</strong> · $${(unitFob * addQty).toLocaleString()}
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:7px;margin-top:12px;">
              <button type="button" class="btn btn-primary btn-sm" style="width:100%;" id="srAddContainerBtn">
                + Add ${addQty} pcs to 40HQ Container (Stay in 360°)
              </button>
              <div style="display:flex;gap:7px;">
                <button type="button" class="btn btn-sage btn-sm" style="flex:1;" id="srContactSalesBtn">Contact U2 Living</button>
                <button type="button" class="btn btn-outline btn-sm" data-route="product" data-product="${prod.id}">Full Specs</button>
              </div>
            </div>
          ` : `
            <span class="badge badge-terracotta" style="margin-bottom:8px;">360° Hotspot #${state.showroomHotspotIdx + 1} · ${esc(loc(room.name))}</span>
            <h3 style="margin-bottom:6px;">${esc(hs.publicSeries)}</h3>
            <p class="small muted">Drag anywhere in the room to look 360° and click glowing floor rings to walk room-to-room. Exact SKU codes, material swatches, dimensions, and FOB pricing stay protected for approved trade members.</p>
            <div class="alert-box alert-info" style="margin-top:12px;">
              <span>🔒</span>
              <div>Approved trade members unlock <strong>real close-up photos, material &amp; color switchers, multi-size CBM specs, Contact U2 Living, and live 40HQ container building</strong> right in this side panel.</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px;">
              <button type="button" class="btn btn-primary btn-sm" data-sr-mode="trade">Preview Trade Side Menu Live →</button>
              <button type="button" class="btn btn-dark btn-sm" data-route="apply">${esc(t("btnApply"))} (2 Min) →</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="openOtp">${esc(t("btnSignIn"))}</button>
            </div>
          `
        )}
      </div>
    `;
  }

  function refreshShowroomDockOnly() {
    const dock = document.getElementById("showroomDock");
    if (dock) dock.innerHTML = renderShowroomDockInner();
    const qs = getQuoteStats();
    const cbmHud = document.getElementById("srCbmHud");
    if (cbmHud) cbmHud.textContent = `📦 40HQ: ${qs.totalCbm.toFixed(1)}/${CBM_40HQ} CBM (${qs.fillPct}%)`;
    document.querySelectorAll("#panoOverlay .hotspot").forEach((el, i) => {
      el.classList.toggle("active", i === state.showroomHotspotIdx);
    });
    renderHeader();
  }

  // TRUE 360° VIRTUAL SHOWROOM (Zillow 3D Home Style — AI-Generated 2K Equirectangular Spheres + Persistent Side Menu!)
  function renderShowroom() {
    const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
    const tradeOn = isTrade();
    const qs = getQuoteStats();

    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:14px;">
            <div class="section-head-copy">
              <div class="eyebrow">Phase 3 Prototype Preview · True 360° AI Virtual Showroom</div>
              <h1 style="font-size:clamp(1.75rem,3vw,2.35rem);">${esc(t("showroomTitle"))}</h1>
              <p class="muted" style="margin-top:6px;">Drag 360° to look around every room, scroll to zoom in, and click glowing floor circles to walk smoothly between rooms — powered by AI-generated 360° panoramas anchored to U2 Living's real products ($0/mo Matterport fee).</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              ${tradeOn
                ? `<button type="button" class="btn btn-outline btn-sm" data-sr-mode="public-a">Switch to Public View</button>`
                : `<button type="button" class="btn btn-primary btn-sm" data-sr-mode="trade">Preview Trade Side Menu →</button>`}
            </div>
          </div>

          <div class="alert-box alert-info" style="margin-bottom:14px;padding:9px 14px;font-size:0.79rem;">
            <span>🗓️</span>
            <div><strong>Phase 3 Roadmap Alignment:</strong> Working WebGL 360° proof-of-concept with <strong>4 AI-staged sample rooms</strong> (textures inlined for offline demo; lazy-loaded per room in production). Full room suite &amp; Sanity CMS hotspot management ship in <strong>Phase 3</strong>.</div>
          </div>

          <div class="showroom-topbar">
            <div class="showroom-tabs" role="tablist" aria-label="Walk between 360° rooms">
              ${DATA.showroomRooms.map((r, i) => `
                <button type="button" class="showroom-tab ${i === state.showroomRoomIdx ? "active" : ""}" data-room="${i}">
                  ${i + 1}. ${esc(loc(r.name))}
                </button>
              `).join("")}
            </div>
            <span class="xs muted">🖱 Drag 360° to look around · Scroll to zoom · Click white floor circles to walk to next room</span>
          </div>

          <div class="showroom-wrap">
            <!-- LEFT: TRUE 60 FPS GPU WebGL 360° Equirectangular Sphere -->
            <div class="showroom-stage" id="panoStage">
              <canvas class="pano-canvas"></canvas>

              <div class="showroom-hud-top">
                <span class="showroom-hud-pill">🌐 360° AI Room · ${esc(room.scale || loc(room.name))}</span>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  ${tradeOn ? `
                    <button type="button" class="showroom-hud-btn" id="srCbmHud" data-dock-tab="container">
                      📦 40HQ: ${qs.totalCbm.toFixed(1)}/${CBM_40HQ} CBM (${qs.fillPct}%)
                    </button>
                  ` : `<span class="showroom-hud-pill">🔒 Public 360° Mode</span>`}
                </div>
              </div>

              <!-- 3D-Projected Spherical Hotspots & Zillow Glowing Floor Walk Rings -->
              <div class="pano-overlay" id="panoOverlay">
                ${room.hotspots.map((h, i) => `
                  <button type="button" class="hotspot ${i === state.showroomHotspotIdx ? "active" : ""}"
                    data-hotspot="${i}" data-yaw="${h.yaw}" data-pitch="${h.pitch}"
                    title="${esc(tradeOn ? getProduct(h.productId).name : h.publicSeries)}"
                    aria-label="Inspect ${esc(h.publicSeries)}">
                    ${i + 1}
                  </button>
                `).join("")}
                ${(room.doors || []).map(d => `
                  <button type="button" class="zillow-floor-ring"
                    data-walk-room="${d.targetRoom}" data-yaw="${d.yaw}" data-pitch="${d.pitch}"
                    aria-label="${esc(d.label)}">
                    <span class="zillow-ring-label">👣 ${esc(d.label)}</span>
                    <span class="zillow-ring-oval"></span>
                  </button>
                `).join("")}
              </div>

              <div class="showroom-hud-bottom">
                <div class="pano-controls">
                  <div class="pano-compass" title="360° Compass Heading"><div class="pano-compass-needle"></div></div>
                  <button type="button" class="pano-ctrl-btn" id="panoZoomInBtn" title="Zoom In">+</button>
                  <button type="button" class="pano-ctrl-btn" id="panoZoomOutBtn" title="Zoom Out">−</button>
                  <button type="button" class="pano-ctrl-btn" id="panoResetBtn" title="Reset 360° View">⟲</button>
                </div>
                <span class="showroom-hud-pill">↔ Drag to look 360° · Spin to find floor rings</span>
              </div>
            </div>

            <!-- RIGHT: Persistent Docked Side Menu (Updates with ZERO WebGL reset!) -->
            <aside class="showroom-dock" id="showroomDock" aria-label="Persistent Showroom Side Menu">
              ${renderShowroomDockInner()}
            </aside>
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
            <div class="card"><div class="card-body"><div class="eyebrow">Stage 03</div><h3>Pre-Shipment AQL &amp; Drop Test</h3><p class="small muted" style="margin-top:6px;">Transit carton drop tests, moisture barrier inspection, and third-party SGS / BV sign-off where required.</p></div></div>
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
              <div class="eyebrow">Established 1996 · 30+ Years in B2B Furniture</div>
              <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem);margin-bottom:14px;">30+ Years Bridging Asian Craftsmanship &amp; Global Retail Floors.</h1>
              <p class="muted">Founded in 1996, U2 Living serves over 600 active customers across 100+ countries — spanning North &amp; South America, Europe, the Middle East, Asia, Africa, and Oceania across our proprietary <strong>bono</strong>, <strong>EUROLINE</strong>, <strong>U2 Dining</strong>, <strong>U2 Bedroom / SleepMaster</strong>, and <strong>U2 Outdoor</strong> lines.</p>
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
              <h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem);">Contact U2 Living</h1>
              <p class="muted" style="margin-top:8px;">Reach U2 Living by email, WhatsApp Business, or WeCom. Factory visits in Dongguan and Haining are arranged by appointment for verified trade accounts.</p>
            </div>
          </div>

          <div class="grid-3" style="margin-bottom:28px;">
            <div class="card"><div class="card-body">
              <div class="eyebrow">Headquarters &amp; Sales</div>
              <h3>U2 Living Direct Contact</h3>
              <p class="small muted" style="margin-top:8px;">Direct support for trade onboarding, container quoting, compliance documentation, and production scheduling.</p>
              <p class="small" style="margin-top:10px;"><strong>Email:</strong> Sales@u2living.com<br><strong>Phone:</strong> +86 769 27380293<br><strong>Hours:</strong> Mon–Fri, 09:00–18:00 HKT</p>
            </div></div>
            <div class="card"><div class="card-body">
              <div class="eyebrow">Instant Messaging</div>
              <h3>WhatsApp &amp; WeChat Official</h3>
              <div style="display:flex;gap:14px;align-items:center;margin-top:10px;">
                <img src="assets/u2-wechat-qr.png" alt="U2 Living Official WeChat QR" style="width:86px;height:86px;border-radius:8px;border:1px solid var(--border);flex-shrink:0;">
                <div>
                  <p class="small" style="margin-bottom:6px;"><strong>WhatsApp / WeCom:</strong><br>U2 Living Official Contact (TBC)</p>
                  <button type="button" class="btn btn-sage btn-sm" id="waClickBtn">Open WhatsApp</button>
                </div>
              </div>
            </div></div>
            <div class="card"><div class="card-body">
              <div class="eyebrow">Regional Network</div>
              <h3>Dongguan · Haining · Global</h3>
              <p class="small muted" style="margin-top:8px;">QC &amp; sample hubs in Dongguan (FOB Shenzhen) and Haining fabric/outdoor office (FOB Ningbo), serving 600+ customers across 100+ countries since 1996.</p>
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
              <p class="muted">We have logged the trade registration for <strong>${esc(state.apply.company || "your company")}</strong> (${esc(state.apply.market)}). U2 Living reviews applications manually within <strong>2–3 business days</strong>.</p>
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
                  <strong>Phase 1 Verification &amp; Privacy:</strong> No document upload is required online today — U2 Living verifies business registration directly during review. Declined application records are automatically purged after <strong>12 months</strong> under HK PDPO baseline retention rules.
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
                    <button type="button" class="btn btn-primary btn-sm" id="dashQuoteEditBtn">Edit &amp; Download U2 RFQ PDF</button>
                  </div>

                  <div class="cbm-box" style="margin-top:8px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.85rem;">
                      <span><strong>40HQ Container Fill:</strong> ${qs.totalCbm.toFixed(2)} / ${CBM_40HQ} CBM</span>
                      <strong>${qs.fillPct}%</strong>
                    </div>
                    <div class="cbm-bar-track"><div class="cbm-bar-fill ${qs.overCapacity ? "over" : ""}" style="width:${qs.fillPct}%"></div></div>
                    <div class="xs muted">Ports in draft: ${qs.ports.map(pt => esc(formatPort(pt))).join(" + ") || "None"} · Est. FOB Total: <strong>$${qs.totalUsd.toLocaleString()}</strong></div>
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

                  ${renderContainerFillerPanel(qs)}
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
                          <div class="xs muted">$${p.tier2Price} · ${esc(formatPort(p.fob_port))}</div>
                          <button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px;" data-route="product" data-product="${p.id}">Open Specs</button>
                        </div>
                      </div>
                    `).join("")}
                    <div class="xs muted" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
                      <strong>Production Architecture Note:</strong> This interactive queue is a visual prototype. In production, U2 Living's TOTP-protected Admin Console (<code>/admin</code>) and Sanity Studio CMS (<code>/studio</code>) run separately behind mandatory two-factor authentication.
                    </div>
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
                  <p class="xs muted" style="margin-top:10px;">Note: Confirmed container POs, PI invoices, and shipment tracking are handled directly via your HK U2 Living Contact (ERP portal sync is scheduled for Phase 4).</p>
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
                  <p class="xs muted">U2 Living · Direct Trade Contact</p>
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

  // SMART CONTAINER-FILLER ENGINE (Matches same FOB port & fills unused 40HQ CBM!)
  function getFillerSuggestions(qs) {
    const remaining = CBM_40HQ - qs.totalCbm;
    if (remaining < 1.5) return [];
    const targetPort = qs.ports.includes("shenzhen") ? "shenzhen" : (qs.ports[0] || "shenzhen");
    const candidates = DATA.products.filter(p => p.isFiller && p.fob_port === targetPort);
    const out = [];
    for (const p of candidates) {
      const maxFit = Math.floor((remaining * 0.92) / p.cbm);
      if (maxFit < 4) continue;
      // Pick clean carton-friendly batch up to maxFit (prefer MOQ or half remaining CBM)
      const ideal = Math.min(maxFit, Math.max(p.moq, Math.floor((remaining * 0.48) / p.cbm)));
      const qty = Math.max(4, Math.floor(ideal / 4) * 4);
      const addCbm = qty * p.cbm;
      const unitPrice = getUnitPrice(p, qty);
      const addUsd = qty * unitPrice;
      const newPct = Math.min(100, Math.round(((qs.totalCbm + addCbm) / CBM_40HQ) * 100));
      out.push({ p, qty, addCbm, addUsd, newPct });
    }
    return out;
  }

  function renderContainerFillerPanel(qs) {
    const suggestions = getFillerSuggestions(qs);
    if (!suggestions.length) return "";
    const remaining = (CBM_40HQ - qs.totalCbm).toFixed(1);
    const portLabel = formatPort(suggestions[0].p.fob_port);
    return `
      <div class="filler-panel">
        <div class="filler-panel-head">
          <span>💡 Smart Container-Filler (${remaining} CBM unused · ${esc(portLabel)})</span>
          <span class="badge badge-sage">Zero Extra Sea Freight</span>
        </div>
        <div class="xs muted" style="margin-bottom:6px;">Top up unused space in this 40HQ with compact same-port bestsellers to lower landed freight per unit:</div>
        ${suggestions.map(s => `
          <div class="filler-row">
            <div class="filler-row-info">
              <strong>${esc(s.p.sku)} · ${esc(s.p.name)}</strong><br>
              <span class="muted">${s.p.cbm} CBM/pc · +${s.qty} pcs = <strong>+${s.addCbm.toFixed(1)} CBM</strong> (→ ${s.newPct}% fill) · <strong>+$${s.addUsd.toLocaleString()} FOB</strong></span>
            </div>
            <button type="button" class="btn btn-sage btn-sm" data-add-filler="${s.p.id}" data-filler-qty="${s.qty}">+ Add ${s.qty}</button>
          </div>
        `).join("")}
      </div>
    `;
  }

  // QUOTE DRAWER (with 40HQ CBM Meter, Multi-Port Warning, MOQ Check & Live Smart Container-Filler!)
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

      ${renderContainerFillerPanel(qs)}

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
        const unitPrice = item.promoPrice != null ? item.promoPrice : getUnitPrice(p, item.qty);
        const effMoq = item.promoMoq != null ? item.promoMoq : p.moq;
        const belowMoq = item.qty < effMoq;
        const step = effMoq >= 50 ? 10 : 5;
        return `
          <div class="quote-item">
            <img src="${esc(p.img)}" alt="${esc(p.name)}" class="${p.cropClass || ""}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <div>
                  <span class="sku-code">${esc(p.sku)}</span>
                  <span class="badge ${portBadgeCls(p.fob_port)}" style="margin-left:4px;font-size:0.65rem;padding:2px 6px;">${esc(formatPort(p.fob_port))}</span>
                  ${item.weeklyDeal ? `<span class="badge badge-terracotta" style="margin-left:4px;font-size:0.63rem;padding:2px 6px;">Weekly Deal</span>` : ""}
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
                  <div class="xs muted">$${unitPrice}/unit${item.weeklyDeal ? " (Weekly)" : ""}</div>
                </div>
              </div>
              ${belowMoq ? `<div class="xs" style="color:var(--amber);font-weight:600;margin-top:5px;">⚠ Below MOQ (${effMoq} units)</div>` : ""}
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
        <button type="button" class="btn btn-primary" style="flex:1;" id="submitQuoteBtn">Send RFQ to U2 Living</button>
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
          <div class="xs"><strong>QQ / 163 / Corporate Firewall Note:</strong> If a verification code does not arrive within 60 seconds, message U2 Living on <strong>WhatsApp Business</strong> or <strong>WeCom</strong> for manual verification.</div>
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
      <p class="small muted">U2 Living processes B2B trade inquiries solely for account verification, wholesale quoting, and shipment logistics. Declined trade applications are retained for a maximum of <strong>12 months</strong> before deletion.</p>
      <h4 style="margin:14px 0 6px;">Confidential Trade Pricing &amp; Anti-Scraping Terms</h4>
      <p class="small muted">Approved trade accounts agree not to republish U2 Living wholesale price sheets, SKU dimensions, or gated product documentation to public marketplaces or third-party factories.</p>
      <h4 style="margin:14px 0 6px;">Legacy Category Notice</h4>
      <p class="small muted">U2 Living focuses on four core furniture divisions (Motion &amp; Living, Contemporary Dining, U2 Italia Bedroom, U2 Outdoor). Legacy inquiries for archived Electrical or Accessories lines are handled directly via <code>trade@u2living.com</code>.</p>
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

  function renderUnlockDealModal() {
    const deal = (DATA.weeklyDeals || []).find(d => d.id === state.activeUnlockDealId);
    const body = document.getElementById("unlockDealModalBody");
    if (!body) return;
    const titleLine = deal ? `${deal.publicTitleA} (Save up to ${deal.savingsPct}%)` : "All 4 Weekly Factory Allocations (Up to 14% Off Standard Tier 2)";
    body.innerHTML = `
      <div class="badge badge-terracotta" style="margin-bottom:10px;">${deal && deal.hiddenPublic ? "🔒 Hidden Member-Only Offer" : "🔥 Weekly Trade Allocation"}</div>
      <div style="font-weight:700;font-size:0.98rem;margin-bottom:10px;">${esc(titleLine)}</div>
      <ul class="deal-inclusions" style="margin-bottom:12px;">
        <li><span class="deal-inc-check">✓</span><span>Unlock weekly factory-direct FOB rates &amp; reduced Flex MOQs</span></li>
        <li><span class="deal-inc-check">✓</span><span>Reveal hidden flagship designs &amp; 200+ trade SKUs with 40HQ calculator</span></li>
        <li><span class="deal-inc-check">✓</span><span>Receive Monday 09:00 HKT early access &amp; priority fabric swatch kit</span></li>
      </ul>
      <div class="unlock-trust-row">
        <span>🏛 Est. 1996</span>
        <span>🌍 600+ Active Customers</span>
        <span>✓ 100+ Countries</span>
      </div>
      <div class="field">
        <label for="unlockEmailInput">Company Email Address</label>
        <input id="unlockEmailInput" class="input" type="email" value="${esc(state.apply.email)}" placeholder="buyer@yourfurniturestore.com">
        <div class="xs muted" style="margin-top:4px;">We'll check if you already have a trade account or pre-fill your 2-minute application.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
        <button type="button" class="btn btn-primary" style="width:100%;" id="unlockDealContinueBtn">Continue to Unlock Trade Pricing →</button>
        <button type="button" class="btn btn-outline btn-sm" style="width:100%;" id="unlockDealOtpBtn">Already Approved? Sign In with 6-Digit OTP</button>
      </div>
    `;
  }

  // Drawer & Modal Controls
  function closeOverlays() {
    document.getElementById("backdrop").classList.remove("open");
    document.getElementById("quoteDrawer").classList.remove("open");
    document.getElementById("otpModal").classList.remove("open");
    document.getElementById("legalModal").classList.remove("open");
    const udm = document.getElementById("unlockDealModal");
    if (udm) udm.classList.remove("open");
  }
  function openUnlockDealModal(dealId) {
    closeOverlays();
    state.activeUnlockDealId = dealId;
    renderUnlockDealModal();
    document.getElementById("backdrop").classList.add("open");
    const udm = document.getElementById("unlockDealModal");
    if (udm) udm.classList.add("open");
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
      clearTimeout(state.carouselTimer);
      clearInterval(state.carouselTimer);
      state.carouselTimer = null;
    }
  }
  function startCarouselTimer() {
    stopCarouselTimer();
    if (state.route !== "home" || state.carouselPaused) return;
    const activeSlide = DATA.heroSlides[state.slideIndex];
    const delay = activeSlide && activeSlide.dwellMs ? activeSlide.dwellMs : (activeSlide && activeSlide.video ? 12500 : 6000);
    state.carouselTimer = setTimeout(() => {
      goToSlide((state.slideIndex + 1) % DATA.heroSlides.length);
      startCarouselTimer();
    }, delay);
  }
  function goToSlide(idx) {
    const total = DATA.heroSlides.length;
    state.slideIndex = ((idx % total) + total) % total;
    const track = document.getElementById("carouselTrack");
    if (track) {
      track.style.transform = `translateX(-${state.slideIndex * 100}%)`;
      const slides = track.querySelectorAll(".carousel-slide");
      slides.forEach((el, i) => {
        const isCurrent = i === state.slideIndex;
        el.setAttribute("aria-hidden", String(!isCurrent));
        const vid = el.querySelector("video");
        if (vid) {
          if (isCurrent) {
            try { vid.currentTime = 0; vid.play().catch(() => {}); } catch (_) {}
          } else {
            try { vid.pause(); } catch (_) {}
          }
        }
      });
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

  // =========================================================================
  // CIFF GUANGZHOU BOOTH APP (fair.u2living.com — Silent Visitor QR + 6 PM Vetting!)
  // =========================================================================
  function renderFairApp() {
    const f = state.fair;
    const tierMeta = {
      t1: { title: "Tier 1 · Minimal QR Pull (3–5 Days)", cost: "HKD 2K–5K setup · ~HKD 0–300/mo", desc: "Per-product acrylic QR plaques → mobile shortlist → 1-step form → safe photo recap + daily 6 PM email list. Fastest low-risk entry if timeline is tight." },
      t2: { title: "Tier 2 · Qualified Capture (Recommended · 8–12 Days)", cost: "HKD 6K–12K (reuse tablets) · or 18K–30K w/ new iPads", desc: "Everything in Tier 1 + 3-question Hot/Warm/Cold auto-scoring, WeChat/WhatsApp routing, Live Trending Products dashboard, Swatch Kit filter & 1-click Trade Portal unlock." },
      t3: { title: "Tier 3 · Premium Interactive (Defer to Autumn 2027+)", cost: "HKD 75K–150K+ setup · 30–50 days", desc: "55-inch touchscreen sofa configurator, live Dongguan 3D showroom feed & paid HubSpot Marketing Hub. Best parked until Tier 2 proves ROI at Spring CIFF." }
    }[f.tierPlan];

    const hotCount = f.leads.filter(l => l.tier === "A").length;
    const maxScan = Math.max(...f.pieceScans.map(p => p.scans), 1);

    const visitorPhoneHtml = f.visitorStep === "browse" ? `
      <div style="background:var(--terracotta-soft);border:1px solid #E8C5B9;border-radius:8px;padding:8px 10px;margin-bottom:10px;font-size:0.75rem;color:var(--ink-espresso);">
        <strong>Zero Paper Specs · Zero Sales Pitch:</strong> Tap pieces you like at our booth to save them privately to your phone.
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        ${f.pieceScans.map((pc, i) => {
          const saved = f.savedPieces.includes(pc.name);
          return `
            <div style="display:grid;grid-template-columns:56px 1fr auto;gap:9px;align-items:center;background:#FFF;border:1px solid var(--border);border-radius:8px;padding:7px;">
              <img src="${esc(pc.img)}" alt="${esc(pc.name)}" style="width:56px;height:42px;object-fit:cover;border-radius:5px;">
              <div>
                <div style="font-weight:700;font-size:0.8rem;line-height:1.2;">${esc(pc.name)}</div>
                <div class="xs muted" style="font-size:0.7rem;">${esc(pc.cat)} · 🔒 Specs via Trade Access</div>
              </div>
              <button type="button" class="btn btn-sm ${saved ? "btn-sage" : "btn-outline"}" style="padding:5px 9px;font-size:0.72rem;" data-fair-toggle-piece="${i}">${saved ? "✓ Saved" : "+ Save"}</button>
            </div>
          `;
        }).join("")}
      </div>
      <button type="button" class="btn btn-primary" style="width:100%;" id="fairGoUnlockBtn">
        Send My Shortlist (${f.savedPieces.length}) &amp; Unlock Swatch Kit →
      </button>
      <div class="xs muted" style="text-align:center;margin-top:7px;font-size:0.7rem;">No login to browse · Instant photo recap on WeChat / WhatsApp / Email</div>
    ` : f.visitorStep === "unlock" ? `
      <button type="button" class="btn btn-outline btn-sm" style="margin-bottom:10px;padding:4px 9px;font-size:0.72rem;" id="fairBackBrowseBtn">← Back to Booth Pieces</button>
      <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">30-Sec Shortlist &amp; Container Spec Request</div>
      <p class="xs muted" style="margin-bottom:10px;">Instant photo recap sent now (zero heavy brochures). Full CBM &amp; FOB pricing sent within 24h after U2 Living verification.</p>
      <button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:9px;" id="fairAutofillVisitorBtn">⚡ Autofill Demo Silent Buyer (Overseas Retailer)</button>
      <div class="form-grid" style="gap:7px;">
        <div class="field" style="margin-bottom:8px;">
          <label for="fvName">Your Name *</label>
          <input id="fvName" class="input" type="text" placeholder="e.g. James Patel" value="${esc(f.vName)}">
        </div>
        <div class="field" style="margin-bottom:8px;">
          <label for="fvCompany">Company / Retail Store *</label>
          <input id="fvCompany" class="input" type="text" placeholder="Company Name" value="${esc(f.vCompany)}">
        </div>
      </div>
      <div style="font-size:0.74rem;font-weight:700;color:var(--ink-secondary);margin-bottom:4px;">Preferred Channel (1-Tap)</div>
      <div class="tier-selector" style="margin-bottom:8px;">
        ${["WeChat", "WhatsApp", "Email"].map(ch => `
          <button type="button" class="tier-btn ${f.vChannel === ch ? "active-a" : ""}" data-fair-channel="${ch}">${ch}</button>
        `).join("")}
      </div>
      <div class="field" style="margin-bottom:8px;">
        <label for="fvContact">${esc(f.vChannel)} ID / Number / Email *</label>
        <input id="fvContact" class="input" type="text" placeholder="${f.vChannel === "Email" ? "buyer@store.com" : f.vChannel === "WeChat" ? "WeChat ID" : "+61 ..."}" value="${esc(f.vContact)}">
      </div>
      <div class="form-grid" style="gap:7px;">
        <div class="field" style="margin-bottom:8px;">
          <label for="fvMarket">Target Market</label>
          <select id="fvMarket" class="select">
            ${["Australia / Pacific", "Europe / UK", "North America", "Latin America", "Middle East", "Southeast Asia", "Mainland China"].map(m => `<option ${f.vMarket === m ? "selected" : ""}>${m}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="margin-bottom:8px;">
          <label for="fvOrderSize">Typical Order Size</label>
          <select id="fvOrderSize" class="select">
            ${["Multi-Container (2+ 40HQ)", "Container (1× 40HQ)", "Small Retail (<20 pcs)", "Sample / Single Piece"].map(o => `<option ${f.vOrderSize === o ? "selected" : ""}>${o}</option>`).join("")}
          </select>
        </div>
      </div>
      <button type="button" class="btn btn-sage" style="width:100%;" id="fairVisitorSubmitBtn">Send Safe Photo Recap &amp; Request Trade Specs →</button>
    ` : `
      <div style="background:#EEF7F1;border:1.5px solid var(--sage);border-radius:10px;padding:12px;margin-bottom:10px;">
        <span class="badge badge-sage" style="margin-bottom:6px;">✓ Stage 1 Sent (60 Sec · Zero Spec Leak)</span>
        <div style="font-weight:700;font-size:0.92rem;margin-bottom:4px;">Your Visual Booth Shortlist Is Ready!</div>
        <p class="xs muted" style="margin-bottom:8px;">Sent to <strong>${esc(f.vChannel)} (${esc(f.vContact)})</strong>: Clean lifestyle photos of your ${f.savedPieces.length} saved pieces — zero SKU codes or FOB prices exposed before vetting.</p>
        <div style="background:#FFF;border:1px dashed var(--terracotta);border-radius:8px;padding:9px;text-align:center;">
          <div class="xs muted">Show at U2 Booth Reception for Free 2027 Fabric Swatch Kit:</div>
          <div style="font-family:Consolas,monospace;font-size:1.1rem;font-weight:700;color:var(--terracotta);margin-top:2px;">${esc(f.swatchCode)}</div>
        </div>
      </div>
      <div class="alert-box alert-info" style="margin-bottom:10px;font-size:0.76rem;">
        <span>🔒</span>
        <div><strong>Stage 2 (Next 24h):</strong> U2 Living is verifying <strong>${esc(f.vCompany)}</strong> to unlock your private Trade Portal (full CBM, FOB Shenzhen/Ningbo &amp; 40HQ calculator).</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-fair-tab="admin">View in U2 6 PM Queue →</button>
        <button type="button" class="btn btn-outline btn-sm" id="fairResetVisitorBtn">Scan Another</button>
      </div>
    `;

    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:18px;">
            <div class="section-head-copy">
              <div class="eyebrow">Decoupled Subdomain · CIFF Guangzhou Home Furniture (Thu 18 – Sun 21 Mar 2027)</div>
              <h1 style="font-size:clamp(1.65rem,2.8vw,2.35rem);"><code>fair.u2living.com</code> — Silent-Browser QR Pull &amp; Anti-Copy Vetting</h1>
              <p class="muted" style="margin-top:6px;">Business cards are dead and 60–70% of booth visitors browse silently with their phone. Acrylic product QR plaques pull silent browsers into a zero-spec shortlist — then U2 vets real buyers at 6:00 PM before unlocking Trade Portal pricing.</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-route="home">← Back to Main Site</button>
          </div>

          <!-- Dual Perspective Switcher -->
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
            <button type="button" class="btn ${f.viewTab === "visitor" ? "btn-primary" : "btn-outline"}" data-fair-tab="visitor">📱 1. Silent Visitor Phone View (Scan QR → Save Shortlist)</button>
            <button type="button" class="btn ${f.viewTab === "admin" ? "btn-sage" : "btn-outline"}" data-fair-tab="admin">🖥️ 2. U2 Booth Admin &amp; 6:00 PM Vetting Queue (${f.leads.length})</button>
          </div>

          ${f.viewTab === "visitor" ? `
            <div class="fair-grid">
              <!-- Left: Visitor Phone Self-Service Microsite -->
              <div class="phone-frame">
                <div class="phone-screen">
                  <div class="phone-top">
                    <div>
                      <div style="font-family:var(--font-serif);font-weight:700;font-size:0.95rem;">fair.u2living.com</div>
                      <div style="font-size:0.68rem;color:#CFC6B9;">CIFF Guangzhou · Hall 10.2 · Self-Service</div>
                    </div>
                    <span class="offline-pill">● 4G / Offline</span>
                  </div>
                  <div class="phone-body">${visitorPhoneHtml}</div>
                </div>
              </div>

              <!-- Right: Physical Booth Pull Strategy + 2-Stage Anti-Copying Shield -->
              <div style="display:flex;flex-direction:column;gap:16px;">
                <div class="card" style="border-left:4px solid var(--terracotta);">
                  <div class="card-body">
                    <div class="eyebrow">Physical Booth Pull Strategy (Why Silent Visitors Scan)</div>
                    <div class="grid-2" style="gap:10px;margin-top:8px;">
                      <div style="background:var(--bg-ivory);border:1px solid var(--border);border-radius:8px;padding:10px;">
                        <strong>1. "Information Gap" Acrylic Plaque</strong>
                        <p class="xs muted" style="margin-top:3px;">Display ONLY Collection Name + QR code on every hero sofa/table (zero paper specs). Copy: <em>"Scan to save privately — no sales pitch."</em></p>
                      </div>
                      <div style="background:var(--bg-ivory);border:1px solid var(--border);border-radius:8px;padding:10px;">
                        <strong>2. "Zero Heavy Paper" Hook</strong>
                        <p class="xs muted" style="margin-top:3px;">Buyers walk 20,000 steps/day and bin printed catalogues. Saving pieces straight to WeChat/WhatsApp solves a real pain.</p>
                      </div>
                      <div style="background:var(--bg-ivory);border:1px solid var(--border);border-radius:8px;padding:10px;">
                        <strong>3. Swatch Kit Copycat Filter</strong>
                        <p class="xs muted" style="margin-top:3px;">Free 2027 Performance-Fabric Swatch Kit at reception requires completed retailer shortlist screen — filters out casual scouts.</p>
                      </div>
                      <div style="background:var(--bg-ivory);border:1px solid var(--border);border-radius:8px;padding:10px;">
                        <strong>4. 2-Stage Anti-Copying Shield</strong>
                        <p class="xs muted" style="margin-top:3px;"><strong>Stage 1 (60s):</strong> Safe photo-only recap.<br><strong>Stage 2 (24h):</strong> Human-vetted Trade Portal FOB unlock.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 3-Tier CIFF Cost & Capability Comparison -->
                <div class="card">
                  <div class="card-body">
                    <div class="eyebrow">Compare CIFF Delivery Tiers (Corrected Post-CNY Timeline)</div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                      <button type="button" class="btn btn-sm ${f.tierPlan === "t1" ? "btn-dark" : "btn-outline"}" data-fair-plan="t1">Tier 1 · Minimal (HKD 2–5K)</button>
                      <button type="button" class="btn btn-sm ${f.tierPlan === "t2" ? "btn-sage" : "btn-outline"}" data-fair-plan="t2">Tier 2 · Qualified (HKD 6–12K)</button>
                      <button type="button" class="btn btn-sm ${f.tierPlan === "t3" ? "btn-primary" : "btn-outline"}" data-fair-plan="t3">Tier 3 · Premium (Defer)</button>
                    </div>
                    <div class="alert-box alert-info" style="margin:0;">
                      <span>🎪</span>
                      <div>
                        <strong>${esc(tierMeta.title)}</strong> · <span class="badge badge-sage">${esc(tierMeta.cost)}</span>
                        <div class="xs muted" style="margin-top:4px;">${esc(tierMeta.desc)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <!-- TAB 2: U2 BOOTH ADMIN & 6 PM VETTING QUEUE -->
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div class="grid-4" style="gap:12px;">
                <div class="card"><div class="card-body" style="padding:14px;"><div class="xs muted">Today's Booth QR Scans</div><div class="serif" style="font-size:1.8rem;font-weight:700;color:var(--terracotta);">${f.scansTotal}</div></div></div>
                <div class="card"><div class="card-body" style="padding:14px;"><div class="xs muted">Shortlists Submitted</div><div class="serif" style="font-size:1.8rem;font-weight:700;">${f.leads.length + 71}</div></div></div>
                <div class="card"><div class="card-body" style="padding:14px;"><div class="xs muted">Auto-Scored A · Hot (40HQ+)</div><div class="serif" style="font-size:1.8rem;font-weight:700;color:var(--sage);">${hotCount}</div></div></div>
                <div class="card"><div class="card-body" style="padding:14px;"><div class="xs muted">Spec Leaks to Copycats</div><div class="serif" style="font-size:1.8rem;font-weight:700;color:var(--sage);">0</div></div></div>
              </div>

              <div class="grid-2" style="align-items:start;">
                <!-- Trending Products Leaderboard -->
                <div class="card">
                  <div class="card-body">
                    <div class="eyebrow">Live Demand Intelligence (Even From Silent Visitors)</div>
                    <h3 style="margin-bottom:12px;">Today's Most-Scanned Booth Pieces</h3>
                    ${f.pieceScans.map(pc => `
                      <div style="margin-bottom:10px;">
                        <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:4px;">
                          <span><strong>${esc(pc.name)}</strong> <span class="xs muted">(${esc(pc.cat)})</span></span>
                          <strong>${pc.scans} scans</strong>
                        </div>
                        <div style="height:8px;background:var(--bg-warm);border-radius:99px;overflow:hidden;">
                          <div style="height:100%;width:${Math.round((pc.scans / maxScan) * 100)}%;background:var(--terracotta);border-radius:99px;"></div>
                        </div>
                      </div>
                    `).join("")}
                    <p class="xs muted" style="margin-top:8px;">Tip: Switch to Tab 1 and save a piece to watch these live booth scan bars increment in real time.</p>
                  </div>
                </div>

                <!-- Daily 6 PM Anti-Copy Vetting Queue -->
                <div class="card">
                  <div class="card-body">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                      <div>
                        <div class="eyebrow" style="margin-bottom:2px;">Stage 2 Anti-Copy Gate · Supabase <code>fair_leads</code></div>
                        <h3>Daily 6:00 PM Booth Huddle Vetting Queue</h3>
                      </div>
                      <span class="badge badge-sage">Human Vetted Before FOB Unlock</span>
                    </div>
                    ${f.leads.map((ld, idx) => `
                      <div class="fair-lead-row">
                        <div>
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <span class="badge ${ld.tier === "A" ? "badge-terracotta" : ld.tier === "B" ? "badge-warn" : "badge-warm"}">Tier ${esc(ld.tier)}</span>
                            <strong>${esc(ld.name)}</strong> · ${esc(ld.company)} <span class="xs muted">(${esc(ld.country)})</span>
                          </div>
                          <div class="xs muted" style="margin-top:3px;">${esc(ld.channel)}: ${esc(ld.contact)} · <strong>${esc(ld.vol)}</strong> · ${esc(ld.cats.join(", "))}</div>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                          ${ld.status.startsWith("Approved")
                            ? `<span class="badge badge-sage">✓ Portal Active</span>`
                            : ld.status.startsWith("Flagged")
                              ? `<span class="badge badge-warn">🔒 Specs Held</span>`
                              : `<button type="button" class="btn btn-sage btn-sm" data-fair-approve="${idx}">Approve → Portal</button><button type="button" class="btn btn-outline btn-sm" data-fair-hold="${idx}">Hold</button>`}
                        </div>
                      </div>
                    `).join("")}
                    <div class="xs muted" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
                      <strong>Production Architecture Note:</strong> This interactive queue is a visual prototype. In production, U2 Living's TOTP-protected Admin Console (<code>/admin</code>) and Sanity Studio CMS (<code>/studio</code>) run separately behind mandatory two-factor authentication.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `}
        </div>
      </section>
    `;
  }

  // =========================================================================
  // INTERACTIVE ANIMATED VIDEO: LinkedIn Ad -> Website -> Analytics Go/Kill
  // =========================================================================
  const VIDEO_SCENES = [
    { id: 0, label: "1. LinkedIn Ad (UTM)", start: 0, end: 70 },
    { id: 1, label: "2. Website Capture", start: 70, end: 140 },
    { id: 2, label: "3. Analytics Proof", start: 140, end: 210 },
    { id: 3, label: "4. Keep or STOP Rule", start: 210, end: 280 }
  ];

  function stopVideoTimer() {
    if (state.video.timer) {
      clearInterval(state.video.timer);
      state.video.timer = null;
    }
  }

  function startVideoTimer() {
    stopVideoTimer();
    if (state.route !== "linkedin-video" || !state.video.playing) return;
    state.video.timer = setInterval(() => {
      state.video.elapsed += 2; // 200ms ticks
      if (state.video.elapsed >= 280) state.video.elapsed = 0;
      const nextScene = Math.min(3, Math.floor(state.video.elapsed / 70));
      const fill = document.getElementById("videoProgressFill");
      if (fill) fill.style.width = ((state.video.elapsed / 280) * 100).toFixed(1) + "%";
      const timeEl = document.getElementById("videoTimeLabel");
      if (timeEl) timeEl.textContent = `0:${String(Math.floor(state.video.elapsed / 10)).padStart(2, "0")} / 0:28`;
      if (nextScene !== state.video.scene) {
        state.video.scene = nextScene;
        updateVideoSceneDom();
      }
    }, 200);
  }

  function renderVideoSceneHtml() {
    const s = state.video.scene;
    if (s === 0) {
      return `
        <div class="video-scene">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-terracotta">Scene 1 of 4 · LinkedIn Targeting &amp; UTM Link</span>
            <span class="xs" style="color:#CFC6B9;">Honest baseline: U2 LinkedIn = 24 followers → targeted ads reach real buyers immediately (optional test)</span>
          </div>
          <div class="li-video-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="brand-mark" style="width:36px;height:36px;font-size:0.95rem;">U2</span>
                <div>
                  <div style="font-weight:700;font-size:0.92rem;">U2 Living (Hong Kong) · <span style="color:#0A66C2;">Promoted</span></div>
                  <div class="xs muted">Targeted strictly to: Furniture Buyer · Category Manager · Import Director (AU / UK / EU / Chile)</div>
                </div>
              </div>
              <span class="badge badge-sage">0 SKUs / Prices Shown</span>
            </div>
            <p class="small" style="margin-bottom:12px;">2027 Retail Living Trends: Warm bouclé modulars, UL 350 lb motion recliners &amp; 4-stage Dongguan QC. To protect partner margins, full SKUs &amp; FOB pricing stay private inside our verified Trade Portal.</p>
            <div class="grid-3" style="gap:10px;margin-bottom:12px;">
              <div class="img-frame" style="border-radius:8px;aspect-ratio:16/10;"><img src="assets/hero-terracotta-modular.jpg" alt="Trend 1"></div>
              <div class="img-frame" style="border-radius:8px;aspect-ratio:16/10;"><img src="assets/hero-curved-boucle.jpg" alt="Trend 2"></div>
              <div class="img-frame" style="border-radius:8px;aspect-ratio:16/10;"><img src="assets/dining-mari.webp" alt="Trend 3"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
              <div>
                <div class="xs muted">Tracked Click Destination (Automatic UTM Attribution):</div>
                <div class="utm-pill">u2living.com/apply?utm_source=linkedin&amp;utm_campaign=ciff27_sofa</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-video-scene="1">Buyer Clicks Ad →</button>
            </div>
          </div>
        </div>
      `;
    }

    if (s === 1) {
      return `
        <div class="video-scene">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-terracotta">Scene 2 of 4 · Buyer Lands on u2living.com &amp; UTM Saved Automatically</span>
            <span class="xs" style="color:#CFC6B9;">Every click &amp; trade application records its exact source in Supabase</span>
          </div>
          <div class="grid-2" style="max-width:860px;margin:0 auto;align-items:center;">
            <div class="card" style="color:var(--ink-espresso);">
              <div class="card-body">
                <span class="badge badge-warm" style="margin-bottom:8px;">Public Site (Zero Competitor Leaks)</span>
                <h3 style="margin-bottom:6px;">Buyer Applies for Trade Access (2 Min)</h3>
                <p class="xs muted">Buyer sees U2's 30-year credentials, Option A collection showcase &amp; Trade Perks (Swatch Box, Retail Photo Pack) → submits company email.</p>
                <div style="background:var(--bg-ivory);border:1px solid var(--border);border-radius:8px;padding:10px;font-size:0.8rem;margin-top:10px;">
                  <strong>Applicant:</strong> James Patel · Harbour Living Australia<br>
                  <strong>Email:</strong> buying@harbourliving.com.au<br>
                  <strong>Annual Volume:</strong> 16+ containers / year
                </div>
              </div>
            </div>
            <div style="background:#1F2923;border:1.5px solid #3E6B52;border-radius:12px;padding:18px;">
              <div class="eyebrow eyebrow-light">Captured Automatically in Supabase DB</div>
              <pre style="margin:8px 0 0;background:#111613;color:#A7F3D0;padding:12px;border-radius:8px;font-size:0.78rem;overflow:auto;">{
  "company": "Harbour Living Australia",
  "country": "Australia",
  "utm_source": "linkedin",
  "utm_medium": "sponsored_carousel",
  "utm_campaign": "ciff27_sofa",
  "status": "approved_verified_buyer",
  "rfq_submitted": true
}</pre>
              <p class="xs" style="color:#CFC6B9;margin-top:10px;">We NEVER judge LinkedIn by "likes" — only by verified buyers &amp; real RFQs recorded here.</p>
            </div>
          </div>
        </div>
      `;
    }

    if (s === 2) {
      return `
        <div class="video-scene">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-sage">Scene 3 of 4 · Website Analytics Attribution (60-Day Proof)</span>
            <span class="xs" style="color:#CFC6B9;">Side-by-side channel truth: Warm Buyers vs. CIFF vs. LinkedIn</span>
          </div>
          <div style="max-width:860px;margin:0 auto;background:#1D1A17;border:1px solid #3A342E;border-radius:12px;padding:22px;">
            <h3 style="color:#FFF;margin-bottom:14px;">Where Verified Trade Buyers &amp; RFQs Actually Came From (60-Day Report)</h3>
            <div class="analytics-bar-row">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
                <span><strong>1. 1-to-1 Warm Buyer Invites (600 List)</strong> · HKD 0 Ad Spend</span>
                <span style="color:#86EFAC;"><strong>38 Approved Buyers · 14 RFQs</strong></span>
              </div>
              <div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:92%;background:#3E6B52;"></div></div>
            </div>
            <div class="analytics-bar-row">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
                <span><strong>2. CIFF Guangzhou (<code>fair.u2living.com</code>)</strong> · Booth QR Capture</span>
                <span style="color:#FDBA74;"><strong>42 Approved Buyers · 11 RFQs</strong></span>
              </div>
              <div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:84%;background:#B4553E;"></div></div>
            </div>
            <div class="analytics-bar-row">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
                <span><strong>3. LinkedIn Tracked Test (<code>utm_source=linkedin</code>)</strong> · Measured Strictly on Real Buyers</span>
                <span style="color:#93C5FD;"><strong>420 Clicks → 11 Apps → 6 Verified Buyers · 3 RFQs</strong></span>
              </div>
              <div class="analytics-bar-track"><div class="analytics-bar-fill" style="width:36%;background:#3B82F6;"></div></div>
            </div>
            <p class="xs" style="color:#CFC6B9;margin-top:12px;">Notice how website analytics (Vercel Analytics + Supabase UTM tags) immediately strips out noise: competitors or random clicks never get approved, so U2 only counts <strong>real verified buyers</strong>.</p>
          </div>
        </div>
      `;
    }

    // Scene 4: Interactive Keep vs STOP Decision Rule!
    const isKeep = state.video.scenario === "keep";
    return `
      <div class="video-scene">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
          <span class="badge ${isKeep ? "badge-sage" : "badge-terracotta"}">Scene 4 of 4 · The 60-Day "Keep or STOP" Discipline</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-sm ${isKeep ? "btn-sage" : "btn-ghost-light"}" data-video-scenario="keep">✓ If Working → KEEP</button>
            <button type="button" class="btn btn-sm ${!isKeep ? "btn-primary" : "btn-ghost-light"}" data-video-scenario="stop">✕ If Not Helping → STOP</button>
          </div>
        </div>
        <div style="max-width:840px;margin:0 auto;">
          ${isKeep ? `
            <div class="decision-banner-go">
              <span class="badge badge-sage" style="margin-bottom:8px;">SCENARIO A — LINKEDIN IS DELIVERING REAL BUYERS</span>
              <h2 style="color:#FFF;margin-bottom:8px;">60-Day Test Result: 6 Verified Buyers &amp; 3 Serious RFQs → KEEP &amp; OPTIMIZE</h2>
              <p class="small" style="color:#D1FAE5;">Website UTM tracking proves LinkedIn brought real retail importers (not just likes) at a cost far below 1 container's margin. Action: keep the winning carousel creative running and drop low-performing creatives.</p>
            </div>
          ` : `
            <div class="decision-banner-stop">
              <span class="badge badge-terracotta" style="margin-bottom:8px;">SCENARIO B — LINKEDIN IS NOT HELPING (ZERO SUNK COST!)</span>
              <h2 style="color:#FFF;margin-bottom:8px;">60-Day Test Result: 420 Clicks, 0 Real Buyer Applications → STOP IMMEDIATELY</h2>
              <p class="small" style="color:#FECACA;">Website analytics proves clicks came only from competitors, recruiters, or casual browsers — zero verified retail buyers applied. Action: <strong>Pause LinkedIn ads in 1 click (HKD 0 further spend)</strong>, keep the LinkedIn page purely as a free credibility profile, and put 100% focus into <strong>Warm 600+ Buyer Invites &amp; CIFF</strong>!</p>
            </div>
          `}
          <div style="margin-top:14px;padding:12px 16px;border-radius:10px;background:#1E1B18;border:1px solid #352F29;font-size:0.84rem;color:#EAE3D9;">
            <strong>Why U2 Living Never Wastes Money:</strong> Every LinkedIn link carries a UTM tag captured directly inside U2's website database. You never guess if marketing works — you check verified trade applications after 60 days and either <strong>keep what pays</strong> or <strong>turn it off cleanly</strong>.
          </div>
        </div>
      </div>
    `;
  }

  function updateVideoSceneDom() {
    const vp = document.getElementById("videoViewport");
    if (vp) vp.innerHTML = renderVideoSceneHtml();
    document.querySelectorAll("[data-video-scene]").forEach(btn => {
      if (btn.classList.contains("scene-tab")) {
        btn.classList.toggle("active", parseInt(btn.dataset.videoScene, 10) === state.video.scene);
      }
    });
  }

  function renderLinkedinVideo() {
    const pct = ((state.video.elapsed / 280) * 100).toFixed(1);
    return `
      <section class="section-tight">
        <div class="container">
          <div class="section-head" style="margin-bottom:18px;">
            <div class="section-head-copy">
              <div class="eyebrow">Interactive Animated Explainer · Acquisition → Attribution → Go / Stop</div>
              <h1 style="font-size:clamp(1.7rem,3vw,2.35rem);">How LinkedIn Connects to Website Analytics (And When to Stop It)</h1>
              <p class="muted" style="margin-top:6px;">Press Play or click any of the 4 chapters below to walk through how a LinkedIn post/ad drives tracked clicks to <code>u2living.com</code>, proves whether real buyers apply, and lets U2 Living turn it off immediately if it doesn't perform.</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-route="home">← Back to Main Site</button>
          </div>

          <div class="video-stage">
            <div class="video-chrome">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="badge badge-terracotta">● PLAYABLE WALKTHROUGH</span>
                <strong style="font-size:0.88rem;">U2 Living — LinkedIn UTM → Website Analytics → Keep/Stop Decision</strong>
              </div>
              <span id="videoTimeLabel" class="xs" style="color:#BFB5A7;font-family:Consolas,monospace;">0:${String(Math.floor(state.video.elapsed / 10)).padStart(2, "0")} / 0:28</span>
            </div>

            <div id="videoViewport" class="video-viewport">
              ${renderVideoSceneHtml()}
            </div>

            <div class="video-progress-bar">
              <div id="videoProgressFill" class="video-progress-fill" style="width:${pct}%;"></div>
            </div>

            <div class="video-controls">
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="button" class="btn btn-primary btn-sm" id="videoPlayPauseBtn">${state.video.playing ? "❚❚ Pause" : "▶ Play"}</button>
                <button type="button" class="btn btn-ghost-light btn-sm" id="videoRestartBtn">↺ Replay</button>
              </div>
              <div class="scene-tabs">
                ${VIDEO_SCENES.map(sc => `
                  <button type="button" class="scene-tab ${state.video.scene === sc.id ? "active" : ""}" data-video-scene="${sc.id}">${esc(sc.label)}</button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // Main Render
  function renderAll() {
    stopCarouselTimer();
    stopVideoTimer();
    destroyPanoViewer();
    renderDemoBar();
    renderHeader();

    const app = document.getElementById("app");
    switch (state.route) {
      case "home": app.innerHTML = renderHome(); bindCarouselSwipe(); break;
      case "collections": app.innerHTML = renderCollections(); updateTradeGrid(); break;
      case "product": app.innerHTML = renderProductDetail(); updatePdpCalc(); break;
      case "showroom": app.innerHTML = renderShowroom(); mountPanoViewer(); break;
      case "factory": app.innerHTML = renderFactory(); break;
      case "about": app.innerHTML = renderAbout(); break;
      case "contact": app.innerHTML = renderContact(); break;
      case "apply": app.innerHTML = renderApply(); break;
      case "portal": app.innerHTML = renderPortal(); break;
      case "fair": app.innerHTML = renderFairApp(); break;
      case "linkedin-video": app.innerHTML = renderLinkedinVideo(); startVideoTimer(); break;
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
    if (target.id === "jumpShowcaseBtn") {
      const el = document.getElementById("publicShowcaseSection");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (target.dataset.dealsLayer) {
      state.mode = target.dataset.dealsLayer;
      renderAll();
      setTimeout(() => {
        const el = document.getElementById("weeklyDealsSection");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
      showToast(state.mode === "trade" ? "Unlocked Trade Member Weekly Deals (Tier 2)" : "Switched to Public Teaser View");
      return;
    }
    if (target.dataset.dealFilter) {
      state.dealFilter = target.dataset.dealFilter;
      renderAll();
      setTimeout(() => {
        const el = document.getElementById("weeklyDealsSection");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 20);
      return;
    }
    if (target.dataset.saveDeal) {
      const did = target.dataset.saveDeal;
      const pos = state.savedDealIds.indexOf(did);
      if (pos >= 0) { state.savedDealIds.splice(pos, 1); showToast("Removed deal from saved watchlist"); }
      else { state.savedDealIds.push(did); showToast("Saved to your weekly watchlist"); }
      renderAll();
      return;
    }
    if (target.dataset.openUnlockModal) {
      openUnlockDealModal(target.dataset.openUnlockModal);
      return;
    }
    if (target.id === "closeUnlockDealBtn") { closeOverlays(); return; }
    if (target.id === "unlockDealOtpBtn") { openOtpModal(); return; }
    if (target.id === "unlockDealContinueBtn") {
      const em = (document.getElementById("unlockEmailInput").value || "").trim();
      if (em) state.apply.email = em;
      const deal = (DATA.weeklyDeals || []).find(d => d.id === state.activeUnlockDealId);
      state.apply.notes = deal
        ? `Requesting trade approval to unlock weekly allocation: ${deal.publicTitleA} (up to ${deal.savingsPct}% off).`
        : "Requesting trade approval to unlock Monday 09:00 HKT Weekly Factory Allocations & Hidden Member Offers.";
      closeOverlays();
      state.route = "apply";
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Company email & weekly deal interest pre-filled");
      return;
    }
    if (target.dataset.unlockDeal) {
      const did = target.dataset.unlockDeal;
      const deal = (DATA.weeklyDeals || []).find(d => d.id === did);
      state.apply.notes = deal
        ? `Interested in unlocking this week's trade allocation: ${deal.publicTitleA} (${deal.publicRibbon}).`
        : "Interested in receiving Monday 09:00 HKT Weekly Trade Allocations & container consolidation rates.";
      state.route = "apply";
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Weekly Deal interest pre-filled in Trade Application");
      return;
    }
    if (target.dataset.addDeal) {
      const deal = (DATA.weeklyDeals || []).find(d => d.id === target.dataset.addDeal);
      if (deal) {
        const p = getProduct(deal.productId);
        const existing = state.quote.find(q => q.productId === p.id);
        if (existing) {
          existing.qty += deal.promoMoq;
          existing.promoPrice = deal.promoPrice;
          existing.promoMoq = deal.promoMoq;
          existing.weeklyDeal = true;
        } else {
          state.quote.push({
            productId: p.id,
            qty: deal.promoMoq,
            swatch: p.swatches[0],
            promoPrice: deal.promoPrice,
            promoMoq: deal.promoMoq,
            weeklyDeal: true
          });
        }
        renderHeader();
        showToast(`Weekly Deal added: ${deal.promoMoq} × ${p.sku} at $${deal.promoPrice}/unit!`);
        openQuoteDrawer();
      }
      return;
    }
    if (target.dataset.addFiller) {
      const fid = target.dataset.addFiller;
      const fqty = parseInt(target.dataset.fillerQty, 10) || 20;
      const fp = getProduct(fid);
      const existing = state.quote.find(q => q.productId === fid);
      if (existing) existing.qty += fqty;
      else state.quote.push({ productId: fid, qty: fqty, swatch: fp.swatches[0] });
      renderHeader();
      renderQuoteDrawer();
      if (state.route === "portal") renderAll();
      if (state.route === "showroom") refreshShowroomDockOnly();
      showToast(`Container-Filler added: +${fqty} × ${fp.sku} (${(fqty * fp.cbm).toFixed(1)} CBM)!`);
      return;
    }

    // CIFF fair.u2living.com Silent-Visitor QR + 6 PM Vetting Controls
    if (target.dataset.fairTab) { state.fair.viewTab = target.dataset.fairTab; renderAll(); return; }
    if (target.dataset.fairPlan) { state.fair.tierPlan = target.dataset.fairPlan; renderAll(); return; }
    if (target.dataset.fairTogglePiece != null) {
      const idx = parseInt(target.dataset.fairTogglePiece, 10);
      const pc = state.fair.pieceScans[idx];
      if (pc) {
        const pos = state.fair.savedPieces.indexOf(pc.name);
        if (pos >= 0) { state.fair.savedPieces.splice(pos, 1); showToast(`Removed ${pc.name}`); }
        else { state.fair.savedPieces.push(pc.name); pc.scans += 1; state.fair.scansTotal += 1; showToast(`Saved ${pc.name} (logged to live booth analytics)`); }
        renderAll();
      }
      return;
    }
    if (target.id === "fairGoUnlockBtn") {
      if (!state.fair.savedPieces.length) { showToast("Tap '+ Save' on at least one booth piece first."); return; }
      state.fair.visitorStep = "unlock";
      renderAll();
      return;
    }
    if (target.id === "fairBackBrowseBtn") { state.fair.visitorStep = "browse"; renderAll(); return; }
    if (target.id === "fairResetVisitorBtn") { state.fair.visitorStep = "browse"; renderAll(); return; }
    if (target.dataset.fairChannel) { state.fair.vChannel = target.dataset.fairChannel; renderAll(); return; }
    if (target.id === "fairAutofillVisitorBtn") {
      state.fair.vName = "James Patel";
      state.fair.vCompany = "Harbour Living Australia";
      state.fair.vChannel = "WhatsApp";
      state.fair.vContact = "+61 412 558 901";
      state.fair.vMarket = "Australia / Pacific";
      state.fair.vOrderSize = "Multi-Container (2+ 40HQ)";
      renderAll();
      showToast("Filled demo overseas retail buyer profile");
      return;
    }
    if (target.id === "fairVisitorSubmitBtn") {
      const name = (document.getElementById("fvName").value || "").trim();
      const company = (document.getElementById("fvCompany").value || "").trim();
      const contact = (document.getElementById("fvContact").value || "").trim();
      const market = document.getElementById("fvMarket").value;
      const orderSize = document.getElementById("fvOrderSize").value;
      if (!name || !company || !contact) { showToast("Tap Autofill or enter Name, Company & Contact."); return; }
      state.fair.vName = name; state.fair.vCompany = company; state.fair.vContact = contact;
      state.fair.vMarket = market; state.fair.vOrderSize = orderSize;
      const autoTier = orderSize.includes("Container") ? "A" : orderSize.includes("Small") ? "B" : "C";
      const cats = Array.from(new Set(state.fair.pieceScans.filter(p => state.fair.savedPieces.includes(p.name)).map(p => p.cat)));
      state.fair.leads.unshift({
        id: "CIFF-0" + (44 + state.fair.leads.length),
        name, company, country: market, channel: state.fair.vChannel, contact,
        tier: autoTier, cats: cats.length ? cats : ["Sofa"], vol: orderSize,
        status: "Pending 6 PM Vetting", time: "Just now"
      });
      state.fair.visitorStep = "sent";
      renderAll();
      showToast(`Stage 1 photo recap sent! Auto-scored Tier ${autoTier} in 6 PM Queue.`);
      return;
    }
    if (target.dataset.fairApprove != null) {
      const idx = parseInt(target.dataset.fairApprove, 10);
      const ld = state.fair.leads[idx];
      if (ld) {
        ld.status = "Approved · Portal Active";
        renderAll();
        showToast(`Approved ${ld.company} — Trade Portal FOB access unlocked!`);
      }
      return;
    }
    if (target.dataset.fairHold != null) {
      const idx = parseInt(target.dataset.fairHold, 10);
      const ld = state.fair.leads[idx];
      if (ld) {
        ld.status = "Flagged · Hold Specs";
        renderAll();
        showToast(`Held ${ld.company} — zero specs/prices released.`);
      }
      return;
    }

    // LinkedIn -> Analytics Animated Video Player Controls
    if (target.id === "videoPlayPauseBtn") {
      state.video.playing = !state.video.playing;
      target.textContent = state.video.playing ? "❚❚ Pause" : "▶ Play";
      if (state.video.playing) startVideoTimer(); else stopVideoTimer();
      return;
    }
    if (target.id === "videoRestartBtn") {
      state.video.elapsed = 0;
      state.video.scene = 0;
      state.video.playing = true;
      renderAll();
      return;
    }
    if (target.dataset.videoScene != null) {
      const sc = parseInt(target.dataset.videoScene, 10);
      state.video.scene = sc;
      state.video.elapsed = sc * 70;
      updateVideoSceneDom();
      const fill = document.getElementById("videoProgressFill");
      if (fill) fill.style.width = ((state.video.elapsed / 280) * 100).toFixed(1) + "%";
      return;
    }
    if (target.dataset.videoScenario) {
      state.video.scenario = target.dataset.videoScenario;
      state.video.playing = false;
      stopVideoTimer();
      const pb = document.getElementById("videoPlayPauseBtn");
      if (pb) pb.textContent = "▶ Play";
      updateVideoSceneDom();
      return;
    }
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
        status: "Requested · U2 Living Review",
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
      showToast("Draft RFQ Q-2704 sent to U2 Living!");
      closeOverlays();
      return;
    }
    if (target.id === "exportPdfBtn") {
      showToast("Generated U2 Living branded wholesale RFQ PDF (demo)");
      return;
    }

    // TRUE 360° Virtual Showroom Controls (Zillow Floor Walk Rings, 3D Look-To, Zero-Flicker Side Menu!)
    if (target.dataset.walkRoom != null) {
      const nextIdx = parseInt(target.dataset.walkRoom, 10);
      const y = parseFloat(target.dataset.yaw) || 0;
      const p = parseFloat(target.dataset.pitch) || -18;
      if (state.panoViewer) {
        state.panoViewer.walkTo(y, p, () => {
          state.showroomRoomIdx = nextIdx;
          state.showroomHotspotIdx = 0;
          state.showroomSwatchIdx = 0;
          state.showroomSizeIdx = 0;
          state.showroomQty = null;
          renderAll();
        });
      } else {
        state.showroomRoomIdx = nextIdx;
        state.showroomHotspotIdx = 0;
        renderAll();
      }
      return;
    }
    if (target.dataset.room != null) {
      state.showroomRoomIdx = parseInt(target.dataset.room, 10);
      state.showroomHotspotIdx = 0;
      state.showroomSwatchIdx = 0;
      state.showroomSizeIdx = 0;
      state.showroomQty = null;
      renderAll();
      return;
    }
    if (target.dataset.hotspot != null) {
      state.showroomHotspotIdx = parseInt(target.dataset.hotspot, 10);
      state.showroomSwatchIdx = 0;
      state.showroomSizeIdx = 0;
      state.showroomQty = null;
      state.showroomDockTab = "inspect";
      const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
      const hs = room.hotspots[state.showroomHotspotIdx];
      if (state.panoViewer && hs) state.panoViewer.lookTo(hs.yaw, hs.pitch, 54);
      refreshShowroomDockOnly();
      return;
    }
    if (target.id === "panoZoomInBtn") { if (state.panoViewer) state.panoViewer.zoomBy(-12); return; }
    if (target.id === "panoZoomOutBtn") { if (state.panoViewer) state.panoViewer.zoomBy(12); return; }
    if (target.id === "panoResetBtn") { if (state.panoViewer) state.panoViewer.resetView(); return; }
    if (target.dataset.dockTab) {
      state.showroomDockTab = target.dataset.dockTab;
      refreshShowroomDockOnly();
      return;
    }
    if (target.dataset.srMode) {
      state.mode = target.dataset.srMode;
      renderAll();
      showToast(state.mode === "trade" ? "Trade Member Side Menu Unlocked in 360° Showroom" : "Switched 360° Showroom to Public Preview");
      return;
    }
    if (target.dataset.srSwatch != null) {
      state.showroomSwatchIdx = parseInt(target.dataset.srSwatch, 10);
      refreshShowroomDockOnly();
      return;
    }
    if (target.dataset.srSize != null) {
      state.showroomSizeIdx = parseInt(target.dataset.srSize, 10);
      refreshShowroomDockOnly();
      return;
    }
    if (target.dataset.srQtyDelta != null) {
      const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
      const hs = room.hotspots[state.showroomHotspotIdx] || room.hotspots[0];
      const prod = getProduct(hs.productId);
      const cur = state.showroomQty != null ? state.showroomQty : prod.moq;
      state.showroomQty = Math.max(1, cur + parseInt(target.dataset.srQtyDelta, 10));
      refreshShowroomDockOnly();
      return;
    }
    if (target.id === "srAddContainerBtn") {
      const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
      const hs = room.hotspots[state.showroomHotspotIdx] || room.hotspots[0];
      const prod = getProduct(hs.productId);
      const swatches = hs.swatches || prod.swatches.map(s => ({ name: s }));
      const sizes = hs.sizes || [{ label: "Standard", priceDelta: 0 }];
      const sw = (swatches[state.showroomSwatchIdx] || swatches[0]).name;
      const sz = sizes[state.showroomSizeIdx] || sizes[0];
      const qty = state.showroomQty != null ? state.showroomQty : prod.moq;
      const unitFob = Math.max(45, prod.tier2Price + (sz.priceDelta || 0));
      const label = `${sw} · ${sz.label}`;
      const existing = state.quote.find(q => q.productId === prod.id && q.swatch === label);
      if (existing) existing.qty += qty;
      else state.quote.push({ productId: prod.id, qty, swatch: label, promoPrice: sz.priceDelta ? unitFob : undefined });
      state.showroomDockTab = "container";
      refreshShowroomDockOnly();
      showToast(`Added ${qty} × ${prod.sku} (${sz.label}) — keep exploring 360°!`);
      return;
    }
    if (target.id === "srContactSalesBtn") {
      const room = DATA.showroomRooms[state.showroomRoomIdx] || DATA.showroomRooms[0];
      const hs = room.hotspots[state.showroomHotspotIdx] || room.hotspots[0];
      const prod = getProduct(hs.productId);
      const swatches = hs.swatches || prod.swatches.map(s => ({ name: s }));
      const sizes = hs.sizes || [{ label: "Standard" }];
      const sw = (swatches[state.showroomSwatchIdx] || swatches[0]).name;
      const sz = (sizes[state.showroomSizeIdx] || sizes[0]).label;
      showToast(`Pre-tagged inquiry ready for U2 Living: ${prod.sku} · ${sw} · ${sz}`);
      return;
    }
    if (target.dataset.srQDel != null) {
      state.quote.splice(parseInt(target.dataset.srQDel, 10), 1);
      refreshShowroomDockOnly();
      return;
    }
    if (target.id === "srSubmitRfqBtn") {
      showToast("Draft 40HQ RFQ submitted to U2 Living from 360° Showroom!");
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
      showToast("Opens WhatsApp Business chat with U2 Living");
      return;
    }
    if (target.id === "wecomClickBtn" || target.id === "portalWecomBtn") {
      showToast("Displays U2 Living WeCom QR code");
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
      "home-a": () => { state.mode = "public-a"; state.route = "home"; state.demoBarHidden = false; },
      "home-b": () => { state.mode = "public-b"; state.route = "home"; state.demoBarHidden = false; },
      "home-c": () => { state.mode = "public-c"; state.route = "home"; state.demoBarHidden = false; },
      "col-a": () => { state.mode = "public-a"; state.route = "collections"; },
      "col-b": () => { state.mode = "public-b"; state.route = "collections"; },
      "col-c": () => { state.mode = "public-c"; state.route = "collections"; },
      "apply": () => { state.mode = "public-a"; state.route = "apply"; state.applyStep = 1; },
      "trade-cat": () => { state.mode = "trade"; state.route = "collections"; },
      "portal-quote": () => { state.mode = "trade"; state.route = "portal"; },
      "otp": () => { state.mode = "public-a"; state.route = "home"; },
      "showroom": () => { state.mode = "trade"; state.route = "showroom"; },
      "fair": () => { state.mode = "public-a"; state.route = "fair"; state.fair.viewTab = "visitor"; state.fair.visitorStep = "browse"; },
      "fair-admin": () => { state.mode = "trade"; state.route = "fair"; state.fair.viewTab = "admin"; },
      "video": () => { state.mode = "public-a"; state.route = "linkedin-video"; state.video.playing = false; state.video.scene = 3; state.video.scenario = "stop"; state.video.elapsed = 240; }
    };
    if (presets[shot]) presets[shot]();
    renderAll();
    if (shot === "portal-quote") openQuoteDrawer();
    if (shot === "otp") { openOtpModal(); state.otpStep = 2; state.otpCode = "482916"; renderOtpModal(); }
  }

  // Boot
  renderAll();
  startDealCountdowns();
  applyUrlShotPreset();
})();

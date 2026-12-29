# U2 Living — Interactive Website Mockup v2

Standalone, zero-dependency interactive prototype built to Victor Wu's approved warm editorial direction (`#F6F2EC` ivory, `#1E1E1E` espresso, `#B4553E` terracotta, `#3E6B52` sage) with all 21 local `.webp` assets in [`assets/`](./assets/).

## How to Open

Double-click [`index.html`](./index.html) directly in any browser (works offline via `file://` with zero external CDN dependencies).

## Stakeholder View Switcher (Top Bar)

Switch live between four views during Victor's sign-off call:

1. **Public · Option A (Collection Series — Recommended):** Collection-level mood cards only (`Bono Series`, `Atelier Modular Series`, `Mari & Solis Dining`, `U2 Italia Suites`, `U2 Outdoor Resort`, `U2 Outdoor Terrace`). Zero SKU codes, feature lists, fabric counts, dimensions, CBM, MOQ, FOB port, or prices.
2. **Public · Option B (Room Moods Only):** Multi-piece room installations only — no individual products or collection names exposed.
3. **Public · Option C (Editorial Craft & Atmosphere):** Moody dark luxury framing + tight craftsmanship detail crops (deliberate editorial tone, no cheap blur).
4. **Trade Member (Tier 2 · Phase 2):** Full gated trade experience with 15 SKUs, live search & FOB port filter, Product Detail Page with quantity-band table & live 40HQ CBM calculator, 3D Showroom spec panels, Phase-2-accurate Trade Portal (Draft Quotes, Saved Shortlist, Sample Requests — **no Phase 4 ERP order tracking**), and Quote Drawer with automatic **FOB Shenzhen vs. FOB Ningbo** multi-port consolidation warnings and MOQ validation.

## Taking Clean Screenshots for `u2-deliverables.pdf v3`

Click **`Hide Bar (Screenshots)`** on the top-right of the dark switcher bar to hide both the stakeholder switcher and the context banner. Click **`Show View Switcher`** (bottom-left) to bring it back.

## Key Fixes Included vs. Grok Prototype

- **Swipable 5-Slide Hero Carousel** (pointer/touch drag, prev/next arrows, keyboard arrows, pagination dots, autoplay with pause-on-hover).
- **Strict Public Competitor Protection** (Options A/B/C side-by-side + `"Approved Trade Members Unlock"` conversion band + cropped protection on `$43.99` and `PTXD1215` image badges).
- **6-Digit Email OTP Sign-In** (replaces magic links; includes WhatsApp/WeCom fallback note for QQ/163 deliverability).
- **Multi-Port FOB Modeling** (`FOB Shenzhen` / Dongguan vs. `FOB Ningbo` / Haining) + automatic mixed-port warning in Quote Drawer.
- **`EN / 繁中 / 简中`** language toggle (replaces `EN / ES`).
- **Scrubbed legacy/out-of-scope items:** Removed `Yim Leung`, removed Phase 4 `U2-NF-1127/1131` order tracking, removed Phase 1 file upload & `Save and Continue Later`, renamed to self-serve **3D Virtual Showroom**.
- **Engineering fixes:** Targeted DOM updates (zero input focus loss while typing), persisted Apply Step 2 checkboxes, HTML escaping (`esc()`), Escape-key & ARIA dialog support, WCAG AA contrast.

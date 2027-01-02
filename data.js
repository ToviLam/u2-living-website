// U2 Living Interactive Mockup v2 — Data & EN / 繁中 / 简中 Localization
// Business logic aligned to Claude v2/v3 + Antigravity audit:
// - Public modes (Option A/B/C) reveal ZERO SKU codes, CBM, 40HQ, MOQ, FOB port, materials, or prices
// - Trade mode reveals full B2B economics + FOB Shenzhen vs FOB Ningbo + MOQ validation + 40HQ yield meter
// - Zero Phase 4 order tracking; scrubbed legacy persona names; 6-digit Email OTP (no magic links)

window.U2_DATA = {
  // Localized UI copy
  i18n: {
    en: {
      demoLabel: "Stakeholder View Mode",
      modeA: "Public · Option A (Collection Series)",
      modeB: "Public · Option B (Room Moods Only)",
      modeC: "Public · Option C (Editorial Craft)",
      modeTrade: "Trade Member (Tier 2 · Phase 2)",
      hideDemo: "Hide Bar (Screenshots)",
      showDemo: "Show View Switcher",
      navHome: "Home",
      navCollections: "Collections",
      navCatalogue: "Trade Catalogue",
      navShowroom: "3D Showroom",
      navFactory: "Factory & QC",
      navAbout: "About",
      navContact: "Contact",
      navPortal: "Trade Portal",
      btnApply: "Apply for Trade",
      btnSignIn: "Trade Sign In",
      btnQuote: "Quote",
      modeBannerA: "Public Option A (Recommended) — Collection-level lifestyle cards only. Zero SKU codes, features, materials, specs, or pricing visible to competitors.",
      modeBannerB: "Public Option B (Mood-Only) — Multi-piece room installations only. No individual products or collection names exposed.",
      modeBannerC: "Public Option C (Editorial Craft & Atmosphere) — Moody architectural framing & craftsmanship crops (no cheap blur). Pure brand stature.",
      modeBannerTrade: "Trade Member (Tier 2 · Phase 2 Preview) — Full gated catalogue unlocked: SKU codes, CBM, 40HQ loading, MOQ, FOB Shenzhen/Ningbo & live container quote builder.",
      stats: [
        { num: "Est. 1996", label: "30+ Years in B2B Furniture" },
        { num: "600+", label: "Active Customers Worldwide" },
        { num: "100+", label: "Countries & Regions Served" },
        { num: "FSC · SGS · UL · CE", label: "Audited Timber, Fabric & Motion Compliance" }
      ],
      catEyebrow: "Four Core Divisions",
      catHeading: "Trade Furniture Collections Across Four Categories",
      catSubPublic: "200+ trade SKUs across indoor living, dining, bedroom, and outdoor programs. Curated atmosphere shown publicly; full specifications reserved for approved trade buyers.",
      catSubTrade: "Full Tier 2 trade catalogue active. Filter by category or FOB loading port and build mixed-container quotes.",
      unlockEyebrow: "Trade Membership Value",
      unlockTitle: "Approved Trade Members Unlock the Complete Sourcing Platform",
      unlockSub: "We protect our retail and hospitality partners from public price and design scraping. Trade registration takes 2 minutes and unlocks full container economics.",
      unlockItems: [
        "Phase 1: Priority Haining fabric & stone Swatch Box",
        "Phase 1: Retail-ready high-res lifestyle photo & spec pack",
        "Phase 2A: Protected Market / Floor-Model Exclusivity option*",
        "Phase 2A: Private Compliance Cert Vault (FSC · E1 · SGS · UL · CE)",
        "Phase 2B: Live 40HQ container calculator + Container-Filler prompts",
        "Phase 3: 24/7 self-serve 3D virtual showroom walkthrough",
        "Direct U2 Living support (2-business-day Mon–Fri review)"
      ],
      unlockApproval: "Verified within 2 business days (Mon–Fri HKT). *Exclusivity subject to volume & Director approval.",
      unlockCta: "Apply for Trade Access",
      unlockSignIn: "Already Approved? Sign In with 6-Digit OTP",
      faqEyebrow: "Prospective Buyer FAQ",
      faqTitle: "Common Questions Before Applying",
      testimonialsEyebrow: "Long-Term Trade Partnerships",
      testimonialsTitle: "Trusted by Importers, Retailers & Hospitality Groups",
      showroomEyebrow: "Virtual Model Residence · AI-Staged Living Spaces",
      showroomTitle: "Interactive Virtual Showroom (Walk Room-to-Room)",
      showroomSubPublic: "Walk through standard-scale Living, Dining, Bedroom, and Outdoor Terrace spaces styled with U2 Living collections. Tap any piece to preview the atmosphere — full materials, sizes, FOB rates & container builder unlock for trade members.",
      showroomSubTrade: "Walk room-to-room, zoom in close-up, switch materials/colors/sizes, and add directly to your live 40HQ container via the persistent side menu without leaving the showroom.",
      footerTag: "B2B furniture trade partner connecting verified retailers, importers, and hospitality groups with audited Dongguan & Haining manufacturing.",
      footerLegal: "Privacy Policy (PDPO/GDPR) · Terms of Trade · Cookie Policy",
      swipeHint: "Swipe or use arrows",
      lockedCta: "Full specs, container loading & FOB pricing available to approved trade members",
      viewMoreApply: "Apply to Unlock Full Catalogue"
    },
    "zh-Hant": {
      demoLabel: "預覽檢視模式",
      modeA: "公開 · 方案 A（系列概念）",
      modeB: "公開 · 方案 B（純空間氛圍）",
      modeC: "公開 · 方案 C（高定工藝細節）",
      modeTrade: "貿易會員（Tier 2 · 第二階段）",
      hideDemo: "隱藏預覽列（截圖用）",
      showDemo: "顯示模式切換列",
      navHome: "首頁",
      navCollections: "產品系列",
      navCatalogue: "貿易目錄",
      navShowroom: "3D 虛擬展廳",
      navFactory: "工廠與品管",
      navAbout: "關於我們",
      navContact: "聯絡我們",
      navPortal: "貿易專區",
      btnApply: "申請貿易會員",
      btnSignIn: "會員登入",
      btnQuote: "詢價單",
      modeBannerA: "公開方案 A（推薦）— 僅展示系列級生活風格卡片。不向競爭對手公開任何型號、功能規格、面料數量、材積或報價。",
      modeBannerB: "公開方案 B（純空間氛圍）— 僅展示整體空間陳設案例，不單獨列出產品或系列名稱。",
      modeBannerC: "公開方案 C（高定工藝細節）— 深色建築感構圖與工藝特寫（拒絕廉價模糊圖），純粹展現品牌質感。",
      modeBannerTrade: "貿易會員模式（Tier 2 · 第二階段預覽）— 已解鎖完整貿易目錄：SKU 型號、CBM 材積、40HQ 裝櫃量、MOQ、深圳／寧波 FOB 港口及即時裝櫃試算。",
      stats: [
        { num: "30+", label: "年國際家具貿易經驗" },
        { num: "600+", label: "全球活躍貿易買家合作夥伴" },
        { num: "100+", label: "產品遠銷國家與地區" },
        { num: "SGS · BV · REACH · FSC", label: "認證工廠與環保合規標準" }
      ],
      catEyebrow: "四大核心產品線",
      catHeading: "專為國際批發與酒店專案打造的家具方案",
      catSubPublic: "涵蓋客廳、餐廳、臥室與戶外四大類別逾 200 款貿易型號。公開網站僅呈現精選空間氛圍；完整規格與報價僅供審核通過之貿易會員瀏覽。",
      catSubTrade: "已開啟 Tier 2 貿易會員完整目錄。可依分類與 FOB 裝船港篩選並建立拼櫃詢價單。",
      unlockEyebrow: "貿易會員專屬權益",
      unlockTitle: "通過審核之貿易會員可解鎖完整採購平台",
      unlockSub: "為保護零售與酒店合作夥伴免受同業抄襲與價格外洩，所有產品編號、材積與報價均採審核制存取。",
      unlockItems: [
        "完整產品目錄 — 四大類別逾 200 款貿易 SKU",
        "透明裝櫃經濟數據 — CBM 材積、40HQ/20GP 裝櫃數與 MOQ",
        "深圳／寧波雙港口分級 FOB 報價",
        "拼櫃詢價建構器與即時 40HQ 貨櫃裝載率試算",
        "全天候自助式 3D 虛擬展廳（含產品規格面板）",
        "U2 Living 專屬對接與樣品寄送申請",
        "限時簽章規格書 PDF 與工廠認證文件下載"
      ],
      unlockApproval: "審核通常於 2–3 個工作天內完成。",
      unlockCta: "立即申請貿易權限",
      unlockSignIn: "已是會員？使用 6 位數驗證碼登入",
      faqEyebrow: "新買家常見問題",
      faqTitle: "申請前快速了解合作流程",
      testimonialsEyebrow: "長期合作夥伴見證",
      testimonialsTitle: "深獲全球進口商、零售連鎖與酒店集團信賴",
      showroomEyebrow: "第三階段 · 全天候自助 3D 漫遊",
      showroomTitle: "3D 虛擬展廳（24/7 自助體驗）",
      showroomSubPublic: "隨時探索精選空間配置。點擊熱點可預覽系列氛圍，登入貿易會員即可查看完整規格與 FOB 報價。",
      showroomSubTrade: "點擊展廳內任意熱點即可查看 SKU 規格、FOB 港口、Tier 2 報價，並直接加入 40HQ 拼櫃詢價單。",
      footerTag: "立足香港逾三十年，連結全球認證進口商與東莞、海寧審核製造體系的專業家具貿易夥伴。",
      footerLegal: "私隱政策 (PDPO/GDPR) · 貿易條款 · Cookie 聲明",
      swipeHint: "左右滑動或點擊箭頭切換",
      lockedCta: "完整規格、裝櫃量與 FOB 報價僅供審核貿易會員查閱",
      viewMoreApply: "申請解鎖完整產品目錄"
    },
    "zh-Hans": {
      demoLabel: "预览视图模式",
      modeA: "公开 · 方案 A（系列概念）",
      modeB: "公开 · 方案 B（纯空间氛围）",
      modeC: "公开 · 方案 C（高定工艺细节）",
      modeTrade: "贸易会员（Tier 2 · 第二阶段）",
      hideDemo: "隐藏预览栏（截图用）",
      showDemo: "显示模式切换栏",
      navHome: "首页",
      navCollections: "产品系列",
      navCatalogue: "贸易目录",
      navShowroom: "3D 虚拟展厅",
      navFactory: "工厂与品控",
      navAbout: "关于我们",
      navContact: "联系我们",
      navPortal: "贸易专区",
      btnApply: "申请贸易会员",
      btnSignIn: "会员登录",
      btnQuote: "询价单",
      modeBannerA: "公开方案 A（推荐）— 仅展示系列级生活风格卡片。不向竞争对手公开任何型号、功能参数、面料数量、材积或报价。",
      modeBannerB: "公开方案 B（纯空间氛围）— 仅展示整体空间陈设案例，不单独列出产品或系列名称。",
      modeBannerC: "公开方案 C（高定工艺细节）— 深色建筑感构图与工艺特写（拒绝廉价模糊图），纯粹展现品牌质感。",
      modeBannerTrade: "贸易会员模式（Tier 2 · 第二阶段预览）— 已解锁完整贸易目录：SKU 型号、CBM 材积、40HQ 装柜量、MOQ、深圳／宁波 FOB 港口及实时装柜试算。",
      stats: [
        { num: "30+", label: "年国际家具贸易经验" },
        { num: "600+", label: "全球活跃贸易买家合作伙伴" },
        { num: "100+", label: "产品远销国家与地区" },
        { num: "SGS · BV · REACH · FSC", label: "认证工厂与环保合规标准" }
      ],
      catEyebrow: "四大核心产品线",
      catHeading: "专为国际批发与酒店项目打造的家具方案",
      catSubPublic: "涵盖客厅、餐厅、卧室与户外四大类别逾 200 款贸易型号。公开网站仅呈现精选空间氛围；完整规格与报价仅供审核通过的贸易会员浏览。",
      catSubTrade: "已开启 Tier 2 贸易会员完整目录。可按分类与 FOB 装船港筛选并创建拼柜询价单。",
      unlockEyebrow: "贸易会员专属权益",
      unlockTitle: "通过审核的贸易会员可解锁完整采购平台",
      unlockSub: "为保护零售与酒店合作伙伴免受同行抄袭与价格外泄，所有产品编号、材积与报价均采用审核制访问。",
      unlockItems: [
        "完整产品目录 — 四大类别逾 200 款贸易 SKU",
        "透明装柜经济数据 — CBM 材积、40HQ/20GP 装柜数与 MOQ",
        "深圳／宁波双港口分级 FOB 报价",
        "拼柜询价构建器与实时 40HQ 货柜装载率试算",
        "全天候自助式 3D 虚拟展厅（含产品规格面板）",
        "U2 Living 专属对接与样品寄送申请",
        "限时签章规格书 PDF 与工厂认证文件下载"
      ],
      unlockApproval: "审核通常在 2–3 个工作日内完成。",
      unlockCta: "立即申请贸易权限",
      unlockSignIn: "已是会员？使用 6 位验证码登录",
      faqEyebrow: "新买家常见问题",
      faqTitle: "申请前快速了解合作流程",
      testimonialsEyebrow: "长期合作伙伴见证",
      testimonialsTitle: "深获全球进口商、零售连锁与酒店集团信赖",
      showroomEyebrow: "第三阶段 · 全天候自助 3D 漫游",
      showroomTitle: "3D 虚拟展厅（24/7 自助体验）",
      showroomSubPublic: "随时探索精选空间配置。点击热点可预览系列氛围，登录贸易会员即可查看完整规格与 FOB 报价。",
      showroomSubTrade: "点击展厅内任意热点即可查看 SKU 规格、FOB 港口、Tier 2 报价，并直接加入 40HQ 拼柜询价单。",
      footerTag: "立足香港逾三十年，连接全球认证进口商与东莞、海宁审核制造体系的专业家具贸易伙伴。",
      footerLegal: "隐私政策 (PDPO/GDPR) · 贸易条款 · Cookie 声明",
      swipeHint: "左右滑动或点击箭头切换",
      lockedCta: "完整规格、装柜量与 FOB 报价仅供审核贸易会员查阅",
      viewMoreApply: "申请解锁完整产品目录"
    }
  },

  // Swipable Hero Carousel Slides (5 slides — Slides 1, 2 & 3 feature live-action scale-locked human brand films!)
  heroSlides: [
    {
      id: "brand-hero",
      img: "assets/hero-mood-poster.jpg",
      video: "assets/u2-hero-mood-reel.mp4",
      videoBadge: "Live Mood Film · Living (15s)",
      dwellMs: 15500,
      eyebrow: { en: "U2 Living · Est. 1996", "zh-Hant": "U2 Living · 始於 1996", "zh-Hans": "U2 Living · 始于 1996" },
      title: { en: "Reliable Furniture Sourcing for Serious Trade Buyers.", "zh-Hant": "專為國際專業買家打造的可靠家具採購夥伴。", "zh-Hans": "专为国际专业买家打造的可靠家具采购伙伴。" },
      body: { en: "Curated Bono, Euroline, U2 Dining, U2 Bedroom, and U2 Outdoor collections crafted for retail chains & hospitality groups with 30+ years of manufacturing oversight and audited Dongguan & Haining QC.", "zh-Hant": "橫跨 Bono、Euroline、U2 Dining、U2 Bedroom 與 U2 Outdoor 系列，結合逾 30 年製造管理經驗與東莞、海寧嚴格品管。", "zh-Hans": "横跨 Bono、Euroline、U2 Dining、U2 Bedroom 与 U2 Outdoor 系列，结合逾 30 年制造管理经验与东莞、海宁严格品控。" },
      cta1: { label: { en: "Apply for Trade Access", "zh-Hant": "申請貿易會員", "zh-Hans": "申请贸易会员" }, route: "apply" },
      cta2: { label: { en: "Explore Collections", "zh-Hant": "瀏覽產品系列", "zh-Hans": "浏览产品系列" }, route: "collections" }
    },
    {
      id: "u2-dining-film",
      img: "assets/hero-dining-poster.jpg",
      video: "assets/u2-hero-dining-reel.mp4",
      videoBadge: "Live Mood Film · Dining (12s)",
      dwellMs: 12500,
      eyebrow: { en: "U2 Dining · Sintered Stone & Velvet Programs", "zh-Hant": "U2 Dining · 岩板餐桌與絲絨餐椅系列", "zh-Hans": "U2 Dining · 岩板餐桌与丝绒餐椅系列" },
      title: { en: "Architectural Dining Programs Built for Retail & Hospitality.", "zh-Hant": "專為零售與酒店空間打造的現代餐桌椅方案。", "zh-Hans": "专为零售与酒店空间打造的现代餐桌椅方案。" },
      body: { en: "12mm Carrara-vein sintered stone tops, powder-coated steel bases, and transit-safe flat-pack engineering built for repeatable multi-container retail programs.", "zh-Hant": "精選 12mm 岩板桌面、俐落金屬底座與穩固平板包裝工藝，滿足連鎖零售長期補貨需求。", "zh-Hans": "精选 12mm 岩板桌面、利落金属底座与稳固平板包装工艺，满足连锁零售长期补货需求。" },
      cta1: { label: { en: "Unlock Dining Catalogue", "zh-Hant": "解鎖餐廳目錄", "zh-Hans": "解锁餐厅目录" }, route: "collections", cat: "dining" },
      cta2: { label: { en: "View 3D Showroom", "zh-Hant": "體驗 3D 展廳", "zh-Hans": "体验 3D 展厅" }, route: "showroom" }
    },
    {
      id: "u2-outdoor",
      img: "assets/hero-outdoor-poster.jpg",
      video: "assets/u2-hero-outdoor-reel.mp4",
      videoBadge: "Live Mood Film · Outdoor (12s)",
      dwellMs: 12500,
      eyebrow: { en: "U2 Outdoor · Coastal & Resort Programs", "zh-Hant": "U2 Outdoor · 全天候戶外度假系列", "zh-Hans": "U2 Outdoor · 全天候户外度假系列" },
      title: { en: "All-Weather Outdoor Living Engineered for Global Climates.", "zh-Hant": "經得起全球氣候考驗的全天候戶外家具系列。", "zh-Hans": "经得起全球气候考验的全天候户外家具系列。" },
      body: { en: "From Caribbean resort terraces to Australian backyard retailers — weather-resistant weaves, powder-coated frames, and container-optimized nesting.", "zh-Hant": "服務加勒比度假酒店至澳洲戶外零售商，兼具耐候編織結構與高效裝櫃疊放設計。", "zh-Hans": "服务加勒比度假酒店至澳洲户外零售商，兼具耐候编织结构与高效装柜叠放设计。" },
      cta1: { label: { en: "Preview Outdoor Division", "zh-Hant": "預覽戶外系列", "zh-Hans": "预览户外系列" }, route: "collections", cat: "outdoor" },
      cta2: { label: { en: "Factory & QC Standards", "zh-Hant": "了解工廠品管", "zh-Hans": "了解工厂品控" }, route: "factory" }
    },
    {
      id: "spring-2027",
      img: "assets/hero-curved-boucle.jpg",
      eyebrow: { en: "Spring 2027 Preview · Euroline & Modular Living", "zh-Hant": "2027 春季預覽 · Euroline 與模組沙發系列", "zh-Hans": "2027 春季预览 · Euroline 与模块沙发系列" },
      title: { en: "Spring 2027 Collection — Private Trade Preview Now Open.", "zh-Hant": "2027 春季新系列 — 貿易會員專屬預覽現已開放。", "zh-Hans": "2027 春季新系列 — 贸易会员专属预览现已开放。" },
      body: { en: "Register ahead of CIFF Guangzhou (Mar 18–21) to unlock full specification sheets, 40HC loading ratios, and pre-season allocation slots.", "zh-Hant": "於三月廣州家具展前完成貿易審核，搶先查閱完整規格表、裝櫃數據與春季優先排產名額。", "zh-Hans": "于三月广州家具展前完成贸易审核，抢先查阅完整规格表、装柜数据与春季优先排产名额。" },
      cta1: { label: { en: "Register for Trade Access", "zh-Hant": "立即申請貿易會員", "zh-Hans": "立即申请贸易会员" }, route: "apply" },
      cta2: { label: { en: "Trade Member Sign In", "zh-Hant": "貿易會員登入", "zh-Hans": "贸易会员登录" }, action: "openOtp" }
    },
    {
      id: "qc-consolidation",
      img: "assets/showroom-recliners-3.webp",
      eyebrow: { en: "Audited QC · Mixed-Container Consolidation", "zh-Hant": "國際認證品管 · 多品項拼櫃整合", "zh-Hans": "国际认证品控 · 多品类拼柜整合" },
      title: { en: "SGS · BV · REACH · FSC Audited at Every Container.", "zh-Hant": "每一只貨櫃皆落實 SGS · BV · REACH · FSC 認證標準。", "zh-Hans": "每一只货柜均落实 SGS · BV · REACH · FSC 认证标准。" },
      body: { en: "Combine complementary lines within the same loading port, verify inspection checklists before dispatch, and work directly with U2 Living.", "zh-Hant": "支援同裝船港多系列靈活拼櫃、出貨前完整檢驗把關，並由 U2 Living 全程對接。", "zh-Hans": "支持同装船港多系列灵活拼柜、出货前完整检验把关，并由 U2 Living 全程对接。" },
      cta1: { label: { en: "Explore Factory & QC", "zh-Hant": "查看工廠與品管流程", "zh-Hans": "查看工厂与品控流程" }, route: "factory" },
      cta2: { label: { en: "Contact U2 Living", "zh-Hant": "聯絡 U2 Living", "zh-Hans": "联系 U2 Living" }, route: "contact" }
    }
  ],

  // 4 Official Product Categories (Locked by Victor Wu, 27 Dec 2026)
  categories: [
    {
      id: "living",
      img: "assets/showroom-recliners-4.webp",
      name: { en: "Sofa", "zh-Hant": "沙發系列", "zh-Hans": "沙发系列" },
      publicDesc: { en: "Recliners & Corner Recliners · Sofabeds (Euroline, Click Clack, Roller, Trifold) · Sofa 321 & Corners", "zh-Hant": "機能沙發與轉角 · 沙發床 (Euroline/折疊/滾輪) · 321 與轉角沙發", "zh-Hans": "功能沙发与转角 · 沙发床 (Euroline/折叠/滚轮) · 321 与转角沙发" },
      subcats: ["Recliners & Corner Recliners", "Sofabed (Euroline, Click Clack, Roller, Trifold)", "Sofa 321 & Corners"],
      tradeCount: "Recliners · Sofabed · 321 & Corners"
    },
    {
      id: "bedroom",
      img: "assets/bed-alabama.webp",
      name: { en: "Bed", "zh-Hant": "臥室與床具", "zh-Hans": "卧室与床具" },
      publicDesc: { en: "Upholstered Beds · Pocket Spring Mattresses", "zh-Hant": "軟包床架 · 獨立筒彈簧床墊", "zh-Hans": "软包床架 · 独立袋装弹簧床垫" },
      subcats: ["Upholstered Beds", "Mattress"],
      tradeCount: "Upholstered Beds · Mattress"
    },
    {
      id: "dining",
      img: "assets/dining-terracotta.webp",
      name: { en: "Dining", "zh-Hant": "餐廳系列", "zh-Hans": "餐厅系列" },
      publicDesc: { en: "Dining Tables & Dining Chairs", "zh-Hant": "餐桌與餐椅系列", "zh-Hans": "餐桌与餐椅系列" },
      subcats: ["Dining Table", "Dining Chair"],
      tradeCount: "Dining Table · Dining Chair"
    },
    {
      id: "outdoor",
      img: "assets/outdoor-bistro.webp",
      name: { en: "U2 Outdoor", "zh-Hant": "U2 戶外系列", "zh-Hans": "U2 户外系列" },
      publicDesc: { en: "Lounge Sets · Balcony 3pc · Dining 3/5/7/9pc · Sunlounge · Hanging Pods · Misc", "zh-Hant": "戶外沙發 · 陽台三件組 · 戶外餐桌椅 · 躺椅 · 吊籃 · 配件", "zh-Hans": "户外沙发 · 阳台三件套 · 户外餐桌椅 · 躺椅 · 吊篮 · 其他" },
      subcats: ["Outdoor Lounge Sets (2+1+1, Corners)", "Balcony Sets (3pcs)", "Outdoor Dining (3/5/7/9pcs)", "Sunlounge", "Hanging Pods", "Misc"],
      tradeCount: "Lounge · Balcony · Dining · Pods"
    }
  ],

  // PUBLIC OPTION A: Named Collection Series Only (ZERO SKUs, ZERO features, ZERO fabric counts, ZERO specs)
  publicCollectionsA: [
    {
      id: "col-bono",
      category: "living",
      img: "assets/showroom-recliners-3.webp",
      series: { en: "Bono Series", "zh-Hant": "Bono 系列", "zh-Hans": "Bono 系列" },
      division: { en: "Motion Seating Program", "zh-Hant": "機能座椅系列", "zh-Hans": "功能座椅系列" },
      note: { en: "Curated silhouettes developed for high-turn retail floors.", "zh-Hant": "專為高周轉零售展場打造的精選輪廓系列。", "zh-Hans": "专为高周转零售展场打造的精选轮廓系列。" }
    },
    {
      id: "col-modular",
      category: "living",
      img: "assets/hero-curved-boucle.jpg",
      series: { en: "Euroline & Modular Series", "zh-Hant": "Euroline 與模組系列", "zh-Hans": "Euroline 与模块系列" },
      division: { en: "Convertible & Contemporary Living", "zh-Hant": "現代與沙發床客廳系列", "zh-Hans": "现代与沙发床客厅系列" },
      note: { en: "Refined silhouettes tailored for international retail and hospitality floors.", "zh-Hant": "契合國際零售與酒店專案的俐落現代沙發系列。", "zh-Hans": "契合国际零售与酒店项目的利落现代沙发系列。" }
    },
    {
      id: "col-mari",
      category: "dining",
      img: "assets/dining-mari.webp",
      series: { en: "Mari & Solis Dining", "zh-Hant": "Mari & Solis 餐廳系列", "zh-Hans": "Mari & Solis 餐厅系列" },
      division: { en: "Contemporary Dining Program", "zh-Hant": "現代餐廳系列", "zh-Hans": "现代餐厅系列" },
      note: { en: "Balanced residential and hospitality dining ensembles.", "zh-Hant": "兼顧居家與餐旅空間的現代餐桌椅組合。", "zh-Hans": "兼顾居家与餐旅空间的现代餐桌椅组合。" }
    },
    {
      id: "col-italia",
      category: "bedroom",
      img: "assets/bed-agata.webp",
      series: { en: "U2 Italia Suites", "zh-Hant": "U2 Italia 臥室系列", "zh-Hans": "U2 Italia 卧室系列" },
      division: { en: "Coordinated Bedroom Program", "zh-Hant": "整體臥室套組", "zh-Hans": "整体卧室套组" },
      note: { en: "Complete suite styling with unified tones and architectural lines.", "zh-Hant": "色調與建築線條一致的完整套房家具方案。", "zh-Hans": "色调与建筑线条一致的完整套房家具方案。" }
    },
    {
      id: "col-outdoor-lounge",
      category: "outdoor",
      img: "assets/outdoor-curved-lounge.webp",
      series: { en: "U2 Outdoor Resort", "zh-Hant": "U2 Outdoor 度假系列", "zh-Hans": "U2 Outdoor 度假系列" },
      division: { en: "All-Weather Lounge Program", "zh-Hant": "全天候戶外休閒系列", "zh-Hans": "全天候户外休闲系列" },
      note: { en: "Designed for sunny coastal hospitality and patio retail programs.", "zh-Hant": "專為濱海酒店露台與戶外零售通路研發。", "zh-Hans": "专为滨海酒店露台与户外零售渠道研发。" }
    },
    {
      id: "col-outdoor-bistro",
      category: "outdoor",
      img: "assets/outdoor-poolside.webp",
      series: { en: "U2 Outdoor Terrace", "zh-Hant": "U2 Outdoor 露台系列", "zh-Hans": "U2 Outdoor 露台系列" },
      division: { en: "Compact Patio Program", "zh-Hant": "輕巧露台家具系列", "zh-Hans": "轻巧露台家具系列" },
      note: { en: "Refined poolside and balcony settings engineered for commercial durability.", "zh-Hant": "兼具商用耐用性與輕盈視覺的陽台泳池方案。", "zh-Hans": "兼具商用耐用性与轻盈视觉的阳台泳池方案。" }
    }
  ],

  // PUBLIC OPTION B: Mood / Room Installations Only (ZERO collection names, ZERO isolated items)
  publicMoodsB: [
    {
      id: "mood-hk",
      category: "living",
      img: "assets/hero-loft-modular.jpg",
      title: { en: "Contemporary Loft Living · Global Retail", "zh-Hant": "現代挑高住宅客廳空間 · 國際零售", "zh-Hans": "现代挑高住宅客厅空间 · 国际零售" },
      context: { en: "Architectural neutral palette curated for metropolitan residential developments.", "zh-Hant": "專為都會住宅專案規劃的溫潤中性色系客廳氛圍。", "zh-Hans": "专为都会住宅项目规划的温润中性色系客厅氛围。" }
    },
    {
      id: "mood-pr",
      category: "dining",
      img: "assets/dining-terracotta.webp",
      title: { en: "Contemporary Dining Room · Latin America & Caribbean", "zh-Hant": "現代餐廳陳設 · 拉美與加勒比市場", "zh-Hans": "现代餐厅陈设 · 拉美与加勒比市场" },
      context: { en: "Warm architectural tones tailored for multi-store furniture retailers.", "zh-Hant": "契合多門市家具零售品牌的溫潤建築質感餐廳佈置。", "zh-Hans": "契合多门店家具零售品牌的温润建筑质感餐厅布置。" }
    },
    {
      id: "mood-suite",
      category: "bedroom",
      img: "assets/bed-sabrina.webp",
      title: { en: "Modern Hotel Master Suite · Asia-Pacific", "zh-Hant": "現代精品酒店套房 · 亞太區", "zh-Hans": "现代精品酒店套房 · 亚太区" },
      context: { en: "Coordinated suite furniture supplied with unified finishing and transit-ready packing.", "zh-Hant": "統一塗裝標準與長途防護包裝的整體酒店臥室專案。", "zh-Hans": "统一涂装标准与长途防护包装的整体酒店卧室项目。" }
    },
    {
      id: "mood-resort",
      category: "outdoor",
      img: "assets/outdoor-curved-lounge.webp",
      title: { en: "Poolside Resort Pavilion · Australia & Oceania", "zh-Hant": "泳池度假涼亭空間 · 澳洲與大洋洲", "zh-Hans": "泳池度假凉亭空间 · 澳洲与大洋洲" },
      context: { en: "Outdoor hospitality seating staged for high-UV coastal environments.", "zh-Hant": "針對高紫外線濱海氣候打造的戶外度假休憩空間。", "zh-Hans": "针对高紫外线滨海气候打造的户外度假休憩空间。" }
    },
    {
      id: "mood-showroom",
      category: "living",
      img: "assets/showroom-recliners-4.webp",
      title: { en: "Trade Showroom Floor · Dongguan Gallery", "zh-Hant": "貿易買家展廳實景 · 東莞展示空間", "zh-Hans": "贸易买家展厅实景 · 东莞展示空间" },
      context: { en: "Private gallery appointments and 3D digital walkthroughs for approved partners.", "zh-Hant": "為審核夥伴提供預約制實體看樣與 3D 數位導覽。", "zh-Hans": "为审核伙伴提供预约制实体看样与 3D 数字导览。" }
    },
    {
      id: "mood-terrace",
      category: "outdoor",
      img: "assets/outdoor-bistro.webp",
      title: { en: "Boutique Courtyard Terrace · Europe & Med", "zh-Hant": "精品庭院露台陳設 · 歐洲與地中海", "zh-Hans": "精品庭院露台陈设 · 欧洲与地中海" },
      context: { en: "Intimate two-seat hospitality layouts paired with low-maintenance surfaces.", "zh-Hant": "易於日常維護的精品餐旅雙人戶外庭院陳設。", "zh-Hans": "易于日常维护的精品餐旅双人户外庭院陈设。" }
    }
  ],

  // PUBLIC OPTION C: Editorial Craft & Atmosphere (Deliberate dark luxury framing + craftsmanship details — NO cheap blur)
  publicEditorialC: [
    {
      id: "ed-upholstery",
      category: "living",
      img: "assets/accent-tufted-ivory.jpg",
      tag: { en: "Upholstery & Stitching", "zh-Hant": "面料與縫線工藝", "zh-Hans": "面料与缝线工艺" },
      title: { en: "Tactile Performance Textiles", "zh-Hant": "觸感機能織物細節", "zh-Hans": "触感功能织物细节" },
      caption: { en: "Martindale rub-tested fabrics developed directly with Haining mills and inspected prior to packing.", "zh-Hant": "由海寧辦事處直連布廠開發並通過耐磨測試的精品織物。", "zh-Hans": "由海宁办事处直连布厂开发并通过耐磨测试的精品织物。" }
    },
    {
      id: "ed-wood",
      category: "living",
      img: "assets/recliner-bentwood.webp",
      tag: { en: "Frame & Finish", "zh-Hant": "結構與木作飾面", "zh-Hans": "结构与木作饰面" },
      title: { en: "Architectural Joinery & Curves", "zh-Hant": "建築感曲木與結構工藝", "zh-Hans": "建筑感曲木与结构工艺" },
      caption: { en: "FSC-certified timber components balanced for daily commercial endurance.", "zh-Hant": "採用 FSC 認證木構件，兼顧線條美感與商用耐用度。", "zh-Hans": "采用 FSC 认证木构件，兼顾线条美感与商用耐用度。" }
    },
    {
      id: "ed-stone",
      category: "dining",
      img: "assets/dining-round-oak.webp",
      tag: { en: "Surface Engineering", "zh-Hant": "桌面表層工藝", "zh-Hans": "桌面表层工艺" },
      title: { en: "Warm Veneers & Mineral Surfaces", "zh-Hant": "溫潤木紋與礦物飾面", "zh-Hans": "温润木纹与矿物饰面" },
      caption: { en: "Transit-stabilized table tops engineered against humidity shifts in ocean freight.", "zh-Hant": "專為遠洋海運溫濕度變化強化的穩固桌面結構。", "zh-Hans": "专为远洋海运温湿度变化强化的稳固桌面结构。" }
    },
    {
      id: "ed-weave",
      category: "outdoor",
      img: "assets/outdoor-ptxd1215.webp",
      cropClass: "crop-hide-sku",
      tag: { en: "All-Weather Weave", "zh-Hant": "全天候手工編織", "zh-Hans": "全天候手工编织" },
      title: { en: "UV-Stabilized Outdoor Craft", "zh-Hant": "抗紫外線戶外編織工藝", "zh-Hans": "抗紫外线户外编织工艺" },
      caption: { en: "Hand-tensioned synthetic rattan paired with quick-dry resort upholstery.", "zh-Hant": "手工緊密編織耐候藤條搭配快乾度假級坐墊。", "zh-Hans": "手工紧密编织耐候藤条搭配快干度假级坐垫。" }
    },
    {
      id: "ed-bedroom",
      category: "bedroom",
      img: "assets/bed-alabama.webp",
      tag: { en: "Lighting & Millwork", "zh-Hant": "燈光與系統木作", "zh-Hans": "灯光与系统木作" },
      title: { en: "Integrated Architectural Panels", "zh-Hant": "一體式建築木作背板", "zh-Hans": "一体式建筑木作背板" },
      caption: { en: "Clean-lined suite geometry crafted for repeatable hospitality installations.", "zh-Hant": "專為飯店與住宅批量專案打造的俐落幾何系統。", "zh-Hans": "专为酒店与住宅批量项目打造的利落几何系统。" }
    },
    {
      id: "ed-qc",
      category: "outdoor",
      img: "assets/outdoor-pod.webp",
      tag: { en: "Container Packaging & QC", "zh-Hant": "品管與裝櫃標準", "zh-Hans": "品控与装柜标准" },
      title: { en: "Container-Ready Precision", "zh-Hant": "精準化貨櫃包裝品管", "zh-Hans": "精准化货柜包装品控" },
      caption: { en: "Drop-tested cartons and pre-shipment inspections audited by SGS & Bureau Veritas.", "zh-Hant": "出貨前完成摔箱測試與 SGS／BV 第三方公證檢驗。", "zh-Hans": "出货前完成摔箱测试与 SGS／BV 第三方公证检验。" }
    }
  ],

  // TRADE-ONLY FULL PRODUCT CATALOGUE (15 authentic SKUs across 4 divisions + Shenzhen & Ningbo FOB ports!)
  // NOTE: In real production Next.js, this lives strictly server-side behind Supabase Auth + Postgres RLS.
  products: [
    {
      id: "bono-306",
      sku: "BONO-306",
      name: "Bono 306 Swivel Rocker Recliner",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/recliner-mustard.webp",
      tagline: "360° swivel base · Manual latch or USB-C power motion · 6 performance chenille colors",
      dims: "92 × 96 × 101 cm",
      carton: "94 × 78 × 66 cm (1 ctn / pc)",
      hsCode: "9401.61",
      cbm: 0.48,
      load40hq: 138,
      load20gp: 56,
      moq: 20,
      leadTime: "45 days",
      tier2Price: 178,
      bands: [
        { range: "20–59 pcs", min: 20, price: 186 },
        { range: "60–137 pcs", min: 60, price: 178 },
        { range: "138+ (1×40HQ)", min: 138, price: 169 }
      ],
      certs: ["REACH", "FSC", "SGS"],
      swatches: ["Ochre Chenille", "Slate Grey", "Warm Ivory", "Espresso"]
    },
    {
      id: "euroline-rc",
      sku: "EURO-214",
      name: "Euroline Bentwood Manual Recliner",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/recliner-bentwood.webp",
      tagline: "Curved black ash armrests · Side lever recline · Stain-resistant microfiber",
      dims: "84 × 91 × 103 cm",
      carton: "86 × 76 × 64 cm (1 ctn / pc)",
      hsCode: "9401.61",
      cbm: 0.42,
      load40hq: 158,
      load20gp: 64,
      moq: 25,
      leadTime: "40–45 days",
      tier2Price: 149,
      bands: [
        { range: "25–79 pcs", min: 25, price: 156 },
        { range: "80–157 pcs", min: 80, price: 149 },
        { range: "158+ (1×40HQ)", min: 158, price: 142 }
      ],
      certs: ["FSC", "REACH"],
      swatches: ["Mocha Microfiber", "Graphite", "Sandstone"]
    },
    {
      id: "bono-302",
      sku: "BONO-302",
      name: "Bono 302 Terracotta Sleeper Sectional",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/sofa-terracotta-sleeper.webp",
      tagline: "Pull-out trundle bed · Gas-lift storage chaise · Adjustable ratchet headrest",
      dims: "288 × 198 × 88 cm",
      carton: "3 cartons / set",
      hsCode: "9401.41",
      cbm: 2.10,
      load40hq: 32,
      load20gp: 13,
      moq: 10,
      leadTime: "45–50 days",
      tier2Price: 545,
      bands: [
        { range: "10–19 sets", min: 10, price: 568 },
        { range: "20–31 sets", min: 20, price: 545 },
        { range: "32+ (1×40HQ)", min: 32, price: 518 }
      ],
      certs: ["SGS", "REACH", "FSC"],
      swatches: ["Terracotta Suede", "Warm Taupe", "Sage Mint", "Charcoal"]
    },
    {
      id: "bono-304",
      sku: "BONO-304",
      name: "Bono 304 Modular Taupe Sofa Bed",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/sofa-taupe-sleeper.webp",
      tagline: "L-shape pull-out sleeper · Dual lift headrests · Matching storage ottoman",
      dims: "268 × 185 × 90 cm",
      carton: "3 cartons / set",
      hsCode: "9401.41",
      cbm: 1.88,
      load40hq: 36,
      load20gp: 14,
      moq: 10,
      leadTime: "45–50 days",
      tier2Price: 495,
      bands: [
        { range: "10–19 sets", min: 10, price: 515 },
        { range: "20–35 sets", min: 20, price: 495 },
        { range: "36+ (1×40HQ)", min: 36, price: 472 }
      ],
      certs: ["SGS", "REACH"],
      swatches: ["Warm Taupe", "Oatmeal", "Dove Grey"]
    },
    {
      id: "bono-305",
      sku: "BONO-305",
      name: "Bono 305 Mint Console Sleeper Sectional",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/sofa-mint-sleeper.webp",
      tagline: "Hidden fold-out arm cup-holders · Lift storage ottoman · Pull-out bed",
      dims: "272 × 188 × 92 cm",
      carton: "3 cartons / set",
      hsCode: "9401.41",
      cbm: 1.95,
      load40hq: 34,
      load20gp: 14,
      moq: 10,
      leadTime: "45–50 days",
      tier2Price: 528,
      bands: [
        { range: "10–19 sets", min: 10, price: 548 },
        { range: "20–33 sets", min: 20, price: 528 },
        { range: "34+ (1×40HQ)", min: 34, price: 502 }
      ],
      certs: ["SGS", "REACH", "FSC"],
      swatches: ["Eucalyptus Mint", "Stone Grey", "Sand"]
    },
    {
      id: "bono-309",
      sku: "BONO-309",
      name: "Bono 309 U-Shape Dual-Storage Sectional",
      category: "living",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/sofa-mauve-u-sleeper.webp",
      tagline: "Double lift-up storage chaises · Full-width sleeper · Brushed chrome feet",
      dims: "335 × 198 × 88 cm",
      carton: "4 cartons / set",
      hsCode: "9401.41",
      cbm: 2.48,
      load40hq: 27,
      load20gp: 11,
      moq: 8,
      leadTime: "50 days",
      tier2Price: 640,
      bands: [
        { range: "8–15 sets", min: 8, price: 665 },
        { range: "16–26 sets", min: 16, price: 640 },
        { range: "27+ (1×40HQ)", min: 27, price: 610 }
      ],
      certs: ["SGS", "REACH"],
      swatches: ["Mauve Taupe", "Anthracite", "Sandstone"]
    },
    {
      id: "nordic-push",
      sku: "U22-293",
      name: "Nordic Push-Back Accent Recliner",
      category: "living",
      port: "FOB Ningbo",
      hub: "Haining",
      img: "assets/recliner-teal.webp",
      tagline: "Slim-profile push-back recline · Solid beech legs · Compact KD carton",
      dims: "74 × 85 × 100 cm",
      carton: "76 × 72 × 54 cm (1 ctn / pc)",
      hsCode: "9401.61",
      cbm: 0.30,
      load40hq: 224,
      load20gp: 92,
      moq: 30,
      leadTime: "40 days",
      tier2Price: 118,
      bands: [
        { range: "30–99 pcs", min: 30, price: 124 },
        { range: "100–223 pcs", min: 100, price: 118 },
        { range: "224+ (1×40HQ)", min: 224, price: 111 }
      ],
      certs: ["FSC", "REACH"],
      swatches: ["Teal Linen", "Mustard", "Warm Grey"]
    },
    {
      id: "mari-120",
      sku: "MARI-120",
      name: "Mari 120cm Sintered Stone Dining Set (1+4)",
      category: "dining",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/dining-mari.webp",
      tagline: "12mm Carrara-vein sintered stone top · Matte black steel legs · 4 velvet chairs",
      dims: "Table Ø120 × 75 cm",
      carton: "3 cartons / set (table + legs + 4 chairs)",
      hsCode: "9403.20",
      cbm: 0.56,
      load40hq: 120,
      load20gp: 48,
      moq: 15,
      leadTime: "45 days",
      tier2Price: 286,
      bands: [
        { range: "15–49 sets", min: 15, price: 298 },
        { range: "50–119 sets", min: 50, price: 286 },
        { range: "120+ (1×40HQ)", min: 120, price: 272 }
      ],
      certs: ["SGS", "REACH"],
      swatches: ["White Marble / Dove Grey", "White Marble / Espresso"]
    },
    {
      id: "solis-180",
      sku: "SOLIS-180",
      name: "Solis 180cm X-Base Dining Set (1+4)",
      category: "dining",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/dining-terracotta.webp",
      tagline: "Rectangular sintered stone top · Architectural X-leg base · 4 ribbed velvet chairs",
      dims: "Table 180 × 90 × 75 cm",
      carton: "3 cartons / set",
      hsCode: "9403.20",
      cbm: 0.68,
      load40hq: 98,
      load20gp: 40,
      moq: 15,
      leadTime: "45 days",
      tier2Price: 348,
      bands: [
        { range: "15–44 sets", min: 15, price: 362 },
        { range: "45–97 sets", min: 45, price: 348 },
        { range: "98+ (1×40HQ)", min: 98, price: 332 }
      ],
      certs: ["SGS", "BV"],
      swatches: ["Terracotta Velvet", "Emerald", "Warm Sand"]
    },
    {
      id: "verona-ext",
      sku: "VERO-135",
      name: "Verona Round Extendable Oak Dining Set",
      category: "dining",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/dining-round-oak.webp",
      tagline: "White-oak melamine top · Black spider steel base · 4 cream curved armchairs",
      dims: "Ø135 × 75 cm",
      carton: "3 cartons / set",
      hsCode: "9403.60",
      cbm: 0.62,
      load40hq: 108,
      load20gp: 44,
      moq: 15,
      leadTime: "45 days",
      tier2Price: 315,
      bands: [
        { range: "15–49 sets", min: 15, price: 328 },
        { range: "50–107 sets", min: 50, price: 315 },
        { range: "108+ (1×40HQ)", min: 108, price: 299 }
      ],
      certs: ["FSC", "SGS"],
      swatches: ["Natural Oak / Cream", "Walnut / Charcoal"]
    },
    {
      id: "agata-bed",
      sku: "IT-AGATA",
      name: "Agata Complete Bedroom Suite (5-Piece)",
      category: "bedroom",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/bed-agata.webp",
      tagline: "Upholstered Queen/King bed · 6-drawer dresser + mirror · 2 nightstands · Mirrored wardrobe",
      dims: "Bed 180 × 200 cm · Wardrobe 240 cm",
      carton: "9 flat-pack cartons / suite",
      hsCode: "9403.50",
      cbm: 1.54,
      load40hq: 44,
      load20gp: 18,
      moq: 10,
      leadTime: "50–55 days",
      tier2Price: 685,
      bands: [
        { range: "10–19 suites", min: 10, price: 715 },
        { range: "20–43 suites", min: 20, price: 685 },
        { range: "44+ (1×40HQ)", min: 44, price: 650 }
      ],
      certs: ["FSC", "BV", "REACH"],
      swatches: ["Warm Cashmere Oak", "Silver Ash"]
    },
    {
      id: "alabama-01",
      sku: "IT-ALAB01",
      name: "Alabama 01 LED Oak Bedroom Suite",
      category: "bedroom",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/bed-alabama.webp",
      tagline: "Integrated LED headboard panel · Soft-close drawers · Matching mirror dresser",
      dims: "Headboard 290 cm · Bed 160/180 cm",
      carton: "7 flat-pack cartons / suite",
      hsCode: "9403.50",
      cbm: 1.28,
      load40hq: 52,
      load20gp: 21,
      moq: 10,
      leadTime: "50 days",
      tier2Price: 575,
      bands: [
        { range: "10–24 suites", min: 10, price: 598 },
        { range: "25–51 suites", min: 25, price: 575 },
        { range: "52+ (1×40HQ)", min: 52, price: 548 }
      ],
      certs: ["FSC", "SGS"],
      swatches: ["Sonoma Oak / Slate", "Walnut / Charcoal"]
    },
    {
      id: "ptxd-1215",
      sku: "PTXD-1215",
      name: "PTXD-1215 4-Piece Wicker Patio Sofa Set",
      category: "outdoor",
      port: "FOB Ningbo",
      hub: "Haining",
      img: "assets/outdoor-ptxd1215.webp",
      cropClass: "crop-hide-sku",
      tagline: "2-seater + 2 armchairs + tempered-glass table · UV PE rattan · Water-repellent cushions",
      dims: "Sofa 128 × 68 × 76 cm",
      carton: "2 KD cartons / set",
      hsCode: "9401.79",
      cbm: 0.44,
      load40hq: 152,
      load20gp: 62,
      moq: 30,
      leadTime: "45 days",
      tier2Price: 162,
      bands: [
        { range: "30–79 sets", min: 30, price: 170 },
        { range: "80–151 sets", min: 80, price: 162 },
        { range: "152+ (1×40HQ)", min: 152, price: 154 }
      ],
      certs: ["SGS", "REACH"],
      swatches: ["Mixed Grey Rattan", "Espresso Brown"]
    },
    {
      id: "pod-09",
      sku: "POD-09",
      name: "Coastal Hanging Egg Pod Chair",
      category: "outdoor",
      port: "FOB Ningbo",
      hub: "Haining",
      img: "assets/outdoor-pod.webp",
      tagline: "Powder-coated steel C-stand · Open-weave PE basket · Removable headrest & plush cushion",
      dims: "105 × 105 × 195 cm",
      carton: "Nested KD stackable pack",
      hsCode: "9401.79",
      cbm: 0.34,
      load40hq: 196,
      load20gp: 80,
      moq: 40,
      leadTime: "40–45 days",
      tier2Price: 89,
      bands: [
        { range: "40–99 pcs", min: 40, price: 94 },
        { range: "100–195 pcs", min: 100, price: 89 },
        { range: "196+ (1×40HQ)", min: 196, price: 84 }
      ],
      certs: ["SGS", "BV"],
      swatches: ["Espresso / Mist Grey", "Natural / Ivory"]
    },
    {
      id: "bm-25-q",
      sku: "BM-25-Q",
      name: "SleepMaster BM-25 Roller-in-Box Mattress (Queen)",
      category: "bedroom",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/bed-sabrina.webp",
      tagline: "30cm Euro Top pocket spring · 3cm memory foam · Vacuum-rolled box · 10-yr warranty · Ideal 40HQ filler",
      dims: "152 × 203 × 30 cm (Boxed roll)",
      carton: "1 rolled vacuum-pack carton (0.21 CBM)",
      hsCode: "9404.21",
      cbm: 0.21,
      load40hq: 320,
      load20gp: 130,
      moq: 20,
      leadTime: "30–35 days",
      tier2Price: 112,
      isFiller: true,
      bands: [
        { range: "20–59 pcs", min: 20, price: 118 },
        { range: "60–149 pcs", min: 60, price: 112 },
        { range: "150+ pcs", min: 150, price: 105 }
      ],
      certs: ["SGS", "REACH", "10-Yr Warranty"],
      swatches: ["Bamboo Knitting Ivory"]
    },
    {
      id: "dc-1292",
      sku: "DC-1292",
      name: "U2 Dining DC-1292 Quilted Chair (4PC/CTN)",
      category: "dining",
      port: "FOB Shenzhen",
      hub: "Dongguan",
      img: "assets/dining-terracotta.webp",
      tagline: "Quilted upholstery dining chair · Matte black steel legs · Compact 4-pc carton · Ideal 40HQ filler",
      dims: "46 × 54 × 88 cm",
      carton: "4 pcs / carton (0.163 CBM / pc)",
      hsCode: "9401.71",
      cbm: 0.163,
      load40hq: 416,
      load20gp: 168,
      moq: 24,
      leadTime: "35 days",
      tier2Price: 34,
      isFiller: true,
      bands: [
        { range: "24–96 pcs", min: 24, price: 36 },
        { range: "100–240 pcs", min: 100, price: 34 },
        { range: "244+ pcs", min: 244, price: 31 }
      ],
      certs: ["SGS", "FSC"],
      swatches: ["Terracotta Velvet", "Dove Grey", "Warm Cream"]
    },
    {
      id: "ws-x1",
      sku: "WS-X1",
      name: "WS-X1 All-Weather HDPE Adirondack Chair",
      category: "outdoor",
      port: "FOB Ningbo",
      hub: "Haining",
      img: "assets/outdoor-adirondack.webp",
      cropClass: "crop-hide-price",
      tagline: "100% recycled marine-grade HDPE · Built-in cup holder · Flat-pack 0.058 CBM · Ideal Ningbo 40HQ filler",
      dims: "78 × 88 × 94 cm",
      carton: "Flat-pack carton (0.058 CBM)",
      hsCode: "9401.80",
      cbm: 0.058,
      load40hq: 1158,
      load20gp: 470,
      moq: 100,
      leadTime: "35–40 days",
      tier2Price: 41,
      isFiller: true,
      bands: [
        { range: "100–399 pcs", min: 100, price: 43 },
        { range: "400–1157 pcs", min: 400, price: 41 },
        { range: "1158+ (1×40HQ)", min: 1158, price: 38.5 }
      ],
      certs: ["REACH", "SGS"],
      swatches: ["Coastal White", "Driftwood Grey", "Navy", "Cedar"]
    }
  ],

  // TRUE 360° INTERACTIVE VIRTUAL SHOWROOM (AI-Generated 2K Equirectangular Spheres + Zillow Floor Rings + Persistent Side Menu)
  showroomRooms: [
    {
      id: "room-living",
      panoKey: "living",
      initYaw: 10,
      initPitch: -12,
      initFov: 84,
      name: { en: "Living Room", "zh-Hant": "客廳空間", "zh-Hans": "客厅空间" },
      scale: "360° Living Space · 5.2m × 4.6m",
      img: "assets/pano-living-360.jpg",
      doors: [
        { yaw: 50, pitch: -28, targetRoom: 1, label: "Walk to Dining Room" },
        { yaw: 146, pitch: -24, targetRoom: 1, label: "Enter Dining Archway" },
        { yaw: -98, pitch: -22, targetRoom: 2, label: "Walk to Master Bedroom" }
      ],
      hotspots: [
        {
          yaw: 0, pitch: -18, productId: "bono-302",
          publicSeries: "Dawson & Bono Modular Living",
          materialNote: "Heavyweight 520gsm performance bouclé & stain-guard suede · Kiln-dried FSC frame",
          swatches: [
            { name: "Warm Ivory Bouclé", hex: "#E8E0D5", img: "assets/hero-curved-boucle.jpg" },
            { name: "Terracotta Suede", hex: "#B4553E", img: "assets/sofa-terracotta-sleeper.webp" },
            { name: "Oatmeal Linen", hex: "#CFC2AE", img: "assets/sofa-taupe-sleeper.webp" },
            { name: "Charcoal Weave", hex: "#43413E", img: "assets/hero-loft-modular.jpg" }
          ],
          sizes: [
            { label: "260cm Compact L", dims: "260 × 178 × 88 cm", cbm: 1.82, load40hq: 37, priceDelta: -35 },
            { label: "288cm Standard L", dims: "288 × 198 × 88 cm", cbm: 2.10, load40hq: 32, priceDelta: 0 },
            { label: "335cm Curved Modular", dims: "335 × 205 × 88 cm", cbm: 2.48, load40hq: 27, priceDelta: 85 }
          ]
        },
        {
          yaw: -36, pitch: -20, productId: "bono-306",
          publicSeries: "Bono Motion Swivel Series",
          materialNote: "360° ball-bearing swivel base · 25,000-cycle tested mechanism · Performance chenille",
          swatches: [
            { name: "Ochre Chenille", hex: "#C89535" },
            { name: "Slate Grey", hex: "#596068" },
            { name: "Warm Ivory", hex: "#EAE3D8" },
            { name: "Espresso", hex: "#4C3B31" }
          ],
          sizes: [
            { label: "Single Swivel (Manual)", dims: "92 × 96 × 101 cm", cbm: 0.48, load40hq: 138, priceDelta: 0 },
            { label: "Single Power USB-C", dims: "92 × 96 × 101 cm", cbm: 0.50, load40hq: 132, priceDelta: 24 },
            { label: "2-Seater Console", dims: "184 × 96 × 101 cm", cbm: 0.94, load40hq: 70, priceDelta: 145 }
          ]
        },
        {
          yaw: 38, pitch: -20, productId: "euroline-rc",
          publicSeries: "Euroline Accent Seating",
          materialNote: "Bentwood ash arm frame · Stain-resistant microfiber · Compact KD carton",
          swatches: [
            { name: "Mocha Microfiber", hex: "#6F5B4B" },
            { name: "Graphite", hex: "#484B4E" },
            { name: "Sandstone", hex: "#C7B9A5" }
          ],
          sizes: [
            { label: "Manual Side-Lever", dims: "84 × 91 × 103 cm", cbm: 0.42, load40hq: 158, priceDelta: 0 },
            { label: "Power Motion + Headrest", dims: "84 × 91 × 103 cm", cbm: 0.45, load40hq: 148, priceDelta: 28 }
          ]
        }
      ]
    },
    {
      id: "room-dining",
      panoKey: "dining",
      initYaw: 0,
      initPitch: -12,
      initFov: 76,
      name: { en: "Dining Room", "zh-Hant": "餐廳空間", "zh-Hans": "餐厅空间" },
      scale: "360° Dining Space · 4.5m × 3.8m",
      img: "assets/pano-dining-360.jpg",
      doors: [
        { yaw: -132, pitch: -22, targetRoom: 0, label: "Walk to Living Room" },
        { yaw: -78, pitch: -22, targetRoom: 2, label: "Walk to Master Bedroom" },
        { yaw: 96, pitch: -20, targetRoom: 3, label: "Step Out to Terrace" }
      ],
      hotspots: [
        {
          yaw: 0, pitch: -18, productId: "solis-180",
          publicSeries: "Solis Stone Dining Series",
          materialNote: "12mm Carrara-vein sintered stone (heat & scratch proof) · Matte black steel X-base",
          swatches: [
            { name: "Carrara / Terracotta Velvet", hex: "#A84A35" },
            { name: "Carrara / Emerald Velvet", hex: "#2F5E4E" },
            { name: "Carrara / Warm Sand", hex: "#CFC2AE" }
          ],
          sizes: [
            { label: "160cm Set (1+4)", dims: "160 × 90 × 75 cm", cbm: 0.60, load40hq: 112, priceDelta: -24 },
            { label: "180cm Set (1+4)", dims: "180 × 90 × 75 cm", cbm: 0.68, load40hq: 98, priceDelta: 0 },
            { label: "200cm Set (1+6)", dims: "200 × 95 × 75 cm", cbm: 0.84, load40hq: 80, priceDelta: 68 }
          ]
        },
        {
          yaw: 46, pitch: -24, productId: "mari-120",
          publicSeries: "Mari Round Dining Series",
          materialNote: "Sintered stone round tabletop · Powder-coated frame · High-density foam seating",
          swatches: [
            { name: "White Marble / Dove Grey", hex: "#B9B5AE" },
            { name: "White Marble / Espresso", hex: "#4D3D33" }
          ],
          sizes: [
            { label: "Ø120cm Round (1+4)", dims: "Ø120 × 75 cm", cbm: 0.56, load40hq: 120, priceDelta: 0 },
            { label: "Ø135cm Round (1+6)", dims: "Ø135 × 75 cm", cbm: 0.70, load40hq: 96, priceDelta: 46 }
          ]
        },
        {
          yaw: -44, pitch: -24, productId: "verona-ext",
          publicSeries: "Verona Architectural Oak",
          materialNote: "FSC white-oak veneer top · Smooth butterfly extension rail · Curved dining chairs",
          swatches: [
            { name: "Natural Oak / Cream", hex: "#D6C2A3" },
            { name: "Smoked Walnut / Charcoal", hex: "#5C4738" }
          ],
          sizes: [
            { label: "Ø135cm Standard", dims: "Ø135 × 75 cm", cbm: 0.62, load40hq: 108, priceDelta: 0 },
            { label: "180cm Extendable", dims: "135–180 × 95 × 75 cm", cbm: 0.74, load40hq: 90, priceDelta: 38 }
          ]
        }
      ]
    },
    {
      id: "room-bedroom",
      panoKey: "bedroom",
      initYaw: -10,
      initPitch: -10,
      initFov: 76,
      name: { en: "Master Bedroom", "zh-Hant": "主臥室空間", "zh-Hans": "主卧室空间" },
      scale: "360° Master Suite · 4.8m × 4.2m",
      img: "assets/pano-bedroom-360.jpg",
      doors: [
        { yaw: -158, pitch: -22, targetRoom: 1, label: "Walk to Dining Room" },
        { yaw: 146, pitch: -22, targetRoom: 3, label: "Step Out to Terrace" }
      ],
      hotspots: [
        {
          yaw: -14, pitch: -16, productId: "agata-bed",
          publicSeries: "U2 Italia Upholstered Suite",
          materialNote: "Soft-touch matte leatherette headboard · E1-grade laminated millwork · Soft-close rails",
          swatches: [
            { name: "Warm Cashmere Oak", hex: "#CBBBA7" },
            { name: "Silver Ash Grey", hex: "#A8A6A2" }
          ],
          sizes: [
            { label: "Queen Bed Frame (150×200)", dims: "164 × 214 × 112 cm", cbm: 0.42, load40hq: 158, priceDelta: -360 },
            { label: "King Bed Frame (180×200)", dims: "194 × 214 × 112 cm", cbm: 0.48, load40hq: 138, priceDelta: -320 },
            { label: "Full 5-Pc Suite (King)", dims: "Bed + Dresser + 2×NS + Wardrobe", cbm: 1.54, load40hq: 44, priceDelta: 0 }
          ]
        },
        {
          yaw: 68, pitch: -6, productId: "alabama-01",
          publicSeries: "U2 Italia Architectural Millwork",
          materialNote: "Integrated warm-LED panel headboard · Scratch-resistant melamine finish · KD flat-pack",
          swatches: [
            { name: "Sonoma Oak / Slate", hex: "#B9A58B" },
            { name: "Walnut / Charcoal", hex: "#5A4639" }
          ],
          sizes: [
            { label: "Queen Suite", dims: "Headboard 265 cm · Bed 160 cm", cbm: 1.18, load40hq: 56, priceDelta: -25 },
            { label: "King Suite", dims: "Headboard 290 cm · Bed 180 cm", cbm: 1.28, load40hq: 52, priceDelta: 0 }
          ]
        },
        {
          yaw: -94, pitch: -18, productId: "bm-25-q",
          publicSeries: "SleepMaster Comfort System",
          materialNote: "Vacuum-rolled pocket-spring mattress · Breathable knitted bamboo cover · High 40HQ density",
          swatches: [
            { name: "Ivory Bamboo Knit", hex: "#EFECE4" },
            { name: "Charcoal Border Plush", hex: "#676460" }
          ],
          sizes: [
            { label: "Queen (150×200cm)", dims: "Rolled box 0.21 CBM", cbm: 0.21, load40hq: 315, priceDelta: 0 },
            { label: "King (180×200cm)", dims: "Rolled box 0.24 CBM", cbm: 0.24, load40hq: 278, priceDelta: 14 }
          ]
        }
      ]
    },
    {
      id: "room-outdoor",
      panoKey: "outdoor",
      initYaw: 0,
      initPitch: -12,
      initFov: 76,
      name: { en: "Outdoor Terrace", "zh-Hant": "戶外露台空間", "zh-Hans": "户外露台空间" },
      scale: "360° Resort Terrace · 6.0m × 4.5m",
      img: "assets/pano-outdoor-360.jpg",
      doors: [
        { yaw: -68, pitch: -18, targetRoom: 0, label: "Enter Living Room" },
        { yaw: -130, pitch: -20, targetRoom: 1, label: "Enter Dining Room" }
      ],
      hotspots: [
        {
          yaw: 0, pitch: -14, productId: "ptxd-1215",
          publicSeries: "U2 Outdoor Curved Resort Lounge",
          materialNote: "2,000-hr UV-tested PE rattan · Rust-proof aluminum frame · Quick-dry hydrophobic cushions",
          swatches: [
            { name: "Espresso Weave / Cream", hex: "#5A4232" },
            { name: "Mixed Grey Rattan", hex: "#7C7974" }
          ],
          sizes: [
            { label: "4-Pc Balcony Set", dims: "Sofa + 2 Chairs + Table", cbm: 0.44, load40hq: 152, priceDelta: 0 },
            { label: "6-Pc Curved Lounge + Ottomans", dims: "Full Circular Resort Set", cbm: 0.86, load40hq: 78, priceDelta: 135 }
          ]
        },
        {
          yaw: 62, pitch: -24, productId: "pod-09",
          publicSeries: "U2 Outdoor Signature Hanging Pod",
          materialNote: "Powder-coated steel C-stand · Hand-woven open PE basket · Nested KD pack",
          swatches: [
            { name: "Espresso / Mist Grey", hex: "#4D3B2E" },
            { name: "Natural Sand / Ivory", hex: "#C5AE8D" }
          ],
          sizes: [
            { label: "Single Hanging Pod", dims: "105 × 105 × 195 cm", cbm: 0.34, load40hq: 196, priceDelta: 0 },
            { label: "Double Resort Pod", dims: "136 × 108 × 198 cm", cbm: 0.52, load40hq: 128, priceDelta: 48 }
          ]
        },
        {
          yaw: -56, pitch: -24, productId: "nordic-push",
          publicSeries: "Terrace Accent Lounge Chair",
          materialNote: "Compact KD frame · All-weather performance upholstery · Ideal container-filler piece",
          swatches: [
            { name: "Teal Weather-Linen", hex: "#3D6E70" },
            { name: "Warm Sand", hex: "#C9BCA8" },
            { name: "Ochre Accent", hex: "#C48F36" }
          ],
          sizes: [
            { label: "Single Lounge Chair", dims: "74 × 85 × 100 cm", cbm: 0.30, load40hq: 224, priceDelta: 0 }
          ]
        }
      ]
    }
  ],

  // WEEKLY TOP DEALS (Luxury Escapes-Inspired Two-Layer B2B Architecture)
  // Layer 1 (Public): Zero SKU codes, zero exact USD prices, zero MOQ/CBM specs — shows inclusions stack, live countdown, % savings range & a blurred "Hidden Member-Only" card!
  // Layer 2 (Trade Member): Unlocks exact SKU, FOB port, weekly promo FOB vs standard Tier 2 FOB, Flex MOQ, remaining 40HQ slots & 1-click quote add.
  weeklyDeals: [
    {
      id: "wk-motion",
      category: "living",
      hiddenPublic: false,
      productId: "bono-306",
      img: "assets/recliner-mustard.webp",
      locationTag: "Dongguan Line · Motion Seating",
      publicRibbon: "Weekly Bestseller",
      publicTitleA: "Bono Motion Seating — Weekly Container Allocation",
      publicTitleB: "Living Space — Motion Container Allocation",
      publicTitleC: "Upholstered Motion — Trade Allocation",
      publicHeadline: "Pre-booked performance chenille run with sharper 40HQ tier rates & reduced mixed-container entry",
      publicInclusions: [
        "Pre-booked dye-lot chenille finishes (zero fabric surcharge)",
        "Reduced mixed-container entry MOQ for approved buyers",
        "Priority pre-shipment AQL & loading photo pack"
      ],
      moreInclusionsCount: 2,
      publicSaveHeadline: "Trade Members save up to 11% on this weekly allocation",
      publicMaskedRate: "FOB USD ••• · Flex MOQ •• pcs",
      tradeHook: "Pre-booked Dongguan fabric run — lower mixed-container entry & 11% sharper FOB this week only.",
      promoPrice: 159,
      standardPrice: 178,
      savingsPct: 11,
      savingsPer40hq: 2622,
      promoMoq: 12,
      slotsLeft: 2,
      slotsTotal: 4,
      endsInSeconds: 168420,
      validUntil: "Fri · 18:00 HKT"
    },
    {
      id: "wk-dining",
      category: "dining",
      hiddenPublic: false,
      productId: "solis-180",
      img: "assets/dining-terracotta.webp",
      locationTag: "Dongguan Line · Contemporary Dining",
      publicRibbon: "Limited Stone Batch",
      publicTitleA: "U2 Dining — Sintered Stone Weekly Run",
      publicTitleB: "Dining Space — Architectural Stone Allocation",
      publicTitleC: "Mineral Surface — Trade Allocation",
      publicHeadline: "Batch-cut Carrara sintered stone tops with faster production turnaround & sharper container economics",
      publicInclusions: [
        "Batch-cut 12mm Carrara-vein sintered stone allocation",
        "Prioritized 35-day production window (beats standard queue)",
        "Drop-tested flat-pack cartons ready for multi-SKU consolidation"
      ],
      moreInclusionsCount: 3,
      publicSaveHeadline: "Trade Members save up to 10% on this weekly allocation",
      publicMaskedRate: "FOB USD ••• · Flex MOQ •• sets",
      tradeHook: "Batch-cut 12mm sintered stone allocation — priority 35-day dispatch & 10% below standard Tier 2 FOB.",
      promoPrice: 312,
      standardPrice: 348,
      savingsPct: 10,
      savingsPer40hq: 3528,
      promoMoq: 10,
      slotsLeft: 1,
      slotsTotal: 3,
      endsInSeconds: 94180,
      validUntil: "Thu · 18:00 HKT"
    },
    {
      id: "wk-outdoor",
      category: "outdoor",
      hiddenPublic: false,
      productId: "pod-09",
      img: "assets/outdoor-pod.webp",
      locationTag: "Haining Line · U2 Outdoor",
      publicRibbon: "High-Yield Filler",
      publicTitleA: "U2 Outdoor — Coastal Resort Seating Run",
      publicTitleB: "Outdoor Terrace — Seasonal Resort Allocation",
      publicTitleC: "All-Weather Weave — Trade Allocation",
      publicHeadline: "Nested KD seasonal resort batch designed for high retail margin & container-yield top-ups",
      publicInclusions: [
        "Nested knock-down cartons maximizing 40HQ load yield",
        "Half-standard trial entry available this week only",
        "UV-stabilized weave with SGS / BV compliance pack included"
      ],
      moreInclusionsCount: 2,
      publicSaveHeadline: "Trade Members save up to 11% on this weekly allocation",
      publicMaskedRate: "FOB USD ••• · Flex MOQ •• pcs",
      tradeHook: "Haining pre-season KD batch — half the usual MOQ & 11% weekly trade reduction (FOB Ningbo).",
      promoPrice: 79,
      standardPrice: 89,
      savingsPct: 11,
      savingsPer40hq: 1960,
      promoMoq: 20,
      slotsLeft: 3,
      slotsTotal: 5,
      endsInSeconds: 214900,
      validUntil: "Fri · 18:00 HKT"
    },
    {
      id: "wk-hidden",
      category: "hidden",
      hiddenPublic: true,
      productId: "bono-302",
      img: "assets/sofa-terracotta-sleeper.webp",
      locationTag: "Dongguan Line · Hidden Member-Only Offer",
      publicRibbon: "Members-Only Hidden Offer",
      publicTitleA: "Hidden Offer — Multi-Function Sleeper Sectional",
      publicTitleB: "Hidden Offer — Private Living Room Program",
      publicTitleC: "Hidden Offer — Protected Flagship Silhouette",
      publicHeadline: "Design-protected flagship sectional with unadvertised container rate & floor-model exclusivity option",
      publicInclusions: [
        "Eligible for Protected Market / Floor-Model Exclusivity*",
        "Unadvertised factory-direct container allocation rate",
        "Complimentary retail-ready photography & fabric swatch kit"
      ],
      moreInclusionsCount: 4,
      publicSaveHeadline: "Members save up to 14% on this hidden offer — design revealed upon approval",
      publicMaskedRate: "HIDDEN DESIGN · FOB USD ••• · Save 14%",
      tradeHook: "Unadvertised Tier 2 flagship rate — design stays hidden from non-members & competitors.",
      promoPrice: 469,
      standardPrice: 545,
      savingsPct: 14,
      savingsPer40hq: 2432,
      promoMoq: 6,
      slotsLeft: 1,
      slotsTotal: 2,
      endsInSeconds: 51240,
      validUntil: "Ends in 14h"
    }
  ],

  testimonials: [
    {
      quote: "We have sourced over 40 containers with U2 over the past two years. Their pre-shipment QC photos and consistent carton labeling save our warehouse team days on every arrival.",
      author: "Maria R.",
      market: "Caribbean Retail Distributor · Partner since 2021"
    },
    {
      quote: "Being able to consolidate motion seating and dining tables out of Shenzhen with realistic per-SKU MOQs let us test four new collections without over-committing inventory.",
      author: "David K.",
      market: "Australian Homewares Importer · Partner since 2019"
    },
    {
      quote: "What sets U2 apart is working directly with U2 Living. Clear compliance paperwork, honest lead-time updates around CNY, and zero surprises at the port.",
      author: "Carlos M.",
      market: "Hospitality Procurement Group · Latin America"
    }
  ],

  faqs: [
    {
      q: "Why are product codes, dimensions, and pricing hidden on the public website?",
      a: "To protect our retail and hospitality trade partners from unauthorized design copying and public price scraping. Full SKU codes, CBM container loading data, MOQs, FOB ports, and tier pricing are strictly accessible to verified trade accounts."
    },
    {
      q: "How long does trade membership approval take?",
      a: "U2 Living reviews every application manually and typically responds within 2–3 business days. Approved accounts sign in using a secure 6-digit email verification code (OTP)."
    },
    {
      q: "Can we mix multiple collections in a single 40HQ container?",
      a: "Yes — we actively support mixed-container consolidation across collections shipping from the same loading port (e.g., Dongguan collections via FOB Shenzhen, or Haining outdoor lines via FOB Ningbo). Our trade quote builder flags port splits automatically."
    },
    {
      q: "What are your typical production lead times?",
      a: "Standard production lead times are 45–60 days from deposit and final fabric/finish confirmation, depending on collection and seasonal factory scheduling around Lunar New Year."
    }
  ]
};

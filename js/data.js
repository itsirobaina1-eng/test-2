// ===== WINNING PRODUCTS DATA =====
// Scoring methodology: TrendVelocity (25%) + MarginPotential (20%) + CompetitionGap (20%) + WowFactor (15%) + AdEfficiency (10%) + SupplierScore (10%)

const PRODUCTS = [
  {
    id: 1,
    name: "LED Galaxy Star Projector",
    category: "Home Decor / Lifestyle",
    emoji: "🌌",
    badge: "hot",
    badgeText: "HOT",
    scores: {
      trend: 94,
      margin: 82,
      competition: 78,
      wowFactor: 96,
      adEfficiency: 85,
      supplier: 88
    },
    total: 92,
    price_range: "€12 - €45",
    cost: "€3.50",
    profit: "~€26/sale",
    platforms: ["tiktok", "instagram", "amazon"],
    tags: ["Impulse Buy", "Visual Wow", "Gift Idea"],
    trend_data: [40, 55, 62, 71, 78, 85, 91, 94],
    description: "Viral on TikTok with 800M+ views. Room aesthetic trend driving massive impulse purchases.",
    lastUpdated: "2h ago",
    saturation: "Low-Medium",
    targetAudience: "18-35, Students, Home Decor Lovers"
  },
  {
    id: 2,
    name: "Posture Corrector Smart Brace",
    category: "Health & Wellness",
    emoji: "🦴",
    badge: "trending",
    badgeText: "TRENDING",
    scores: {
      trend: 88,
      margin: 90,
      competition: 65,
      wowFactor: 72,
      adEfficiency: 91,
      supplier: 85
    },
    total: 85,
    price_range: "€25 - €69",
    cost: "€7.20",
    profit: "~€35/sale",
    platforms: ["google", "amazon", "instagram"],
    tags: ["Problem Solver", "Health Trend", "WFH Market"],
    trend_data: [30, 42, 58, 65, 72, 79, 85, 88],
    description: "WFH culture driving massive demand. Google searches up 340% YoY. High repeat purchase.",
    lastUpdated: "4h ago",
    saturation: "Medium",
    targetAudience: "25-45, Remote Workers, Office Professionals"
  },
  {
    id: 3,
    name: "Portable Waterproof Speaker",
    category: "Electronics / Outdoor",
    emoji: "🔊",
    badge: "trending",
    badgeText: "TRENDING",
    scores: {
      trend: 85,
      margin: 76,
      competition: 70,
      wowFactor: 80,
      adEfficiency: 78,
      supplier: 92
    },
    total: 81,
    price_range: "€18 - €55",
    cost: "€6.00",
    profit: "~€28/sale",
    platforms: ["amazon", "tiktok", "shopify"],
    tags: ["Summer Season", "Outdoor", "Gift"],
    trend_data: [50, 58, 63, 70, 75, 79, 82, 85],
    description: "Seasonal peak approaching. Strong summer demand across EU markets. Easy ads creative.",
    lastUpdated: "1h ago",
    saturation: "Medium",
    targetAudience: "20-40, Outdoor Enthusiasts, Festival Goers"
  },
  {
    id: 4,
    name: "Electric Scalp Massager",
    category: "Beauty & Self-Care",
    emoji: "💆",
    badge: "viral",
    badgeText: "VIRAL",
    scores: {
      trend: 97,
      margin: 88,
      competition: 58,
      wowFactor: 92,
      adEfficiency: 94,
      supplier: 80
    },
    total: 89,
    price_range: "€15 - €48",
    cost: "€4.20",
    profit: "~€30/sale",
    platforms: ["tiktok", "instagram"],
    tags: ["Viral TikTok", "Self-Care", "ASMR"],
    trend_data: [20, 35, 55, 72, 85, 91, 95, 97],
    description: "Exploding on TikTok Beauty. 1.2B+ hashtag views. Zero competition window still open.",
    lastUpdated: "30min ago",
    saturation: "Low",
    targetAudience: "18-40, Beauty Enthusiasts, Stress Relief Seekers"
  },
  {
    id: 5,
    name: "Smart Fitness Resistance Bands Set",
    category: "Sports & Fitness",
    emoji: "💪",
    badge: "rising",
    badgeText: "RISING",
    scores: {
      trend: 82,
      margin: 85,
      competition: 72,
      wowFactor: 68,
      adEfficiency: 88,
      supplier: 95
    },
    total: 83,
    price_range: "€20 - €59",
    cost: "€5.50",
    profit: "~€32/sale",
    platforms: ["amazon", "instagram", "google"],
    tags: ["Home Gym", "Fitness Trend", "Bundle Potential"],
    trend_data: [55, 60, 65, 70, 75, 79, 81, 82],
    description: "Stable evergreen with spring fitness season boost. Great bundle potential (mat, tracker).",
    lastUpdated: "3h ago",
    saturation: "Medium",
    targetAudience: "25-45, Home Gym Users, Fitness Beginners"
  },
  {
    id: 6,
    name: "Aesthetic Minimalist Desk Lamp",
    category: "Home Office / Decor",
    emoji: "🪔",
    badge: "new",
    badgeText: "NEW",
    scores: {
      trend: 78,
      margin: 82,
      competition: 80,
      wowFactor: 88,
      adEfficiency: 75,
      supplier: 87
    },
    total: 81,
    price_range: "€22 - €65",
    cost: "€8.00",
    profit: "~€34/sale",
    platforms: ["instagram", "tiktok", "shopify"],
    tags: ["Desk Setup", "Aesthetic", "WFH"],
    trend_data: [30, 40, 48, 55, 62, 68, 74, 78],
    description: "Rising 'desk setup' aesthetic trend. Pinterest boards driving discovery. High AOV potential.",
    lastUpdated: "5h ago",
    saturation: "Low",
    targetAudience: "18-35, Students, Content Creators, WFH"
  }
];

// ===== AUSTRIA & ECONOMIC NEWS =====
const NEWS = {
  austria: [
    {
      id: 1,
      title: "Wien Immobilienmarkt: Preise stabilisieren sich nach Zinskorrektur - Kaufgelegenheiten entstehen",
      titleEN: "Vienna Real Estate: Prices stabilize after rate correction – buying opportunities emerge",
      source: "Der Standard",
      category: "Real Estate",
      impact: "high",
      time: "2h ago",
      emoji: "🏠",
      detail: "Vienna apartment prices dropped 8% from peak, creating entry points for investors. Areas: Favoriten, Simmering, Floridsdorf showing best value.",
      tag: "🇦🇹 Austria"
    },
    {
      id: 2,
      title: "Österreichs Startup-Ökosystem: €2.3B Risikokapital in Q1 2025 – Rekordniveau",
      titleEN: "Austria's startup ecosystem: €2.3B VC funding in Q1 2025 – record level",
      source: "Wirtschaftsblatt",
      category: "Startups",
      impact: "med",
      time: "4h ago",
      emoji: "🚀",
      detail: "FinTech, HealthTech and AI startups driving growth. Government co-investment schemes available for early-stage companies.",
      tag: "🇦🇹 Austria"
    },
    {
      id: 3,
      title: "WKÖ: E-Commerce Umsatz in Österreich steigt um 18% – Höchstwert seit 2020",
      titleEN: "WKÖ: E-commerce revenue in Austria rises 18% – highest since 2020",
      source: "WKÖ Report",
      category: "E-Commerce",
      impact: "high",
      time: "6h ago",
      emoji: "🛒",
      detail: "Austrian consumers spent €11.2B online in 2025. Cross-border EU e-commerce up 24%. Mobile commerce now 62% of transactions.",
      tag: "🇦🇹 Austria"
    },
    {
      id: 4,
      title: "Nationalbank: Inflation sinkt auf 2.8% – Erste Zinssenkung erwartet",
      titleEN: "National Bank: Inflation falls to 2.8% – first rate cut expected",
      source: "OeNB",
      category: "Monetary Policy",
      impact: "high",
      time: "8h ago",
      emoji: "📉",
      detail: "Lower rates expected to boost consumer spending and real estate demand. Mortgage applications projected to rise 25%.",
      tag: "🇦🇹 Austria"
    },
    {
      id: 5,
      title: "Linz & Graz: Günstige Gewerbeimmobilien durch Tech-Hub-Initiative der Regierung",
      titleEN: "Linz & Graz: Affordable commercial real estate via government tech hub initiative",
      source: "APA",
      category: "Real Estate",
      impact: "med",
      time: "12h ago",
      emoji: "🏢",
      detail: "Government subsidizing tech office spaces in Linz and Graz at 40% below market rate for qualifying tech companies.",
      tag: "🇦🇹 Austria"
    }
  ],
  global: [
    {
      id: 6,
      title: "ECB Cuts Rates 25bps – Eurozone Stimulus to Boost Consumer Markets",
      source: "Reuters",
      category: "Central Bank",
      impact: "high",
      time: "1h ago",
      emoji: "🏦",
      detail: "ECB surprise cut signals accommodative stance. EUR weakens vs USD. European equities rally. Consumer discretionary sector outperforms.",
      tag: "🌍 Global"
    },
    {
      id: 7,
      title: "TikTok Shop EU Launch Q2 2025: €50B GMV Opportunity for European Sellers",
      source: "TechCrunch",
      category: "E-Commerce",
      impact: "high",
      time: "3h ago",
      emoji: "📱",
      detail: "TikTok Shop launching in EU in Q2. German, French and Austrian sellers getting early access. Social commerce to disrupt traditional e-commerce.",
      tag: "🌍 Global"
    },
    {
      id: 8,
      title: "AI Productivity Tools Market Hits €180B – SMBs Driving Adoption in DACH Region",
      source: "Bloomberg",
      category: "Technology",
      impact: "med",
      time: "5h ago",
      emoji: "🤖",
      detail: "DACH SMBs spending 3x more on AI tools YoY. Austria leads in AI adoption rate among SMBs in the EU. Opportunity in AI consulting.",
      tag: "🌍 Global"
    },
    {
      id: 9,
      title: "EU Green Deal: €500B Investment in Clean Energy – Austrian Companies Positioned",
      source: "Financial Times",
      category: "Sustainability",
      impact: "med",
      time: "7h ago",
      emoji: "🌱",
      detail: "Austria's RHI Magnesita, Verbund and EVN positioned to benefit. Green bonds market expanding. ESG investing surge continues.",
      tag: "🌍 Global"
    },
    {
      id: 10,
      title: "Amazon FBA Fee Restructure: European Sellers Face 12% Cost Increase",
      source: "Marketplace Pulse",
      category: "E-Commerce",
      impact: "high",
      time: "9h ago",
      emoji: "📦",
      detail: "Amazon EU FBA fees rising from July. Sellers advised to shift to Shopify + 3PL model. Direct-to-consumer trend accelerating.",
      tag: "🌍 Global"
    }
  ]
};

// ===== ECONOMIC CALENDAR =====
const CALENDAR_EVENTS = [
  { time: "09:00", flag: "🇦🇹", name: "Austria CPI (YoY)", forecast: "2.8%", prev: "3.1%", impact: 3, currency: "EUR" },
  { time: "10:00", flag: "🇪🇺", name: "Eurozone GDP Flash", forecast: "0.3%", prev: "0.1%", impact: 3, currency: "EUR" },
  { time: "11:30", flag: "🇩🇪", name: "German ZEW Sentiment", forecast: "42.1", prev: "36.3", impact: 2, currency: "EUR" },
  { time: "14:30", flag: "🇺🇸", name: "US Retail Sales", forecast: "0.4%", prev: "-0.2%", impact: 3, currency: "USD" },
  { time: "16:00", flag: "🇪🇺", name: "ECB Minutes Release", forecast: "-", prev: "-", impact: 2, currency: "EUR" },
  { time: "19:00", flag: "🇺🇸", name: "FOMC Member Speech", forecast: "-", prev: "-", impact: 1, currency: "USD" }
];

// ===== MARKET DATA =====
const MARKET_DATA = {
  tickers: [
    { name: "ATX", price: "3,847.20", change: "+1.23%", up: true },
    { name: "DAX", price: "18,923.55", change: "+0.87%", up: true },
    { name: "EUR/USD", price: "1.0892", change: "-0.15%", up: false },
    { name: "EUR/CHF", price: "0.9641", change: "+0.08%", up: true },
    { name: "Gold", price: "€2,281", change: "+0.54%", up: true },
    { name: "BTC", price: "€61,450", change: "+2.34%", up: true },
    { name: "WTI Oil", price: "€72.30", change: "-0.92%", up: false }
  ],
  signals: [
    { type: "bull", text: "ATX breaking 3850 resistance. Next target 3920. Austrian financials leading.", time: "12min ago" },
    { type: "bull", text: "EUR/USD oversold on daily. ECB rate cut expectations shifting bullish for EU equities.", time: "28min ago" },
    { type: "neutral", text: "Vienna real estate yields at 3.2% avg – approaching pre-crisis levels. Watch for reversal.", time: "1h ago" },
    { type: "bear", text: "EU consumer confidence index dipped 0.4pts. Monitor retail sector exposure.", time: "2h ago" },
    { type: "bull", text: "Austrian tech sector outperforming EU benchmark by 4.2% MTD. Momentum building.", time: "3h ago" }
  ]
};

// ===== INVESTMENT OPPORTUNITIES =====
const INVESTMENTS = [
  {
    id: 1,
    type: "Real Estate",
    typeEmoji: "🏠",
    title: "Wiener Gemeindebau Conversion Units",
    location: "Wien, 10.-12. Bezirk",
    roi: "+6.8% p.a.",
    roiClass: "",
    description: "Renovated Gründerzeit apartments in emerging Vienna districts. Strong rental demand from students & young professionals.",
    tags: ["Rental Income", "Capital Growth", "Low Risk"],
    stats: { minInvest: "€85,000", yield: "4.8%", appreciation: "+6.8%" },
    score: 88
  },
  {
    id: 2,
    type: "Real Estate",
    typeEmoji: "🏢",
    title: "Graz Tech Hub Office Spaces",
    location: "Graz, Steiermark",
    roi: "+9.2% p.a.",
    roiClass: "high",
    description: "Government-backed tech park development. 40% subsidy available. Anchor tenants pre-signed. Construction Q3 2025.",
    tags: ["Gov. Subsidy", "Tech Sector", "Anchor Tenants"],
    stats: { minInvest: "€120,000", yield: "5.2%", appreciation: "+9.2%" },
    score: 92
  },
  {
    id: 3,
    type: "Stock / ETF",
    typeEmoji: "📈",
    title: "Austrian Clean Energy ETF Bundle",
    location: "ATX / XETRA Listed",
    roi: "+12.4% YTD",
    roiClass: "high",
    description: "Verbund AG, EVN AG bundle benefiting from EU Green Deal. Strong institutional buying. ESG mandate inflows.",
    tags: ["ESG", "Green Energy", "EU Policy Tailwind"],
    stats: { minInvest: "€5,000", yield: "2.1%", appreciation: "+12.4%" },
    score: 85
  },
  {
    id: 4,
    type: "E-Commerce / Business",
    typeEmoji: "🛒",
    title: "Austria Dropshipping Business",
    location: "Online – Austria/DACH",
    roi: "+45-200% ROI",
    roiClass: "high",
    description: "Low-competition Austrian market. German-language store targeting DACH. Lower CPMs vs DE/CH. Winning products page.",
    tags: ["High ROI", "Low Competition", "Scalable"],
    stats: { minInvest: "€500", yield: "N/A", appreciation: "45-200%" },
    score: 94
  },
  {
    id: 5,
    type: "Startup Investment",
    typeEmoji: "🚀",
    title: "Vienna AI Startup Syndicate",
    location: "Wien, Österreich",
    roi: "10-50x potential",
    roiClass: "high",
    description: "Co-invest alongside Speedinvest & AWS in pre-Series A Austrian AI startups. Avg ticket €10K. 8 portfolio companies.",
    tags: ["High Risk/High Reward", "AI Sector", "Co-investment"],
    stats: { minInvest: "€10,000", yield: "N/A", appreciation: "10-50x" },
    score: 78
  },
  {
    id: 6,
    type: "Real Estate",
    typeEmoji: "🏔️",
    title: "Salzburg Alpine Tourism Apartments",
    location: "Salzburg & Tirol",
    roi: "+7.5% p.a.",
    roiClass: "",
    description: "Short-term rental Airbnb strategy in alpine tourism regions. Year-round occupancy (ski + summer). Managed service available.",
    tags: ["Airbnb Strategy", "Tourism Demand", "Year-round"],
    stats: { minInvest: "€150,000", yield: "6.1%", appreciation: "+7.5%" },
    score: 86
  }
];

// ===== DASHBOARD SUMMARY =====
const DASHBOARD_STATS = {
  productsAnalyzed: { value: "2,847", change: "+124 today", trend: "up" },
  winningToday: { value: "47", change: "+12 vs yesterday", trend: "up" },
  avgWinScore: { value: "84.2", change: "+2.1 pts", trend: "up" },
  marketSentiment: { value: "Bullish", change: "72% positive signals", trend: "up" },
  austriaIndex: { value: "ATX +1.23%", change: "3,847 pts", trend: "up" },
  euCommerceGrowth: { value: "+18.4%", change: "YoY Austria", trend: "up" }
};

// ===== PRODUCT CRITERIA WEIGHTS =====
const SCORING_CRITERIA = [
  { name: "Trend Velocity (Social)", weight: 25, color: "#00C48C", description: "TikTok/Instagram growth rate in last 7 days" },
  { name: "Profit Margin Potential", weight: 20, color: "#3B82F6", description: "Estimated net margin after ads & COGS" },
  { name: "Competition Gap", weight: 20, color: "#8B5CF6", description: "Inverse of existing seller saturation" },
  { name: "Wow / Impulse Factor", weight: 15, color: "#FFD166", description: "Visual appeal & impulse purchase likelihood" },
  { name: "Ad Creative Efficiency", weight: 10, color: "#F4845F", description: "Estimated CPM & thumb-stop rate" },
  { name: "Supplier Reliability", weight: 10, color: "#6EE7B7", description: "AliExpress/CJ rating & shipping speed" }
];

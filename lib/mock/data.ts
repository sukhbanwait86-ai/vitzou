/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   MOCK DATA — illustrative, replace with real queries in production.
   Shaped to feel like an indie UK supplement brand at ~400 subscribers. */

export const KPIS = {
  activeSubscribers: 387,
  pausedSubscribers: 41,
  revenue30d: 24600,
  mrr: 19300,
  avgLtv: 312,
  avgSubMonths: 6.4,
  churn30dCount: 23,
  churn30dPct: 5.9,
  ordersToday: 18,
  rating: 4.8,
  reviewCount: 214,
};

export const REVENUE_SERIES = [
  { month: "Jul", revenue: 16200, subs: 281 },
  { month: "Aug", revenue: 17100, subs: 298 },
  { month: "Sep", revenue: 18800, subs: 321 },
  { month: "Oct", revenue: 21400, subs: 348 },
  { month: "Nov", revenue: 23900, subs: 372 },
  { month: "Dec", revenue: 26800, subs: 401 },
  { month: "Jan", revenue: 25200, subs: 394 },
  { month: "Feb", revenue: 24600, subs: 387 },
];

export type AttentionItem = {
  id: string;
  kind: "stock" | "churn" | "review" | "compliance" | "news" | "batch";
  title: string;
  detail: string;
  severity: "high" | "medium" | "low";
  href: string;
};

export const ATTENTION: AttentionItem[] = [
  {
    id: "a1",
    kind: "stock",
    title: "D3 + K2 Spray below reorder point",
    detail: "412 units left · projected stockout in 19 days at current velocity.",
    severity: "high",
    href: "/hq/operations/stock",
  },
  {
    id: "a2",
    kind: "churn",
    title: "3 subscribers flagged at-risk",
    detail: "Two failed payments and one 'pause' with no reorder in 38 days.",
    severity: "high",
    href: "/hq/customers/subscriptions",
  },
  {
    id: "a3",
    kind: "review",
    title: "New 2★ review on Trustpilot",
    detail: "“Pump stopped spraying halfway through the bottle.” — needs a reply.",
    severity: "medium",
    href: "/hq/marketing/reviews",
  },
  {
    id: "a4",
    kind: "compliance",
    title: "Vegan Society registration renews in 28 days",
    detail: "Renewal paperwork due before 07 Jul 2026.",
    severity: "medium",
    href: "/hq/soon",
  },
  {
    id: "a5",
    kind: "news",
    title: "Vitamin D winter-deficiency story trending",
    detail: "BBC Health ran a piece today — a timely content + email angle.",
    severity: "low",
    href: "/hq/marketing/news",
  },
];

export type Subscription = {
  id: string;
  customer: string;
  city: string;
  plan: string;
  status: "active" | "paused" | "at-risk" | "churned";
  mrr: number;
  months: number;
  nextBill: string;
};

export const SUBSCRIPTIONS: Subscription[] = [
  { id: "S-1042", customer: "Hannah Mills", city: "Manchester", plan: "D3+K2 monthly", status: "active", mrr: 54, months: 11, nextBill: "21 Feb 2026" },
  { id: "S-1043", customer: "David Reilly", city: "Bristol", plan: "Duo monthly", status: "active", mrr: 96, months: 7, nextBill: "23 Feb 2026" },
  { id: "S-1044", customer: "Priya Shah", city: "London", plan: "D3+K2 monthly", status: "active", mrr: 54, months: 14, nextBill: "19 Feb 2026" },
  { id: "S-1045", customer: "Tom Fletcher", city: "Leeds", plan: "D3+K2 monthly", status: "at-risk", mrr: 54, months: 3, nextBill: "Payment failed" },
  { id: "S-1046", customer: "Aisha Khan", city: "Birmingham", plan: "D3+K2 monthly", status: "paused", mrr: 0, months: 5, nextBill: "Paused" },
  { id: "S-1047", customer: "Callum Stewart", city: "Glasgow", plan: "Duo monthly", status: "active", mrr: 96, months: 9, nextBill: "27 Feb 2026" },
  { id: "S-1048", customer: "Sophie Turner", city: "Brighton", plan: "D3+K2 monthly", status: "at-risk", mrr: 54, months: 2, nextBill: "Payment failed" },
  { id: "S-1049", customer: "James O'Connor", city: "Edinburgh", plan: "D3+K2 monthly", status: "active", mrr: 54, months: 18, nextBill: "20 Feb 2026" },
  { id: "S-1050", customer: "Megan Lewis", city: "Cardiff", plan: "D3+K2 monthly", status: "churned", mrr: 0, months: 4, nextBill: "Cancelled" },
  { id: "S-1051", customer: "Daniel Hughes", city: "Newcastle", plan: "Duo monthly", status: "active", mrr: 96, months: 6, nextBill: "25 Feb 2026" },
];

export type Order = {
  id: string;
  customer: string;
  city: string;
  items: string;
  total: number;
  status: "Dispatched" | "Processing" | "Delivered" | "Refunded";
  date: string;
};

export const ORDERS: Order[] = [
  { id: "VTZ-8841", customer: "Hannah Mills", city: "Manchester", items: "1 × D3+K2", total: 54, status: "Dispatched", date: "08 Jun 2026" },
  { id: "VTZ-8840", customer: "Olivia Bennett", city: "London", items: "1 × Duo Pack", total: 108, status: "Processing", date: "08 Jun 2026" },
  { id: "VTZ-8839", customer: "David Reilly", city: "Bristol", items: "1 × Duo (sub)", total: 96, status: "Dispatched", date: "08 Jun 2026" },
  { id: "VTZ-8838", customer: "Priya Shah", city: "London", items: "1 × D3+K2 (sub)", total: 54, status: "Delivered", date: "07 Jun 2026" },
  { id: "VTZ-8837", customer: "Liam Walsh", city: "Leeds", items: "2 × D3+K2", total: 120, status: "Delivered", date: "07 Jun 2026" },
  { id: "VTZ-8836", customer: "Megan Lewis", city: "Cardiff", items: "1 × D3+K2", total: 60, status: "Refunded", date: "06 Jun 2026" },
];

export type StockItem = {
  sku: string;
  name: string;
  onHand: number;
  reorderPoint: number;
  velocityPerDay: number;
  runoutDays: number;
  status: "ok" | "low" | "critical";
};

export const STOCK: StockItem[] = [
  { sku: "VTZ-D3K2-30", name: "D3 + K2 Spray (30ml)", onHand: 412, reorderPoint: 500, velocityPerDay: 22, runoutDays: 19, status: "low" },
  { sku: "VTZ-D3K2-DUO", name: "Duo Pack", onHand: 168, reorderPoint: 120, velocityPerDay: 6, runoutDays: 28, status: "ok" },
  { sku: "VTZ-CAP-AMBER", name: "Spray caps (component)", onHand: 1840, reorderPoint: 800, velocityPerDay: 34, runoutDays: 54, status: "ok" },
  { sku: "VTZ-BOX-FSC", name: "Outer cartons (component)", onHand: 290, reorderPoint: 600, velocityPerDay: 28, runoutDays: 10, status: "critical" },
];

export type Batch = {
  lot: string;
  product: string;
  made: string;
  expiry: string;
  qty: number;
  coa: "Passed" | "Pending" | "Flagged";
  notes: string;
};

export const BATCHES: Batch[] = [
  { lot: "L2605-A", product: "D3 + K2 Spray", made: "12 May 2026", expiry: "May 2028", qty: 5000, coa: "Passed", notes: "Potency within spec." },
  { lot: "L2604-B", product: "D3 + K2 Spray", made: "28 Apr 2026", expiry: "Apr 2028", qty: 5000, coa: "Passed", notes: "—" },
  { lot: "L2603-C", product: "D3 + K2 Spray", made: "30 Mar 2026", expiry: "Mar 2028", qty: 4800, coa: "Flagged", notes: "Spray pump defect reported on 3 units — investigating supplier." },
];

export const PNL = {
  rows: [
    { label: "Revenue", value: 24600 },
    { label: "Cost of goods", value: -7380 },
    { label: "Fulfilment & shipping", value: -2950 },
    { label: "Payment fees", value: -740 },
    { label: "Marketing", value: -4100 },
    { label: "Overheads", value: -3200 },
  ],
  get grossProfit() {
    return 24600 - 7380;
  },
  get netProfit() {
    return this.rows.reduce((s, r) => s + r.value, 0);
  },
};

export type Review = {
  author: string;
  rating: number;
  title: string;
  body: string;
  source: "Trustpilot" | "Google";
  date: string;
  replied: boolean;
};

export const REVIEWS: Review[] = [
  { author: "Hannah M.", rating: 5, title: "Winter bloods finally moved", body: "First D3 where my levels actually came up. Easy spray, nice berry taste.", source: "Trustpilot", date: "06 Jun 2026", replied: true },
  { author: "Anon", rating: 2, title: "Pump issue", body: "Pump stopped spraying halfway through the bottle.", source: "Trustpilot", date: "08 Jun 2026", replied: false },
  { author: "David R.", rating: 5, title: "No more horse pills", body: "Two sprays with breakfast and done. Subscription is handy.", source: "Google", date: "04 Jun 2026", replied: true },
  { author: "Priya S.", rating: 4, title: "Good, slightly pricey", body: "Works well, would love a bigger bottle option.", source: "Trustpilot", date: "02 Jun 2026", replied: true },
];

export type NewsItem = {
  title: string;
  source: string;
  date: string;
  summary: string;
  angle: string;
};

export const NEWS: NewsItem[] = [
  {
    title: "Public health bodies reiterate winter vitamin D guidance",
    source: "BBC Health",
    date: "09 Jun 2026",
    summary:
      "Coverage of seasonal vitamin D shortfall in northern latitudes and the case for daily supplementation through darker months.",
    angle: "Educational post + email: 'Why your levels dip in winter' linking to /learn.",
  },
  {
    title: "Review highlights K2's role in directing calcium to bone",
    source: "Nutrition Journal (summary)",
    date: "05 Jun 2026",
    summary:
      "Narrative review restates the D3 + K2 synergy and MK-7's longer half-life versus MK-4.",
    angle: "Carousel: 'Why we pair D3 with K2' — reinforce the differentiator.",
  },
];

export type Conversation = {
  id: string;
  startedAt: string;
  topic: string;
  ref: string;
  messages: { role: "user" | "assistant"; text: string }[];
};

export const CONVERSATIONS: Conversation[] = [
  {
    id: "C-3391",
    startedAt: "08 Jun 2026 09:14",
    topic: "Pregnancy safety",
    ref: "VTZ-7K9PQR2M",
    messages: [
      { role: "user", text: "Is this safe to take while pregnant?" },
      {
        role: "assistant",
        text: "Great question. 2000 IU of vitamin D daily is within the range usually considered fine in pregnancy, but because everyone's circumstances differ, the right move is to check with your midwife or GP before starting any new supplement. Happy to explain what's in it so you can share that with them.",
      },
    ],
  },
  {
    id: "C-3390",
    startedAt: "08 Jun 2026 08:40",
    topic: "Tablets vs spray",
    ref: "VTZ-3M2KER9P",
    messages: [
      { role: "user", text: "How is this different from the D3 tablets I get from Boots?" },
      {
        role: "assistant",
        text: "Two things. First, it's liposomal — the vitamins are wrapped in tiny phospholipid bubbles that survive digestion better. Second, it's a spray into the inner cheek, so some absorbs directly there. It also pairs K2 (MK-7) with the D3, which a lot of basic tablets skip.",
      },
    ],
  },
];

export const DEMO_CUSTOMER = {
  name: "Daniel",
  email: "daniel@example.co.uk",
  city: "Newcastle",
  since: "Dec 2025",
  plan: "D3 + K2 Spray — monthly",
  price: 54,
  status: "active" as const,
  nextDelivery: "25 Jun 2026",
  nextBill: "25 Jun 2026",
  bottlesReceived: 6,
  streakMonths: 6,
  orders: [
    { id: "VTZ-8702", date: "25 May 2026", items: "1 × D3+K2 Spray", total: 54, status: "Delivered" },
    { id: "VTZ-8511", date: "25 Apr 2026", items: "1 × D3+K2 Spray", total: 54, status: "Delivered" },
    { id: "VTZ-8344", date: "25 Mar 2026", items: "1 × D3+K2 Spray", total: 54, status: "Delivered" },
  ],
};

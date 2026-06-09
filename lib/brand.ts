/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   Brand facts, reusable claims, SWOT and risk assessment. Single source so the
   marketing site, concierge and HQ strategy module all stay consistent.
   Items marked VERIFY are illustrative until confirmed with the client. */

export const BRAND = {
  legalName: "Vitzou Ltd", // VERIFY
  tradingName: "Vitzou",
  url: "https://www.vitzou.com",
  email: "hello@vitzou.com", // VERIFY
  country: "United Kingdom",
  registeredAddress: "United Kingdom", // VERIFY: full registered address
  companiesHouse: "VERIFY: company number",
  veganSocietyReg: "VERIFY: registration number",
  ratingValue: 4.8, // VERIFY: live Trustpilot value
  reviewCount: 300, // VERIFY: live count
  founded: "2023", // VERIFY
  social: {
    instagram: "https://www.instagram.com/vitzou",
    tiktok: "https://www.tiktok.com/@vitzou",
    facebook: "https://www.facebook.com/vitzou",
  },
} as const;

/** Compliance-safe claim phrases reused across surfaces. */
export const CLAIMS = {
  positioning: "Vegan liposomal vitamin D3 + K2 oral spray, made in the UK.",
  tagline: "Vitamin D3 + K2 that actually absorbs.",
  oneLiner:
    "Vitzou is a UK-based vegan supplement brand making liposomal vitamin D3 + K2 oral sprays designed for fast buccal absorption, formulated without animal-derived ingredients, fillers, or preservatives.",
  freeFrom: ["fillers", "preservatives", "alcohol", "soy", "dairy", "sugar"],
};

/* ------------------------------------------------------------------ */
/* SWOT — strategic analysis of the Vitzou brand                       */
/* ------------------------------------------------------------------ */

export type SwotItem = { title: string; detail: string };

export const SWOT: Record<
  "strengths" | "weaknesses" | "opportunities" | "threats",
  SwotItem[]
> = {
  strengths: [
    {
      title: "Differentiated delivery format",
      detail:
        "Liposomal oral spray is a genuine point of difference in a category dominated by tablets and softgels. Easy to articulate, hard to commoditise.",
    },
    {
      title: "Clean vegan formulation",
      detail:
        "Algae-derived D3 + MK-7 K2, Vegan Society registered, free from common allergens. Hits the fastest-growing demand signals in supplements.",
    },
    {
      title: "Clear D3 + K2 science story",
      detail:
        "The calcium-direction mechanism is intuitive and evidence-anchored — strong material for educational, AEO-friendly content.",
    },
    {
      title: "UK manufacturing",
      detail:
        "Domestic supply chain supports trust, faster dispatch and a 'Made in the UK' trust cue.",
    },
  ],
  weaknesses: [
    {
      title: "Single-SKU dependency",
      detail:
        "Revenue concentrated on one product line. Limited cross-sell and basket expansion without a wider range.",
    },
    {
      title: "Premium price vs tablets",
      detail:
        "£60 / bottle sits well above commodity D3. Requires the absorption story to do real conversion work at every step.",
    },
    {
      title: "WooCommerce default experience",
      detail:
        "Current storefront, checkout and subscription management are generic; subscription pausing reportedly needs support contact — friction that drives churn.",
    },
    {
      title: "Claims sensitivity",
      detail:
        "Supplement marketing is tightly regulated (ASA / GB nutrition & health claims). Every benefit statement must map to permitted claims.",
    },
  ],
  opportunities: [
    {
      title: "Education-led SEO/AEO moat",
      detail:
        "A /learn hub answering 'liposomal vitamin D', 'D3 vs K2', 'winter deficiency' captures high-intent search and AI-answer citations competitors aren't serving.",
    },
    {
      title: "Subscription LTV",
      detail:
        "Frictionless self-serve subscription (pause/skip/swap in one tap) materially lifts retention versus the current flow.",
    },
    {
      title: "Range extension",
      detail:
        "Adjacent liposomal sprays (B12, magnesium, omega-3 algal) extend the format advantage and raise average order value.",
    },
    {
      title: "Seasonal demand",
      detail:
        "UK winter vitamin-D deficiency is a predictable Q4–Q1 spike — primed for content + paid + email orchestration.",
    },
  ],
  threats: [
    {
      title: "Low barriers to entry",
      detail:
        "White-label liposomal sprays are available; a fast follower could replicate the format. Brand, content and experience must be the defensible layer.",
    },
    {
      title: "Regulatory tightening",
      detail:
        "Changes to permitted health claims or vitamin-D upper limits could force messaging or dosing changes.",
    },
    {
      title: "Marketplace & retail giants",
      detail:
        "Amazon and high-street pharmacies compete on price and convenience; head-to-head price comparison is unfavourable.",
    },
    {
      title: "Trust / review dependency",
      detail:
        "Supplement purchase is trust-led. A run of negative reviews or a delivery issue disproportionately affects conversion.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Risk assessment                                                     */
/* ------------------------------------------------------------------ */

export type RiskLevel = "Low" | "Medium" | "High";
export type Risk = {
  area: string;
  risk: string;
  likelihood: RiskLevel;
  impact: RiskLevel;
  mitigation: string;
};

export const RISKS: Risk[] = [
  {
    area: "Regulatory / compliance",
    risk: "Health or therapeutic claims that exceed GB permitted nutrition & health claims.",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Claims library mapped to permitted statements; concierge hard-blocked from medical advice; legal review before launch.",
  },
  {
    area: "Supply chain",
    risk: "Single-supplier dependency for liposomal raw material or filling.",
    likelihood: "Medium",
    impact: "High",
    mitigation:
      "Qualify a second manufacturer; hold buffer stock through winter peak; batch + COA tracking in HQ.",
  },
  {
    area: "Product quality",
    risk: "Out-of-spec batch (potency, stability, contamination).",
    likelihood: "Low",
    impact: "High",
    mitigation:
      "Per-batch certificates of analysis, retain samples, recall procedure, adverse-event log in HQ.",
  },
  {
    area: "Customer retention",
    risk: "Subscription churn from high-friction pause/cancel flow.",
    likelihood: "High",
    impact: "Medium",
    mitigation:
      "One-tap self-serve pause/skip/swap; pre-emptive at-risk detection in HQ; win-back automations.",
  },
  {
    area: "Reputation",
    risk: "Negative review cluster or unanswered complaints.",
    likelihood: "Medium",
    impact: "Medium",
    mitigation:
      "Review monitoring in HQ with response SLA; proactive post-purchase check-ins.",
  },
  {
    area: "Data / security",
    risk: "Customer PII exposure or payment data mishandling.",
    likelihood: "Low",
    impact: "High",
    mitigation:
      "PCI-compliant payment provider, least-privilege access, encrypted records, GDPR processes.",
  },
  {
    area: "Concentration",
    risk: "Revenue concentrated in a single SKU and a single season.",
    likelihood: "Medium",
    impact: "Medium",
    mitigation:
      "Range extension roadmap; year-round content; bundles and gifting to smooth seasonality.",
  },
];

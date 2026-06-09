/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   Schema.org builders for AEO / rich results. */
import { BRAND } from "./brand";
import { type Product, formatGBP } from "./products";

const SITE = "https://www.vitzou.com";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.tradingName,
    legalName: BRAND.legalName,
    url: SITE,
    logo: `${SITE}/img/logo/vitzou-logo.png`,
    sameAs: [BRAND.social.instagram, BRAND.social.tiktok, BRAND.social.facebook],
    contactPoint: {
      "@type": "ContactPoint",
      email: BRAND.email,
      contactType: "customer support",
      areaServed: "GB",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.tradingName,
    url: SITE,
  };
}

export function productSchema(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: `${SITE}${p.image}`,
    description: p.description,
    sku: p.sku,
    ...(p.gtin ? { gtin13: p.gtin } : {}),
    brand: { "@type": "Brand", name: BRAND.tradingName },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: p.rating,
      reviewCount: p.reviewCount,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "GBP",
      price: p.priceOnce.toFixed(2),
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${SITE}/product/${p.slug}`,
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.datePublished,
    dateModified: a.datePublished,
    author: { "@type": "Organization", name: a.author ?? BRAND.tradingName },
    publisher: {
      "@type": "Organization",
      name: BRAND.tradingName,
      logo: { "@type": "ImageObject", url: `${SITE}/img/logo/vitzou-logo.png` },
    },
    mainEntityOfPage: `${SITE}/learn/${a.slug}`,
  };
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  };
}

/** Helper for human-readable price ranges in copy. */
export { formatGBP };

/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./hq.module.css";

type NavItem = { label: string; href: string };
type NavGroup = { label: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  { label: "", items: [{ label: "Overview", href: "/hq" }] },
  {
    label: "Operations",
    items: [
      { label: "Stock", href: "/hq/operations/stock" },
      { label: "Orders", href: "/hq/operations/orders" },
      { label: "Batches & COAs", href: "/hq/operations/batches" },
      { label: "Returns", href: "/hq/soon" },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "P&L", href: "/hq/finance/pnl" },
      { label: "Cashflow", href: "/hq/soon" },
      { label: "VAT", href: "/hq/soon" },
      { label: "Accountant", href: "/hq/soon" },
    ],
  },
  {
    label: "Customers",
    items: [
      { label: "Subscriptions", href: "/hq/customers/subscriptions" },
      { label: "All customers", href: "/hq/soon" },
      { label: "Cohorts", href: "/hq/soon" },
      { label: "Support", href: "/hq/soon" },
    ],
  },
  {
    label: "Marketing",
    items: [
      { label: "Social planner", href: "/hq/marketing/social" },
      { label: "Health news", href: "/hq/marketing/news" },
      { label: "Reviews", href: "/hq/marketing/reviews" },
      { label: "Email", href: "/hq/soon" },
      { label: "Research", href: "/hq/soon" },
      { label: "Influencers", href: "/hq/soon" },
    ],
  },
  {
    label: "Knowledge",
    items: [
      { label: "Contraindications", href: "/hq/knowledge/contraindications" },
      { label: "Product", href: "/hq/soon" },
      { label: "Science", href: "/hq/soon" },
      { label: "Training", href: "/hq/soon" },
    ],
  },
  {
    label: "Strategy",
    items: [{ label: "SWOT & Risk", href: "/hq/strategy" }],
  },
  {
    label: "AI",
    items: [
      { label: "Concierge transcripts", href: "/hq/ai/conversations" },
      { label: "Trends", href: "/hq/soon" },
    ],
  },
  {
    label: "Settings",
    items: [{ label: "Signed NDAs", href: "/hq/settings/agreements" }],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/hq") return pathname === "/hq";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <nav className={styles.sidebar} aria-label="HQ navigation">
      <div className={styles.brand}>
        <span className={styles.brandName}>Vitzou HQ</span>
        <span className={styles.brandSub}>Staff operations</span>
      </div>

      {GROUPS.map((group, i) => (
        <div className={styles.navGroup} key={group.label || `g-${i}`}>
          {group.label ? (
            <span className={styles.navGroupLabel}>{group.label}</span>
          ) : null}
          {group.items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={`${styles.navItem} ${
                isActive(item.href) ? styles.navItemActive : ""
              }`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <span className={styles.navDot} aria-hidden />
              {item.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

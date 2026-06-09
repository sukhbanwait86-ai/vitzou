/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "@/components/portal/portal.module.css";

const NAV = [
  { href: "/my-vitzou", label: "Overview" },
  { href: "/my-vitzou/subscription", label: "Subscription" },
  { href: "/my-vitzou/orders", label: "Orders" },
  { href: "/my-vitzou/protocol", label: "Protocol" },
] as const;

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className={s.shell}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className={s.topbar}>
        <div className={s.topbarInner}>
          <div className={s.brandCluster}>
            <Link href="/" className={s.wordmark} aria-label="Vitzou home">
              Vitzou
            </Link>
            <span className={s.myLabel}>My Vitzou</span>
          </div>
          <div className={s.topbarActions}>
            <Link href="/shop" className={`${s.shopLink} link-underline`}>
              Back to shop
            </Link>
          </div>
        </div>
      </header>

      <nav className={s.navbar} aria-label="My Vitzou">
        <div className={s.navInner}>
          {NAV.map((item) => {
            const active =
              item.href === "/my-vitzou"
                ? pathname === "/my-vitzou"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${s.navLink} ${active ? s.navLinkActive : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <main id="main" className={s.main}>
        {children}
      </main>
    </div>
  );
}

/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { ReactNode } from "react";
import Sidebar from "@/components/hq/Sidebar";
import { logout } from "./actions";
import styles from "@/components/hq/hq.module.css";

export const metadata = {
  title: "Vitzou HQ — Staff operations",
  robots: { index: false, follow: false },
};

export default function HqLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.demoBanner}>
        🔧 Demo mode — all data shown is illustrative. Real production data
        integration is part of the engagement.
      </div>

      <div className={styles.layout}>
        <Sidebar />

        <div className={styles.main}>
          <header className={styles.topbar}>
            <div className={styles.topbarContext}>
              <span className={styles.topbarEyebrow}>CXLLAB LDN · Vitzou</span>
              <span className={styles.topbarTitle}>Operations backend</span>
            </div>
            <div className={styles.topbarRight}>
              <span className={styles.demoPill}>● Demo mode</span>
              <form action={logout}>
                <button type="submit" className={styles.logoutBtn}>
                  Log out
                </button>
              </form>
            </div>
          </header>

          <main className={styles.content}>{children}</main>
        </div>
      </div>
    </div>
  );
}

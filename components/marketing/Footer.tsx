/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import Link from "next/link";
import styles from "./marketing.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerBrand}>
          <p className={styles.footerLogo}>Vitzou</p>
          <p className={styles.footerTag}>
            Vegan liposomal vitamin D3 + K2. Made in the UK.
          </p>
          {/* VERIFY WITH CLIENT: Vegan Society registration number */}
          <p className={styles.footerCert}>Registered with The Vegan Society</p>
        </div>

        <nav className={styles.footerCol} aria-label="Shop">
          <p className={styles.footerHead}>Shop</p>
          <Link href="/shop">All products</Link>
          <Link href="/product/vitzou-liposomal-d3-k2">D3 + K2 Spray</Link>
          <Link href="/product/vitzou-duo-pack">Duo Pack</Link>
          <Link href="/quiz">Find your protocol</Link>
        </nav>

        <nav className={styles.footerCol} aria-label="Company">
          <p className={styles.footerHead}>Company</p>
          <Link href="/about">About</Link>
          <Link href="/why">Why Vitzou</Link>
          <Link href="/learn">Learn</Link>
          <Link href="/faq">FAQ</Link>
        </nav>

        <nav className={styles.footerCol} aria-label="Support">
          <p className={styles.footerHead}>Support</p>
          <Link href="/faq">Help &amp; FAQ</Link>
          <Link href="/my-vitzou">My account</Link>
          {/* VERIFY WITH CLIENT: contact email */}
          <a href="mailto:hello@vitzou.com">hello@vitzou.com</a>
        </nav>

        <div className={styles.footerNews}>
          <p className={styles.footerHead}>Stay in the loop</p>
          <form className={styles.newsForm} aria-label="Newsletter signup">
            <input type="email" placeholder="Email address" aria-label="Email address" />
            <button type="submit" className={styles.newsBtn} aria-label="Subscribe">
              →
            </button>
          </form>
        </div>
      </div>

      <div className={`container ${styles.footerBase}`}>
        <p>© 2026 Vitzou Ltd. Made in the UK.</p>
        {/* VERIFY WITH CLIENT: Companies House number + registered address */}
        <div className={styles.footerLinks}>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/returns">Returns</Link>
          <Link href="/about">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

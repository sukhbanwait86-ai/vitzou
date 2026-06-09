/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import Concierge from "@/components/concierge/Concierge";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
      <Concierge />
    </>
  );
}

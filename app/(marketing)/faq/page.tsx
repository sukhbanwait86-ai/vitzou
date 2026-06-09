/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/marketing/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import styles from "@/components/marketing/pages.module.css";

export const metadata: Metadata = {
  title: "FAQ — Vitzou Liposomal Vitamin D3 + K2",
  description:
    "Answers to common questions about Vitzou: the product, the science, suitability, orders and delivery, and the brand. Vegan liposomal vitamin D3 + K2 oral spray, made in the UK.",
  alternates: { canonical: "/faq" },
};

type QA = { q: string; a: string };
type Group = { title: string; items: QA[] };

const GROUPS: Group[] = [
  {
    title: "The Product",
    items: [
      {
        q: "What is Vitzou?",
        a: "Vitzou is a vegan liposomal oral spray containing vitamin D3 and K2. Two sprays a day delivers 2000 IU of vitamin D3 (cholecalciferol, algae-derived) and 75µg of vitamin K2 (MK-7), absorbed via the inner cheek and the gut.",
      },
      {
        q: "What does “liposomal” mean?",
        a: "The active vitamins are encapsulated in tiny phospholipid bubbles called liposomes. These protect the vitamins from being broken down in the digestive system and help them absorb more efficiently into the bloodstream.",
      },
      {
        q: "What does the spray taste like?",
        a: "Mild mixed berry. The flavour comes from natural fruit extracts — no added sugar, no artificial sweeteners, no alcohol.",
      },
      {
        q: "How many sprays per day?",
        a: "Two sprays daily. One 30ml bottle provides a 60-day supply at the recommended dose.",
      },
      {
        q: "When should I take it?",
        a: "In the morning with a meal containing some fat. Fat-soluble vitamins absorb better with dietary fat.",
      },
      {
        q: "Can I take more than the recommended dose?",
        a: "No — 2000 IU of D3 daily is a sensible high-end daily dose for most adults. Higher doses should only be taken under medical supervision based on a blood test.",
      },
    ],
  },
  {
    title: "The Science",
    items: [
      {
        q: "Is liposomal vitamin D3 better than tablets?",
        a: "For many people, yes. Liposomal encapsulation has been shown to increase D3 bioavailability in published research, and the spray also enables some absorption directly through the buccal membrane.",
      },
      {
        q: "Why D3 with K2?",
        a: "D3 increases calcium absorption; K2 (MK-7) activates the proteins that direct calcium into bone rather than soft tissue or arteries. They work synergistically.",
      },
      {
        q: "MK-4 vs MK-7?",
        a: "MK-7 has a much longer half-life (about 3 days vs ~1 hour for MK-4), so one daily dose keeps K2 active longer. Vitzou uses MK-7.",
      },
      {
        q: "Algae vs lanolin D3?",
        a: "Algae-derived cholecalciferol is molecularly identical to D3 from any other source — only the source organism differs. Vitzou uses algae because it's vegan.",
      },
      {
        q: "How quickly does it work?",
        a: "Buccal absorption begins within minutes, but raising your serum vitamin D level typically takes 4–8 weeks of consistent daily use.",
      },
    ],
  },
  {
    title: "Suitability",
    items: [
      {
        q: "Suitable for vegans?",
        a: "Yes. Registered with The Vegan Society. D3 is algae-derived, K2 is fermented, the MCT carrier is coconut-derived.",
      },
      { q: "Vegetarians?", a: "Yes." },
      { q: "Gluten-free?", a: "Yes." },
      {
        q: "Allergens?",
        a: "No common allergens. Free from dairy, soy, gluten, eggs, nuts and sugar.",
      },
      {
        q: "Pregnant or breastfeeding?",
        a: "Speak with your midwife or doctor before starting any new supplement during pregnancy. 2000 IU daily is within the range typically considered safe, but individual circumstances vary.",
      },
      {
        q: "Children?",
        a: "The recommended dose is for adults and children over 12. For younger children, speak with your GP.",
      },
      {
        q: "With other medications?",
        a: "Vitamin K2 can interact with blood-thinning medication (e.g. warfarin). If you're on prescription medication, check with your doctor first.",
      },
    ],
  },
  {
    title: "Orders & Delivery",
    items: [
      {
        q: "Delivery time?",
        a: "Orders before 2pm dispatch the same working day. UK delivery is 1–2 working days via tracked Royal Mail. International shipping available.",
      },
      {
        q: "Free delivery?",
        a: "Free UK delivery on orders over £30. Standard UK delivery £2.95 below that.",
      },
      {
        q: "Subscription?",
        a: "A fresh bottle every month at 10% off the one-time price, free delivery included. Pause, skip or cancel anytime from your account.",
      },
      {
        q: "Returns?",
        a: "30-day money-back guarantee. If you don't notice a difference, email us for a full refund.",
      },
      {
        q: "Where do you ship from?",
        a: "Our fulfilment centre is in the UK." /* VERIFY */,
      },
    ],
  },
  {
    title: "The Brand",
    items: [
      {
        q: "Where is Vitzou made?",
        a: "Formulated and manufactured in the UK in an ISO-certified facility.",
      },
      {
        q: "Recyclable packaging?",
        a: "Yes. Recyclable bottle, recyclable cap, FSC-certified outer card, recyclable paper label." /* VERIFY */,
      },
      {
        q: "Carbon-neutral?",
        /* VERIFY WITH CLIENT — only claim if true */
        a: "We're working to reduce our footprint across packaging and shipping.",
      },
      {
        q: "Animal testing?",
        a: "No. Vitzou is cruelty-free.",
      },
      {
        q: "Who formulates it?",
        a: "Our formulation is developed with qualified nutrition scientists." /* VERIFY — name with credentials */,
      },
      {
        q: "Reviews?",
        a: "On Trustpilot — 4.8★ from verified customers." /* VERIFY */,
      },
      {
        q: "Contact?",
        a: "Email hello@vitzou.com or use the contact form. We respond within one working day.",
      },
    ],
  },
];

const ALL_QA = GROUPS.flatMap((g) => g.items);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(ALL_QA)} />

      {/* ---------- Hero ---------- */}
      <section className={styles.pageHero}>
        <div className="container">
          <div className={styles.pageHeroInner}>
            <span className="eyebrow">Frequently asked</span>
            <h1 className={`${styles.pageH1} display-l`}>
              Everything, answered plainly.
            </h1>
            <p className={`${styles.pageLead} body-l`}>
              The product, the science, suitability, delivery and the brand — no
              vague marketing, just clear answers. For anything medical, please
              speak with your GP.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {GROUPS.map((group, gi) => (
            <Reveal key={group.title} className={styles.faqGroup} delay={gi * 60}>
              <h2 className={styles.faqGroupTitle}>{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q} className={styles.accItem}>
                  <summary>
                    {item.q}
                    <span className={styles.accMark} aria-hidden />
                  </summary>
                  <div className={styles.accAnswer}>
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </Reveal>
          ))}

          {/* ---------- Still have questions ---------- */}
          <Reveal className={styles.helpBlock}>
            <div>
              <h2 className="display-m">Still have questions?</h2>
              <p>
                Our team responds within one working day. Or ask the Vitzou
                concierge to walk you through dosing, suitability and the science.
              </p>
            </div>
            <div className={styles.helpActions}>
              <Link href="/contact" className="btn btn--primary">
                Contact us
              </Link>
              <Link href="/quiz" className="btn btn--secondary">
                Ask the concierge
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import SocialPlanner from "@/components/hq/SocialPlanner";
import styles from "@/components/hq/hq.module.css";

export default function SocialPlannerPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Social planner</h1>
        <p className={styles.pageLede}>
          Describe a theme and the assistant drafts on-brand caption variations
          with hashtags and a suggested posting slot. Drafts only — nothing posts
          without staff sign-off.
        </p>
      </div>

      <SocialPlanner />
    </>
  );
}

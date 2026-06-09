/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import styles from "@/components/hq/hq.module.css";

type SignedAgreement = {
  name: string;
  email: string;
  company: string;
  reference: string;
  signedAt: string;
  ip: string;
};

/** Illustrative rows — live signings are Supabase-backed (see note below). */
const AGREEMENTS: SignedAgreement[] = [
  {
    name: "Eleanor Voss",
    email: "eleanor@vitzou.com",
    company: "Vitzou Ltd",
    reference: "VTZ-7K9PQR2M",
    signedAt: "06 Jun 2026 14:22",
    ip: "82.14.xx.xx",
  },
  {
    name: "Marcus Devlin",
    email: "marcus@northstar-vc.com",
    company: "Northstar Ventures",
    reference: "VTZ-3M2KER9P",
    signedAt: "05 Jun 2026 09:41",
    ip: "159.92.xx.xx",
  },
  {
    name: "Priya Anand",
    email: "p.anand@meridianlegal.co.uk",
    company: "Meridian Legal",
    reference: "VTZ-X8QW4N1T",
    signedAt: "03 Jun 2026 17:08",
    ip: "31.51.xx.xx",
  },
];

export default function AgreementsPage() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Signed NDAs</h1>
        <p className={styles.pageLede}>
          Everyone who has signed the confidentiality agreement at the access gate,
          with their reference and signing metadata for an audit trail.
        </p>
      </div>

      <p className={styles.disclaimer}>
        Live signings from the access gate appear here (Supabase-backed). The rows
        below are illustrative for the demo; in production this reads the
        <code> pitch_agreements </code> table directly.
      </p>

      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Reference</th>
                <th>Signed at</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {AGREEMENTS.map((a) => (
                <tr key={a.reference}>
                  <td style={{ fontWeight: 500 }}>{a.name}</td>
                  <td className={styles.numMuted}>{a.email}</td>
                  <td>{a.company}</td>
                  <td className={styles.num}>{a.reference}</td>
                  <td className={`${styles.num} ${styles.numMuted}`}>{a.signedAt}</td>
                  <td className={`${styles.num} ${styles.numMuted}`}>{a.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className={styles.metaNote}>
        Each signed agreement is also emailed to the signer and the CXLLAB witness,
        and retained with signature, IP and user-agent for evidential purposes.
      </p>
    </>
  );
}

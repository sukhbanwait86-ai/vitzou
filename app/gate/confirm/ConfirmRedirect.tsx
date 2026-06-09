/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ConfirmRedirect() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => {
      router.push("/");
      router.refresh();
    }, 2200);
    return () => clearTimeout(t);
  }, [router]);
  return null;
}

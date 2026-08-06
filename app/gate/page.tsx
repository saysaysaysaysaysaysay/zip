import { Suspense } from "react";

import { SiteGateDialog } from "@/features/site-gate";

import styles from "./page.module.scss";

export default function SiteGatePage() {
  return (
    <main className={styles.page}>
      <Suspense fallback={null}>
        <SiteGateDialog />
      </Suspense>
    </main>
  );
}

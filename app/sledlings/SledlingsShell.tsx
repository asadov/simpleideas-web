import type { ReactNode } from "react";
import { DocumentLang } from "@/components/DocumentLang";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioNav } from "@/components/StudioNav";
import type { LegalLang } from "@/lib/legal";
import styles from "./sledlings.module.css";

/** The studio frame and navigation shared by all Sledlings pages. */
export function SledlingsShell({ children, hero, lang = "en" }: {
  children?: ReactNode;
  hero?: ReactNode;
  lang?: LegalLang;
}) {
  return (
    <div className={styles.page} lang={lang}>
      <DocumentLang lang={lang} />
      <StudioNav variant="themed" current="/sledlings" />

      <main className={`${styles.wrap} ${styles.main} spine-heads${hero ? ` ${styles.landing}` : ""}`}>
        <div className="spine" aria-hidden="true" />
        {hero && <div className={styles.landingHero}>{hero}</div>}
        {children}
      </main>

      <SiteFooter
        variant="themed"
        privacyHref="/sledlings/privacy"
        termsHref="/sledlings/terms"
        lang={lang}
      />
    </div>
  );
}

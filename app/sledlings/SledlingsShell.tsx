import type { ReactNode } from "react";
import { DocumentLang } from "@/components/DocumentLang";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioNav } from "@/components/StudioNav";
import { LANGUAGES, type PolicyLang } from "@/lib/sledlings-languages";
import styles from "./sledlings.module.css";

/** The studio frame and navigation shared by all Sledlings pages. */
export function SledlingsShell({ children, hero, lang = "en" }: {
  children?: ReactNode;
  hero?: ReactNode;
  lang?: PolicyLang;
}) {
  const locale = LANGUAGES[lang][1];
  return (
    <div className={styles.page} lang={locale}>
      <DocumentLang lang={locale} />
      <StudioNav variant="themed" current="/sledlings" lang={lang} />

      <main className={`${styles.wrap} ${styles.main} spine-heads${hero ? ` ${styles.landing}` : ""}`}>
        <div className="spine" aria-hidden="true" />
        {hero && <div className={styles.landingHero}>{hero}</div>}
        {children}
      </main>

      <SiteFooter
        variant="themed"
        privacyHref="/sledlings/privacy"
        termsHref="/sledlings/terms"
        lang={lang} sledlings
      />
    </div>
  );
}

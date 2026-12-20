import type { ReactNode } from "react";
import { DocumentLang } from "@/components/DocumentLang";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioNav } from "@/components/StudioNav";
import type { PolicyLang } from "./LegalDoc";
import styles from "./sledlings.module.css";

/** The studio frame and navigation shared by all Sledlings pages. */
export function SledlingsShell({ children, hero, lang = "en" }: {
  children?: ReactNode;
  hero?: ReactNode;
  lang?: PolicyLang;
}) {
  const locale = lang === "pt" ? "pt-BR" : lang === "es" ? "es-MX" : lang === "de" ? "de-DE" : lang;
  return (
    <div className={styles.page} lang={locale}>
      <DocumentLang lang={locale} />
      <StudioNav variant="themed" current="/sledlings" />

      <main className={`${styles.wrap} ${styles.main} spine-heads${hero ? ` ${styles.landing}` : ""}`}>
        <div className="spine" aria-hidden="true" />
        {hero && <div className={styles.landingHero}>{hero}</div>}
        {children}
      </main>

      <SiteFooter
        variant="themed"
        privacyHref={lang === "tr" || lang === "en" ? "/sledlings/privacy" : `/sledlings/privacy?lang=${lang}`}
        termsHref="/sledlings/terms"
        lang={lang === "tr" ? "tr" : "en"}
      />
    </div>
  );
}

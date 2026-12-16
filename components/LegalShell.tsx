import type { ReactNode } from "react";
import { DocumentLang } from "./DocumentLang";
import { SiteFooter } from "./SiteFooter";
import { StudioNav } from "./StudioNav";
import { KVKK_UPDATED, LEGAL_UPDATED, type LegalLang } from "@/lib/legal";
import styles from "./LegalShell.module.css";

/* Each notice shows its own date: change the ISO value in lib/legal.ts and the shown dates together. */
const UPDATED = {
  "/kvkk": { dateTime: KVKK_UPDATED, tr: "17 Aralık 2026", en: "17 December 2026" },
  "/cookies": { dateTime: LEGAL_UPDATED, tr: "3 Aralık 2026", en: "3 December 2026" },
} as const;

export function LegalShell({ children, lang, path, title, intro }: {
  children: ReactNode;
  lang: LegalLang;
  path: "/kvkk" | "/cookies";
  title: string;
  intro: string;
}) {
  return (
    <div className={styles.page} lang={lang}>
      <DocumentLang lang={lang} />
      <StudioNav variant="themed" current={path} />
      <header className={styles.bar}>
        <nav className={styles.languages} aria-label="Dil / Language">
          <a href={`${path}?lang=tr`} lang="tr" hrefLang="tr" aria-current={lang === "tr" ? "page" : undefined}>TR</a>
          <a href={`${path}?lang=en`} lang="en" hrefLang="en" aria-current={lang === "en" ? "page" : undefined}>EN</a>
        </nav>
      </header>
      <main className={`${styles.main} spine-heads`}>
        <div className="spine" aria-hidden="true" />
        <header className={styles.heading}>
          <p className={styles.eyebrow}>{lang === "tr" ? "Gizlilik ve verileriniz" : "Privacy and your data"}</p>
          <h1>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <p className={styles.date}>
            {lang === "tr" ? "Son güncelleme: " : "Last updated: "}
            <time dateTime={UPDATED[path].dateTime}>{UPDATED[path][lang]}</time>
          </p>
        </header>
        <article className={styles.article}>{children}</article>
      </main>
      <SiteFooter variant="themed" lang={lang} />
    </div>
  );
}

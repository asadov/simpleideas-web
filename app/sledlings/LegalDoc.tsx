import type { Metadata } from "next";
import type { ReactNode } from "react";
import { shareMetadata } from "@/lib/share";
import { LANGUAGES, codes, address, language, type PolicyLang } from "@/lib/sledlings-languages";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

export type { PolicyLang } from "@/lib/sledlings-languages";

/*
 * The layout of the Sledlings legal pages (privacy policy, terms of service, account deletion): title, language
 * switch, effective date, a short summary, the list of sections and the sections themselves. English is the default on legal pages.
 */

export async function readPolicyLang(searchParams: SearchParams): Promise<PolicyLang> {
  return language((await searchParams).lang);
}

export type LegalSection = { id: string; title: string; body: ReactNode };

export type LegalCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** "Sledlings: Kart Rush · Effective date: …" */
  meta: ReactNode;
  intro: ReactNode;
  summaryLabel: string;
  summary: ReactNode[];
  contentsLabel: string;
  sections: LegalSection[];
};

export type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export function legalDocMetadata(path: string, copy: Pick<LegalCopy, "metaTitle" | "metaDescription">, lang: PolicyLang): Metadata {
  const url = `https://www.simpleideas.net${path}`;
  const languages = Object.fromEntries(codes.map((key) => [LANGUAGES[key][1], address(url, key)]));
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: address(url, lang),
      languages: { ...languages, "x-default": url },
    },
    ...shareMetadata({
      card: "sledlings",
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: address(url, lang),
      lang,
    }),
  };
}

export function LanguageMenu({ path, lang, defaultLang = "en" }: { path: string; lang: PolicyLang; defaultLang?: PolicyLang }) {
  return (
    <nav className={styles.languages} aria-label={LANGUAGES[lang][2]}>
      {codes.map((key) => {
        const [label, locale] = LANGUAGES[key];
        return (
          <a key={key} href={key === defaultLang ? path : path + "?lang=" + key} hrefLang={locale} lang={locale}
            aria-current={lang === key ? "page" : undefined}>
            {label}
          </a>
        );
      })}
    </nav>
  );
}

export function LegalDoc({ path, copy, lang }: { path: string; copy: LegalCopy; lang: PolicyLang }) {
  return (
    <SledlingsShell lang={lang}>
      <article>
        <h1>{copy.title}</h1>
        <LanguageMenu path={path} lang={lang} />
        <p className={styles.meta}>{copy.meta}</p>

        <p>{copy.intro}</p>

        <div className={styles.box}>
          <p>
            <strong>{copy.summaryLabel}</strong>
          </p>
          <ul>
            {copy.summary.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <nav className={styles.contents} aria-labelledby="contents-title">
          <h2 id="contents-title">{copy.contentsLabel}</h2>
          <ol>
            {copy.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {copy.sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            {section.body}
          </section>
        ))}
      </article>
    </SledlingsShell>
  );
}

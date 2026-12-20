import type { Metadata } from "next";
import type { ReactNode } from "react";
import { shareMetadata } from "@/lib/share";
import type { LegalLang } from "@/lib/legal";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

/*
 * The layout of the Sledlings legal pages (privacy policy, terms of service, account deletion): title, language
 * switch, effective date, a short summary, the list of sections and the sections themselves. English is the
 * default and `?lang=tr` serves Turkish, with extra locales on the privacy page only.
 */

const LANGUAGES = {
  en: ["English", "en", "Language"],
  tr: ["Türkçe", "tr", "Dil"],
  de: ["Deutsch", "de-DE", "Sprache"],
  es: ["Español", "es-MX", "Idioma"],
  pt: ["Português", "pt-BR", "Idioma"],
} as const;

export type PolicyLang = keyof typeof LANGUAGES;
function supported(path: string): PolicyLang[] {
  return path === "/sledlings/privacy" ? ["en", "tr", "de", "es", "pt"] : ["en", "tr"];
}
function address(path: string, lang: PolicyLang) {
  return lang === "en" ? path : `${path}?lang=${lang}`;
}

export async function readPolicyLang(searchParams: SearchParams): Promise<PolicyLang> {
  const value = (await searchParams).lang;
  const code = (Array.isArray(value) ? value[0] : value)?.toLowerCase().split("-")[0];
  return supported("/sledlings/privacy").find((key) => key === code) ?? "en";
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

export async function readLang(searchParams: SearchParams): Promise<LegalLang> {
  const value = (await searchParams).lang;
  return (Array.isArray(value) ? value[0] : value) === "tr" ? "tr" : "en";
}

export function legalDocMetadata(path: string, copy: LegalCopy, lang: PolicyLang): Metadata {
  const url = `https://www.simpleideas.net${path}`;
  const languages = Object.fromEntries(supported(path).map((key) => [LANGUAGES[key][1], address(url, key)]));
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

export function LegalDoc({ path, copy, lang }: { path: string; copy: LegalCopy; lang: PolicyLang }) {
  return (
    <SledlingsShell lang={lang}>
      <article>
        <h1>{copy.title}</h1>
        <nav className={styles.languages} aria-label={LANGUAGES[lang][2]}>
          {supported(path).map((key) => {
            const [label, locale] = LANGUAGES[key];
            return (
              <a key={key} href={address(path, key)} hrefLang={locale} lang={locale}
                aria-current={lang === key ? "page" : undefined}>
                {label}
              </a>
            );
          })}
        </nav>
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

import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { address, navigation, studioLanguage, type PolicyLang } from "@/lib/sledlings-languages";
import { StoreBadges } from "./StoreBadges";
import { CookieSettingsButton } from "./CookieNotice";
import styles from "./SiteFooter.module.css";

const LINKS = [
  { href: "/", name: "Almost in Orbit" },
  { href: "/collect-pixel-art", name: "Pixel Art Collect" },
  { href: "/sledlings", name: "Sledlings" },
  { href: "/tempo", name: "Tempo" },
  { href: "/tuner", name: "Tuner Pro Studio" },
  { href: "/press", key: "press" },
  { href: "/privacy", key: "privacy" },
  { href: "/terms", key: "terms" },
  { href: "/support", key: "support" },
  { href: "/kvkk", key: "notice" },
  { href: "/cookies", key: "cookies" },
] as const;

const FINE: Record<PolicyLang, string> = {
  de: "© 2026 Simple Ideas. Apple und App Store sind Marken von Apple Inc. Google Play ist eine Marke von Google LLC.",
  es: "© 2026 Simple Ideas. Apple y App Store son marcas comerciales de Apple Inc. Google Play es una marca comercial de Google LLC.",
  pt: "© 2026 Simple Ideas. Apple e App Store são marcas comerciais da Apple Inc. Google Play é uma marca comercial da Google LLC.",
  en: "© 2026 Simple Ideas. Apple and the App Store are trademarks of Apple Inc. Google Play is a trademark of Google LLC.",
  tr: "© 2026 Simple Ideas. Apple ve App Store, Apple Inc.’in ticari markalarıdır. Google Play, Google LLC’nin ticari markasıdır.",
};

/**
 * The studio footer, on every page.
 * `variant`: space (Almost in Orbit and studio pages, with the store badges), museum (Pixel Art Collect),
 * themed (pages with their own palette: Tempo, Tuner Pro Studio, the policies; coloured from the host page's
 * --line / --text / --muted / --accent or --link, like the nav's themed variant).
 * `privacyHref`: each game has its own policy, so the "Privacy" link follows the page's game.
 * `showTerms` / `termsHref`: games with terms of their own point the "Terms" link at them (Almost in Orbit at /terms,
 * Sledlings at /sledlings/terms); pages of products without terms hide the link.
 * `lang`: Turkish pages get Turkish labels, and links to pages with a Turkish version open that version.
 */
export function SiteFooter({
  variant = "space",
  privacyHref = "/privacy",
  termsHref = "/terms",
  showTerms = true,
  lang = "en",
  sledlings = false,
}: {
  variant?: "space" | "museum" | "themed";
  privacyHref?: string;
  termsHref?: string;
  showTerms?: boolean;
  lang?: PolicyLang;
  sledlings?: boolean;
}) {
  const hrefFor = (link: (typeof LINKS)[number]) => {
    if (link.href === "/privacy") return address(privacyHref, lang);
    if (link.href === "/terms") return address(termsHref, lang);
    if (sledlings && link.href === "/support") return address("/sledlings#support", lang);
    if (sledlings && link.href === "/sledlings") return address(link.href, lang);
    if (link.href === "/kvkk" || link.href === "/cookies") return link.href + "?lang=" + studioLanguage(lang);
    return link.href;
  };

  return (
    <footer className={`${styles.footer} ${styles[variant]}`} lang={lang}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <p className={styles.brand} lang="en">
            Simple Ideas
          </p>
          {variant === "space" ? (
            <div className={styles.badges}>
              <StoreBadges size="small" />
            </div>
          ) : null}
          <p className={styles.fine}>{FINE[lang]}</p>
        </div>
        <ul className={styles.links}>
          {LINKS.filter((link) => showTerms || link.href !== "/terms").map((link) => {
            const name = "name" in link;
            const label = "name" in link ? link.name : navigation[lang][link.key];
            return (
              <li key={link.href}>
                {link.href === "/kvkk" || link.href === "/cookies" ? (
                  <a href={hrefFor(link)} className={styles.link}>
                    {label}
                  </a>
                ) : (
                  <Link href={hrefFor(link)} className={styles.link} lang={name ? "en" : undefined}>
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            {/* English pages leave the dialog to the browser's language, as before */}
            <CookieSettingsButton className={styles.link} lang={sledlings || lang === "tr" ? lang : undefined} />
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${styles.link} ${styles.mail}`}>
              {CONTACT_EMAIL}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

import { address, navigation, type PolicyLang } from "@/lib/sledlings-languages";
import Link from "next/link";
import { NavScroll } from "./NavScroll";
import styles from "./StudioNav.module.css";

const LINKS = [
  { href: "/", label: "Almost in Orbit" },
  { href: "/collect-pixel-art", label: "Pixel Art Collect" },
  { href: "/sledlings", label: "Sledlings" },
  { href: "/tempo", label: "Tempo" },
  { href: "/tuner", label: "Tuner Pro Studio" },
  { href: "/press", label: "Press kit" },
  { href: "/support", label: "Support" },
] as const;

/** The studio's square-pixel mark: three filled squares and one still to collect. */
export function PixelMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" fill="none">
      <rect x="0.75" y="0.75" width="7" height="7" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
      <rect x="10.25" y="0.75" width="7" height="7" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
      <rect x="0.75" y="10.25" width="7" height="7" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
      <rect x="10.25" y="10.25" width="7" height="7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function StudioNav({
  variant = "space",
  current,
  lang = "en",
}: {
  /** space: Almost in Orbit and studio pages; museum: Pixel Art Collect; themed: follows the host page's palette. */
  variant?: "space" | "museum" | "themed";
  /** Pathname of the current page, used for aria-current. */
  current: string;
  lang?: PolicyLang;
}) {
  const labels = navigation[lang];
  const game = current === "/sledlings";
  return (
    <header className={`${styles.header} ${styles[variant]}`} lang={lang}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} lang="en" aria-label={`Simple Ideas — ${labels.home}`}>
          <span className={styles.mark}>
            <PixelMark />
          </span>
          <span>Simple Ideas</span>
        </Link>
        <NavScroll label={labels.studio} className={styles.nav}>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={game && link.href === "/support" ? address("/sledlings#support", lang)
                : link.href === "/sledlings" ? address(link.href, lang) : link.href}
              lang={link.href === "/press" || link.href === "/support" ? lang : "en"}
              className={styles.link}
              aria-current={link.href === current ? "page" : undefined}
            >
              {link.href === "/press" ? labels.press : link.href === "/support" ? labels.support : link.label}
            </Link>
          ))}
        </NavScroll>
      </div>
    </header>
  );
}

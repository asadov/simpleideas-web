import type { ReactNode } from "react";
import Image from "next/image";
import { DocumentLang } from "@/components/DocumentLang";
import { landingCopy } from "./landing-copy";
import { landingPlatform, PLAY_TEST_URL, type LandingLanguage } from "./landing";
import { LandingActions } from "./LandingActions";
import styles from "./landing.module.css";

export async function SledlingsLanding({ title, appStore, code, lang, children }: {
  title?: string;
  appStore: string;
  code?: string | null;
  lang: LandingLanguage;
  children?: ReactNode;
}) {
  const copy = landingCopy[lang];
  const platform = await landingPlatform();

  return (
    <section className={styles.hero} lang={lang} aria-label={title ? undefined : "Sledlings: Kart Rush"}>
      <DocumentLang lang={lang} />
      <div className={styles.content}>
        {title ? (
          <Image className={styles.wordmark} src="/sledlings/wordmark.webp" width={960} height={281}
            sizes="170px" alt="Sledlings: Kart Rush" preload />
        ) : (
          <h1>
            <Image className={`${styles.wordmark} ${styles.gameWordmark}`} src="/sledlings/wordmark.webp" width={960} height={281}
              sizes="(max-width: 720px) 225px, 270px" alt="Sledlings: Kart Rush" preload />
          </h1>
        )}
        {title && <h1>{title}</h1>}
        <p className={styles.description}>{copy.description}</p>
        <LandingActions {...{ appStore, playTest: PLAY_TEST_URL, code, lang, platform }} />
        {children}
      </div>
      <video
        className={styles.video}
        src="/sledlings/invite-race.mp4"
        poster="/sledlings/invite-race.jpg"
        width={448}
        height={300}
        controls
        playsInline
        preload="none"
        aria-label={copy.video}
      />
    </section>
  );
}

"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { landingCopy } from "./landing-copy";
import type { LandingLanguage, LandingSurface, Platform } from "./landing";
import styles from "./landing.module.css";

const subscribe = () => () => {};

function GooglePlaySoon({ lang }: { lang: LandingLanguage }) {
  return (
    <span className={styles.comingSoon} lang={lang}>
      <span className={styles.playMark}>
        {/* eslint-disable-next-line @next/next/no-img-element -- existing brand artwork */}
        <img src="/badges/google-play-mark.svg" width={118} height={26} alt="Google Play" />
      </span>
      <span className={styles.ribbon}>{landingCopy[lang].soon}</span>
    </span>
  );
}

export function LandingActions({ lang, platform, surface }: {
  lang: LandingLanguage;
  platform: Platform;
  surface: LandingSurface;
}) {
  const copy = landingCopy[lang];
  const device = useSyncExternalStore(subscribe, () => {
    // iPadOS Safari can request the desktop site with a Mac user agent.
    return platform === "desktop" && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1
      ? "ios"
      : platform;
  }, () => platform);
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void fetch("/sledlings/engagement", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: `${surface}/${device}/view`,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }, [surface, device]);

  const action = device === "android" ? "play_test" : "app_store";
  const storeLink = `/sledlings/engagement?${new URLSearchParams({ surface, device, action })}`;

  return (
    <div className={styles.actions}>
      {device !== "android" ? (
        <div className={styles.stores}>
          <a className={styles.badge} href={storeLink}>
            {/* eslint-disable-next-line @next/next/no-img-element -- official artwork, served as-is */}
            <img src="/badges/app-store.svg" width={180} height={60} alt={copy.download} />
          </a>
          <GooglePlaySoon lang={lang} />
        </div>
      ) : (
        <div className={styles.android}>
          <GooglePlaySoon lang={lang} />
          <a className={styles.testLink} href={storeLink}>
            {copy.test}
          </a>
          <p>{copy.testNote}</p>
        </div>
      )}
    </div>
  );
}

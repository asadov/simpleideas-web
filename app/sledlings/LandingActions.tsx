"use client";

import type { MouseEvent } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { landingCopy } from "./landing-copy";
import type { LandingLanguage, Platform } from "./landing";
import styles from "./landing.module.css";

const subscribe = () => () => {};

type Action = "view" | "app_store" | "play_test" | "copy_code";
type Surface = "friend" | "game";

function record(surface: Surface, platform: Platform, action: Action) {
  void fetch("/sledlings/engagement", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: `${surface}/${platform}/${action}`,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

export function LandingActions({ appStore, playTest, code, lang, platform }: {
  appStore: string;
  playTest: string;
  code?: string | null;
  lang: LandingLanguage;
  platform: Platform;
}) {
  const copy = landingCopy[lang];
  const surface = code === undefined ? "game" : "friend";
  const device = useSyncExternalStore(subscribe, () => {
    // iPadOS Safari can request the desktop site with a Mac user agent.
    return platform === "desktop" && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1
      ? "ios"
      : platform;
  }, () => platform);
  const sent = useRef(false);
  const codeValue = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);
  const [continueToStore, setContinueToStore] = useState(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    record(surface, device, "view");
  }, [surface, device]);

  async function copyCode() {
    if (!code) return false;
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      return true;
    } catch {
      codeValue.current?.focus();
      codeValue.current?.select();
      setStatus("manual");
      return false;
    }
  }

  async function openStore(event: MouseEvent<HTMLAnchorElement>, action: "app_store" | "play_test") {
    if (!code || continueToStore || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      record(surface, device, action);
      return;
    }

    event.preventDefault();
    const href = event.currentTarget.href;
    if (await copyCode()) {
      record(surface, device, action);
      window.location.assign(href);
    } else {
      setContinueToStore(true);
    }
  }

  return (
    <div className={styles.actions}>
      {(device === "ios" || (device === "desktop" && !code)) && (
        <a className={styles.badge} href={appStore} onClick={(event) => void openStore(event, "app_store")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- official artwork, served as-is */}
          <img src="/badges/app-store.svg" width={180} height={60} alt="Download on the App Store" />
        </a>
      )}
      {device === "android" && (
        <div className={styles.android}>
          <strong>{copy.soon}</strong>
          <a className={styles.testLink} href={playTest} onClick={(event) => void openStore(event, "play_test")}>
            {copy.test}
          </a>
          <p>{copy.testNote}</p>
        </div>
      )}
      {code && (
        <div className={device === "desktop" ? styles.desktopCode : styles.codeBlock}>
          <label htmlFor="friend-code">{copy.code}</label>
          <div className={styles.codeBox}>
            <input id="friend-code" ref={codeValue} value={code} readOnly
              onFocus={(event) => event.currentTarget.select()} className={code.length > 23 ? styles.longCode : undefined} />
            <button type="button" onClick={() => {
              record(surface, device, "copy_code");
              void copyCode();
            }}>{copy.copy}</button>
          </div>
          <p className={styles.steps} aria-live="polite">
            {status === "copied" && <strong>{copy.copied} </strong>}
            {status === "manual" && <strong>{copy.manual} {continueToStore && copy.continue} </strong>}
            {copy.steps}
          </p>
        </div>
      )}
    </div>
  );
}

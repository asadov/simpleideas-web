"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./landing.module.css";

const subscribe = () => () => {};

export function LandingVideo({ label, playLabel }: { label: string; playLabel: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const enhanced = useSyncExternalStore(subscribe, () => true, () => false);
  const showPlay = enhanced && !started;

  function play() {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.focus({ preventScroll: true });
    void video.play().catch(() => {});
  }

  return (
    <div className={styles.video}>
      <video
        ref={videoRef}
        className={styles.player}
        src="/sledlings/invite-race.mp4"
        poster="/sledlings/invite-race.jpg"
        width={440}
        height={320}
        controls={!showPlay}
        playsInline
        preload="none"
        tabIndex={showPlay ? -1 : 0}
        aria-label={label}
      />
      {showPlay && <button className={styles.play} type="button" aria-label={playLabel} onClick={play} />}
    </div>
  );
}

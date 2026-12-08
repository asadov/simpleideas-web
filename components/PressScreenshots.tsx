import Image from "next/image";
import type { Screenshot } from "@/lib/screenshots";
import styles from "./PressScreenshots.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export function PressScreenshots({
  items,
  width = 720,
  height = 1560,
}: {
  items: Screenshot[];
  width?: number;
  height?: number;
}) {
  return (
    <ul className={styles.grid} aria-label="Screenshots">
      {items.map((item, i) => (
        <li key={item.src}>
          <figure className={styles.fig}>
            <a className={styles.shot} href={item.src} target="_blank" rel="noopener" style={{ aspectRatio: width / height }}>
              <Image
                className={styles.img}
                src={item.src}
                alt={item.alt}
                width={width}
                height={height}
                sizes="(max-width: 720px) 45vw, 176px"
                loading="lazy"
              />
            </a>
            <figcaption className={styles.cap}>
              <span className={styles.num}>{pad(i + 1)}</span> {item.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

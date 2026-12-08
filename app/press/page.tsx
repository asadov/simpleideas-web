import type { Metadata } from "next";
import Link from "next/link";
import { shareMetadata } from "@/lib/share";
import { Starfield } from "@/components/Starfield";
import { StudioNav } from "@/components/StudioNav";
import { SiteFooter } from "@/components/SiteFooter";
import { PressScreenshots } from "@/components/PressScreenshots";
import { screenshots } from "@/lib/screenshots";
import { CONTACT_EMAIL, SLEDLINGS_STORE, TRAILER } from "@/lib/site";
import { MENU_SCREENS, RACE_SCREENS, SLEDLINGS_GAMEPLAY } from "../sledlings/media";
import subStyles from "../subpages.module.css";
import styles from "./press.module.css";

const TITLE = "Press kit — Simple Ideas";
const DESCRIPTION =
  "Facts, gameplay videos, screenshots and media contact for Sledlings: Kart Rush and Almost in Orbit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/press" },
  ...shareMetadata({ card: "aio", title: TITLE, description: DESCRIPTION, url: "https://www.simpleideas.net/press" }),
};

export default function PressPage() {
  return (
    <>
      <Starfield variant="sub" />
      <div className={subStyles.nebula} aria-hidden="true" />
      <StudioNav current="/press" />
      <main className={subStyles.frame}>
        <div className="spine" aria-hidden="true" />
        <header className={styles.pageHead}>
          <span className="node" aria-hidden="true" />
          <span className={subStyles.eyebrow}>Press kit</span>
          <h1 className={subStyles.h1}>Simple Ideas press kit</h1>
          <p className={subStyles.lede}>
            <Link href="#sledlings">Sledlings: Kart Rush</Link> · <Link href="#almost-in-orbit">Almost in Orbit</Link>
          </p>
        </header>

        <section className={styles.section} id="sledlings">
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Sledlings: Kart Rush</h2>
          <p>
            Open a room, share a code and race friends in a free kart and sled racer for iPhone and iPad.
          </p>
          <p>
            Pick one of seven animal riders, race across snow, city streets, dunes, candy and volcano courses, and use
            snowballs, ice slicks and hot cocoa to get ahead. Play the 34-stop Adventure road solo or race together in
            a room for up to six players. Online play requires no sign-up.
          </p>
          <dl className={`${styles.facts} ${styles.sledlingsFacts}`}>
            <div><dt className={styles.dt}>Developer</dt><dd className={styles.dd}>Simple Ideas</dd></div>
            <div><dt className={styles.dt}>Platform</dt><dd className={styles.dd}>iPhone and iPad</dd></div>
            <div><dt className={styles.dt}>Price</dt><dd className={styles.dd}>Free to play with optional purchases</dd></div>
            <div><dt className={styles.dt}>Courses</dt><dd className={styles.dd}>Eleven courses across five worlds</dd></div>
          </dl>
          <p><Link href="/sledlings">Game page</Link> · <a href={SLEDLINGS_STORE.appStore}>App Store</a></p>
          <h3>Cactus Canyon gameplay</h3>
          <div className={styles.panel}>
            <video
              className={styles.trailer}
              src={SLEDLINGS_GAMEPLAY.src}
              poster={SLEDLINGS_GAMEPLAY.poster}
              width={SLEDLINGS_GAMEPLAY.width}
              height={SLEDLINGS_GAMEPLAY.height}
              aria-label="Cactus Canyon race gameplay"
              controls
              playsInline
              preload="none"
            />
            <p className={styles.mut}><a href={SLEDLINGS_GAMEPLAY.src} download>Download the gameplay MP4</a></p>
          </div>
          <h3>Screenshots and artwork</h3>
          <PressScreenshots items={[...RACE_SCREENS, ...MENU_SCREENS]} width={720} height={1280} />
          <p>
            <a href="/sledlings/app-icon.jpg" download>Download the icon</a> ·{" "}
            <a href="/sledlings/wordmark.webp" download>Download the wordmark</a>
          </p>
        </section>

        <section className={styles.section} id="almost-in-orbit">
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Almost in Orbit factsheet</h2>
          <dl className={styles.facts}>
            <div>
              <dt className={styles.dt}>Game</dt>
              <dd className={styles.dd}>Almost in Orbit</dd>
            </div>
            <div>
              <dt className={styles.dt}>Developer</dt>
              <dd className={styles.dd}>Simple Ideas — one-person studio</dd>
            </div>
            <div>
              <dt className={styles.dt}>Based in</dt>
              <dd className={styles.dd}>İzmir, Türkiye</dd>
            </div>
            <div>
              <dt className={styles.dt}>Release</dt>
              <dd className={styles.dd}>September 30, 2026 (App Store) · out now on Google Play · free to play since version 3.1</dd>
            </div>
            <div>
              <dt className={styles.dt}>Platforms</dt>
              <dd className={styles.dd}>iPhone · Android</dd>
            </div>
            <div>
              <dt className={styles.dt}>Price</dt>
              <dd className={styles.dd}>Free to play · optional Premium (one-time) and gold packs · no energy timers</dd>
            </div>
            <div>
              <dt className={styles.dt}>Genre</dt>
              <dd className={styles.dd}>Roguelite shoot-&apos;em-up, portrait</dd>
            </div>
            <div>
              <dt className={styles.dt}>Engine</dt>
              <dd className={styles.dd}>Unity</dd>
            </div>
            <div>
              <dt className={styles.dt}>Website</dt>
              <dd className={styles.dd}>
                <a href="https://www.simpleideas.net">simpleideas.net</a>
              </dd>
            </div>
            <div>
              <dt className={styles.dt}>Press contact</dt>
              <dd className={styles.dd}>
                <a href="mailto:salih@simpleideas.net">salih@simpleideas.net</a>
              </dd>
            </div>
          </dl>
        </section>

        <section className={styles.section}>
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Description</h2>
          <p>
            <strong>Short.</strong> Almost in Orbit is a handcrafted roguelite space shooter for phones —
            one-thumb controls, branching sector maps, stackable elemental drones and three screen-filling bosses.
            Free to play on iPhone and Android, with no ads during play and no energy timers.
          </p>
          <p>
            <strong>Long.</strong> Almost in Orbit strips the roguelite run down to something you can play with one
            thumb on the bus, then layers real depth on top. Each climb generates a branching sector map: fight
            through choreographed swarm formations, gamble on elite encounters, take your chances on mystery nodes,
            or duck into a shop to reroll your build. Elemental drones — ice, fire, lightning and acid, three tiers
            each — stack into wildly different loadouts, and every sector ends in a multi-phase boss built to fill a
            phone screen. Death sends you home with currency for permanent upgrades, so every run makes the next one
            meaner. It&apos;s free to play with no energy timers, and everything gold packs buy can also be earned by
            playing. Made start to finish by one person.
          </p>
        </section>

        <section className={styles.section}>
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Key features</h2>
          <ul>
            <li>Branching, regenerating sector maps across three sectors — battles, elites, shops, rest stops and mystery nodes</li>
            <li>
              Choreographed enemy swarms in twelve formation patterns, from spirals to figure-eights; wiping out a whole swarm can drop a power-up
            </li>
            <li>Ice, fire, lightning and acid drones, three tiers each, for wildly different builds</li>
            <li>Three multi-phase bosses, one at the end of every sector</li>
            <li>Permanent upgrades persist between runs — the sector resets, your arsenal doesn&apos;t</li>
            <li>A fleet of seven ships with a dodge roll, a mini elite hidden in every battle, and flight training</li>
            <li>Optional cloud save through Game Center or Play Games</li>
            <li>
              Free to play: optional rewarded ads to continue once per run or double a run&apos;s gold, no banners,
              no energy timers. A one-time Premium continues without an ad. Core gameplay works offline
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Media</h2>
          <div className={styles.panel}>
            <span className={styles.chip}>
              Trailer · {TRAILER.duration} · vertical {TRAILER.width}×{TRAILER.height} · no sound
            </span>
            <video
              className={styles.trailer}
              src={TRAILER.src}
              poster={TRAILER.poster}
              width={TRAILER.width}
              height={TRAILER.height}
              controls
              playsInline
              preload="metadata"
            />
            <p className={styles.mut}>
              Made for shorts and stories. <a href={TRAILER.src} download>Download the MP4</a> ({TRAILER.width}×{TRAILER.height}, no sound).
            </p>
          </div>
          <PressScreenshots items={screenshots} />
          <p className={styles.mut}>
            Every image above is fair game. Need the 886×1920 App Store master or full-resolution 1290×2796 screenshots?{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Press%20assets%20%E2%80%94%20Almost%20in%20Orbit`}>Just ask</a>.
          </p>
        </section>

        <section className={styles.section}>
          <span className="node" aria-hidden="true" />
          <h2 className={styles.h2}>Videos &amp; streaming</h2>
          <p>
            You&apos;re welcome to publish and monetize videos of Almost in Orbit — Let&apos;s Plays, reviews,
            shorts, anything. No permission needed. A store link in the description is appreciated but not required.
          </p>
        </section>

        <section className={styles.section}>
          <span className="node node--boss" aria-hidden="true" />
          <h2 className={styles.h2}>About Simple Ideas</h2>
          <p>
            Simple Ideas is Salih — a one-person studio in İzmir, Türkiye. Five years of shipping mobile apps, a
            psychology degree, and a lifelong shmup habit that finally became a game. Almost in Orbit is the
            studio&apos;s first title: designed, coded, balanced and launched by the same pair of hands.
          </p>
          <a className={subStyles.btn} href="mailto:salih@simpleideas.net?subject=Press%20%E2%80%94%20Almost%20in%20Orbit">
            Email the developer
          </a>
        </section>
      </main>
      <SiteFooter variant="space" />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { address } from "@/lib/sledlings-languages";
import { legalDocMetadata, LanguageMenu, readPolicyLang, type SearchParams } from "./LegalDoc";
import { gamePages } from "./game-pages";
import { SLEDLINGS_APP_STORE_ID, SLEDLINGS_STORE } from "@/lib/site";
import { AppScreens } from "@/components/AppScreens";
import { MENU_SCREENS, RACE_SCREENS } from "./media";
import { SledlingsLanding } from "./SledlingsLanding";
import { SLEDLINGS_URL } from "./landing";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

/*
 * Sledlings: Kart Rush: game page and support page in one (the store listing's Support and Marketing URL).
 * Updated for the 1.0.4 candidate. Keep changed features versioned while older clients remain live.
 * The active catalog comes from GameConfig.asset. Retired vehicle assets still exist in the project.
 * Public texts never say "bot" (the game's rule): a race has six racers on the grid.
 * Its privacy policy, terms of service and account deletion page live under this address
 * (/sledlings/privacy, /sledlings/terms, /sledlings/delete-account); those addresses go into App Store Connect
 * and Google Play, so never move them without a 301.
 */

/* The emblems of the Adventure road's four parts, as their banners name them in the game. */
const ROAD = ["Sunrise", "Midday", "Sunset", "Nightfall"] as const;

type Course = { slug: string; name: string; world: string; kind: string };

/* The course pictures from the game's own course picker, in world order. */
const COURSES: Course[] = [
  { slug: "pine-valley", name: "Pine Valley", world: "Snow", kind: "Downhill run" },
  { slug: "pine-loop", name: "Pine Loop", world: "Snow", kind: "Three-lap circuit" },
  { slug: "lamplight-lane", name: "Lamplight Lane", world: "City", kind: "Downhill run" },
  { slug: "neon-sprint", name: "Neon Sprint", world: "City", kind: "Downhill run" },
  { slug: "neon-loop", name: "Neon Loop", world: "City", kind: "Three-lap circuit" },
  { slug: "cactus-canyon", name: "Cactus Canyon", world: "Dunes", kind: "Downhill run" },
  { slug: "cactus-loop", name: "Cactus Loop", world: "Dunes", kind: "Three-lap circuit" },
  { slug: "cupcake-creek", name: "Cupcake Creek", world: "Candy", kind: "Downhill run" },
  { slug: "cupcake-loop", name: "Cupcake Loop", world: "Candy", kind: "Three-lap circuit" },
  { slug: "pumice-pass", name: "Pumice Pass", world: "Volcano", kind: "Downhill run" },
  { slug: "pumice-loop", name: "Pumice Loop", world: "Volcano", kind: "Three-lap circuit" },
];

type Props = { searchParams: SearchParams };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = await readPolicyLang(searchParams);
  return {
    ...legalDocMetadata("/sledlings", gamePages[lang], lang),
    referrer: "no-referrer",
    itunes: { appId: SLEDLINGS_APP_STORE_ID, appArgument: address(SLEDLINGS_URL, lang) },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["VideoGame", "MobileApplication"],
  name: "Sledlings: Kart Rush",
  image: "https://www.simpleideas.net/sledlings/og.jpg",
  genre: ["Racing", "Kart racing"],
  gamePlatform: ["iOS", "iPadOS"],
  applicationCategory: "GameApplication",
  operatingSystem: "iOS, iPadOS",
  installUrl: SLEDLINGS_STORE.appStore,
  offers: { "@type": "Offer", price: 0, url: SLEDLINGS_STORE.appStore },
  inLanguage: ["en", "pt-BR", "es-MX", "tr", "de"],
  author: { "@type": "Organization", name: "Simple Ideas", url: "https://www.simpleideas.net/" },
  publisher: { "@type": "Organization", name: "Simple Ideas" },
};

export default async function SledlingsPage({ searchParams }: Props) {
  const lang = await readPolicyLang(searchParams);
  const copy = gamePages[lang];
  const structured = { ...jsonLd, url: address(SLEDLINGS_URL, lang), description: copy.metaDescription };
  const screens = [...RACE_SCREENS, ...MENU_SCREENS].map((item, i) => ({ ...item, ...copy.captions[i] }));

  return (
    <SledlingsShell lang={lang} hero={<SledlingsLanding lang={lang} />}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }}
      />
      <LanguageMenu path="/sledlings" lang={lang} />
      <section className={styles.gameIntro} aria-labelledby="race-with-friends">
        <h2 id="race-with-friends">{copy.friends}</h2>
        <ol className={styles.steps}>
          {copy.steps.map((step, index) => <li key={index}>{step}</li>)}
        </ol>
        <p>{copy.rooms}</p>
        <AppScreens items={screens.slice(0, RACE_SCREENS.length)} shape="phone169" label={copy.images} />
        <p className={styles.pressLink}><Link href="/press#sledlings">{copy.press}</Link></p>
      </section>
      <h2>{copy.game}</h2>
      <ul>{copy.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      <h2>{copy.courses}</h2>
      <p>{copy.overview}</p>
      <ul className={styles.courses} aria-label={copy.courseLabel}>
        {COURSES.map((course) => (
          <li key={course.slug}>
            <figure className={styles.course}>
              <Image
                className={styles.courseImg}
                src={`/sledlings/courses/${course.slug}.png`}
                alt=""
                width={384}
                height={256}
                sizes="(max-width: 720px) 44vw, 243px"
              />
              <figcaption className={styles.courseCap}>
                <span className={styles.courseName}>{copy.names[course.name]}</span>
                <span className={styles.courseKind}>
                  {copy.names[course.world]} · {course.kind === "Downhill run" ? copy.downhill : copy.circuit}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <h2>{copy.races}</h2>
      <p>{copy.adventure}</p>
      <ul className={styles.road} aria-label={copy.road}>
        {ROAD.map((stage) => (
          <li key={stage}>
            <Image
              className={styles.roadImg}
              src={`/sledlings/worlds/${stage.toLowerCase()}.png`}
              alt=""
              width={176}
              height={176}
              sizes="88px"
            />
            {copy.names[stage]}
          </li>
        ))}
      </ul>
      <AppScreens items={screens.slice(RACE_SCREENS.length)} shape="phone169" label={copy.menus} className={styles.pair} />

      <h2>{copy.faq}</h2>
      {copy.questions.map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
      <h3 id="support">{copy.support}</h3>
      <p>{copy.contact}</p>
      <p className={styles.meta}>{copy.notice}</p>
    </SledlingsShell>
  );
}

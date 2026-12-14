import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shareMetadata } from "@/lib/share";
import { CONTACT_EMAIL, SLEDLINGS_APP_STORE_ID, SLEDLINGS_STORE } from "@/lib/site";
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

const SUPPORT_MAIL = `mailto:${CONTACT_EMAIL}?subject=Sledlings%3A%20Kart%20Rush%20%E2%80%94%20support`;

const TITLE = "Sledlings: Kart Rush — Race friends on iPhone and iPad";
const DESCRIPTION =
  "Open a room, share a code and race friends on iPhone and iPad. Pick an animal rider, throw snowballs and race across five worlds. Free to play.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  referrer: "no-referrer",
  alternates: { canonical: SLEDLINGS_URL },
  itunes: { appId: SLEDLINGS_APP_STORE_ID, appArgument: SLEDLINGS_URL },
  ...shareMetadata({ card: "sledlings", title: TITLE, description: DESCRIPTION, url: SLEDLINGS_URL }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["VideoGame", "MobileApplication"],
  name: "Sledlings: Kart Rush",
  url: SLEDLINGS_URL,
  image: "https://www.simpleideas.net/sledlings/og.jpg",
  description:
    "A kart and sled racer for phones: seven animal riders, karts and sleds, eleven courses across five worlds, items to throw, drop and block with, an Adventure road of 34 stops, Online Race and rooms to race friends by code.",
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

export default function SledlingsPage() {
  return (
    <SledlingsShell hero={<SledlingsLanding lang="en" />}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className={styles.gameIntro} aria-labelledby="race-with-friends">
        <h2 id="race-with-friends">Race with friends</h2>
        <ol className={styles.steps}>
          <li>Open <strong>Friends</strong> and tap <strong>Create room</strong>.</li>
          <li>Share the room code with your friends. They enter it under <strong>Friends</strong> → <strong>Join with code</strong>.</li>
          <li>Pick a course and race together. Rooms fit up to six players, including the host.</li>
        </ol>
        <p>Online play needs no sign-up. Rooms use fixed phrases and emotes.</p>
        <AppScreens items={RACE_SCREENS} shape="phone169" label="Sledlings: Kart Rush screenshots" />
        <p className={styles.pressLink}><Link href="/press#sledlings">Press kit</Link></p>
      </section>

      <h2>The game</h2>
      <ul>
        <li>
          Seven cute animal riders: Cinnamon the fox, Button the husky, Cotton the snow hare, Chestnut the reindeer,
          Nimbus the snow leopard, Dumpling the elephant and Nutmeg the squirrel
        </li>
        <li>In version 1.0.4, start with three riders and the Classic Sled. Unlock six more vehicles with coins or gems.</li>
        <li>Eleven courses across five worlds: snow, city, dunes, candy and volcano</li>
        <li>Downhill runs and three-lap circuits, at four times of day</li>
        <li>
          Items to throw, drop and block with: snowballs (one of them homing), an ice slick, an icicle, a snow globe
          shield, and hot cocoa for a boost
        </li>
        <li>An Adventure road of 34 stops with medals to win</li>
        <li>Free races, Online Race for a quick race with whoever is searching, and rooms to race your friends by code</li>
        <li>Choose your own name for online races</li>
        <li>Save your progress to an account and pick it up on a new phone</li>
        <li>
          Free to play, with optional purchases and rewarded videos. You can earn coins and gems by playing.
        </li>
        <li>Version 1.0.4 supports English, Brazilian Portuguese, Mexican Spanish, Turkish and German.</li>
      </ul>

      <h2>Eleven courses, five worlds</h2>
      <p>Every world has a downhill run and a three-lap circuit. The city has one more run.</p>
      <ul className={styles.courses} aria-label="Courses">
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
                <span className={styles.courseName}>{course.name}</span>
                <span className={styles.courseKind}>
                  {course.world} · {course.kind}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <h2>Adventure and races</h2>
      <p>
        The Adventure is a road of 34 stops with medals to win, from sunrise to nightfall. Free races let you pick a
        course and go. Online Race gives you a quick race with whoever is searching right then, six racers on the grid.
        To race friends, open a room from Friends and share its short code.
      </p>
      <ul className={styles.road} aria-label="The Adventure road">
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
            {stage}
          </li>
        ))}
      </ul>
      <AppScreens items={MENU_SCREENS} shape="phone169" label="Sledlings: Kart Rush menus" className={styles.pair} />

      <h2>Common questions</h2>
      <h3>Does it cost anything?</h3>
      <p>
        Races earn coins. In version 1.0.4, claim all three daily quest rewards to earn five extra gems.
        Spend coins and gems on riders, vehicles or costumes. The shop sells gem packs and a Coin Doubler.
        You can also exchange gems for coins. Every purchase shows what you get.
      </p>
      <h3>Are there ads?</h3>
      <p>
        Videos are optional. After a race that pays coins, you may be offered a video to double your winnings.
        In version 1.0.4, you can see up to 20 race offers a day. When you’re short of coins in the Garage or
        Wardrobe, you can also earn 80 coins per video up to twice a day. You can skip either offer and keep playing.
        There are no banners or automatic ads. See how Google AdMob uses data in our{" "}
        <Link href="/sledlings/privacy#ads">privacy policy</Link>.
      </p>
      <h3>Do I need an account?</h3>
      <p>
        No. Playing alone needs no account: your progress is saved on your device. Racing online needs no sign-up
        either: the first time you press Online Race or Friends, the game asks once and then gives you an anonymous
        player account. If you want to keep your progress on a new phone, you can save it to an account at Settings ›
        Services › Keep your account (on Android, from version 1.0.2).
      </p>
      <h3>Can I chat with other players?</h3>
      <p>
        You can send preset messages and emotes in rooms. In version 1.0.4, tap the smile and then More
        to see the extra phrases. Each player reads the message in their game language. There is no free-text chat. The only thing you type that others see
        is your name, which is checked before it is saved. You can block, mute or report any player: tap them in a race
        or a room, in your friends list or in the list of players you raced with.
      </p>
      <h3>How do I delete my account?</h3>
      <p>
        In the game at Settings › Services › Delete account, or by email. The steps are on the{" "}
        <Link href="/sledlings/delete-account">account deletion page</Link>.
      </p>
      <h3>What data does the game collect?</h3>
      <p>
        Play data about how the game is played, sent to Google Analytics without names or codes; a record of what you
        bought in the shop; the ad network’s data for the optional video; a record of the install (and on iPhone, the
        app’s sessions) for Meta, to measure our own ads; and crash reports. Where the law asks for it, the game asks
        you first, and everyone can change these choices at Settings › Services › Manage privacy choices. Online play
        uses an anonymous player account, which keeps your name, including a name you type yourself. The details are
        in the <Link href="/sledlings/privacy">privacy policy</Link>.
      </p>
      <h3 id="support">Something is not working</h3>
      <p>
        Email <a href={SUPPORT_MAIL}>{CONTACT_EMAIL}</a> with your device model and system version. Every message gets a
        personal answer.
      </p>
      <p className={styles.meta}>
        Your email and message are used to answer your request. <Link href="/kvkk?lang=en#processing">Personal data notice</Link>.
      </p>
    </SledlingsShell>
  );
}

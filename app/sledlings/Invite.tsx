import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID, SLEDLINGS_STORE } from "@/lib/site";
import { CopyCode } from "./CopyCode";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

/*
 * Web fallback for legacy invite links. The current game shares plain-text codes:
 *   /sledlings/join/4826               a four-digit room code
 *   /sledlings/friend/SwiftOtter-12345  a friend code, SwiftOtter#12345 in the game
 * An old link still gives players a copyable code and the current in-game steps.
 * A path that is not a code gets the same page without one.
 * English only, like the game. Kept out of search engines (noindex here, an X-Robots-Tag header in next.config.ts,
 * not in the sitemap). The page sends the code nowhere: the site has no analytics or outside scripts.
 * Game labels: Friends › Join with code › Paste, Join;
 * Friends › Add friend › Friend code, Send request.
 */

export type InviteKind = "join" | "friend";
export type InviteParams = Promise<{ code?: string[] }>;

/* A path segment, decoded once; a malformed escape stays as it is (and is then not a code). */
function decode(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/* The game now uses four digits. A letter in a legacy link cannot identify a current room. */
function readRoom(raw: string): string | null {
  return /^[0-9]{4}$/.test(raw) ? raw : null;
}

/* Name-digits in the link, Name#digits in the game, with the name's capitals as the link has them. */
function readFriend(raw: string): string | null {
  const match = /^([A-Za-z]{1,40})-([0-9]{1,10})$/.exec(raw);
  if (!match) return null;
  return `${match[1]}#${match[2]}`;
}

const INVITES: Record<
  InviteKind,
  {
    kicker: string;
    title: string;
    description: string;
    label: string;
    path: string;
    read: (raw: string) => string | null;
    steps: ReactNode[];
    long: boolean;
  }
> = {
  join: {
    kicker: "Room invite",
    title: "Join a race in Sledlings",
    description: "A room invite for Sledlings: Kart Rush. Open the game and join the room with its code.",
    label: "Room code",
    path: "join",
    read: readRoom,
    steps: [
      <>
        Open Sledlings → <strong>Friends</strong> → <strong>Join with code</strong>.
      </>,
      <>
        Enter the room code, or tap <strong>Paste</strong> after copying it, then tap <strong>Join</strong>.
      </>,
    ],
    long: false,
  },
  friend: {
    kicker: "Friend invite",
    title: "Add a friend in Sledlings",
    description: "A friend invite for Sledlings: Kart Rush. Open the game and add your friend with their friend code.",
    label: "Friend code",
    path: "friend",
    read: readFriend,
    steps: [
      <>
        Open Sledlings → <strong>Friends</strong> → <strong>Add friend</strong>.
      </>,
      <>
        Enter the friend code, or paste it, then tap <strong>Send request</strong>.
      </>,
    ],
    long: true,
  },
};

export function inviteMetadata(kind: InviteKind): Metadata {
  const { title, description, path } = INVITES[kind];
  return {
    title,
    description,
    robots: { index: false, follow: false },
    itunes: { appId: SLEDLINGS_APP_STORE_ID },
    ...shareMetadata({ card: "sledlings", title, description, url: `https://www.simpleideas.net/sledlings/${path}` }),
  };
}

export async function InvitePage({ kind, params }: { kind: InviteKind; params: InviteParams }) {
  const invite = INVITES[kind];
  const { code: segments } = await params;
  const code = segments?.length === 1 ? invite.read(decode(segments[0])) : null;

  return (
    <SledlingsShell>
      <Image
        className={styles.icon}
        src="/sledlings/app-icon.jpg"
        alt="Sledlings: Kart Rush app icon: a fox in goggles and a red scarf driving an orange kart"
        width={512}
        height={512}
        sizes="(max-width: 720px) 72px, 88px"
        preload
      />
      <p className={styles.kicker}>{invite.kicker}</p>
      <h1>{invite.title}</h1>

      {code ? (
        <CopyCode label={invite.label} code={code} long={invite.long} />
      ) : (
        <p className={styles.lede}>
          {kind === "join"
            ? "Ask the host for their current four-digit room code."
            : "Ask your friend for their current friend code."}
        </p>
      )}

      <div className={styles.stores}>
        <StoreBadges store={SLEDLINGS_STORE} />
      </div>
      <p>Free on iPhone and iPad. Android is in closed testing.</p>

      <h2>In the game</h2>
      <ol className={styles.steps}>
        {invite.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </SledlingsShell>
  );
}

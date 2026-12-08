import type { Metadata } from "next";
import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID, SLEDLINGS_STORE } from "@/lib/site";
import { CopyCode } from "./CopyCode";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

const title = "Join a race in Sledlings";
const description = "A room invite for Sledlings: Kart Rush. Open the game and join the room with its code.";

export const roomInviteMetadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  itunes: { appId: SLEDLINGS_APP_STORE_ID },
  ...shareMetadata({ card: "sledlings", title, description, url: "https://www.simpleideas.net/sledlings/join" }),
};

export async function RoomInvite({ params }: { params: Promise<{ code?: string[] }> }) {
  const { code: segments } = await params;
  // The game accepts four digits. A letter in a legacy invite cannot identify a current room.
  const raw = segments?.length === 1 ? segments[0] : "";
  const code = /^[0-9]{4}$/.test(raw) ? raw : null;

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
      <p className={styles.kicker}>Room invite</p>
      <h1>{title}</h1>
      {code ? <CopyCode label="Room code" code={code} /> : (
        <p className={styles.lede}>Ask the host for their current four-digit room code.</p>
      )}
      <div className={styles.stores}><StoreBadges store={SLEDLINGS_STORE} /></div>
      <p>Free on iPhone and iPad. Android is in closed testing.</p>
      <h2>In the game</h2>
      <ol className={styles.steps}>
        <li>Open Sledlings → <strong>Friends</strong> → <strong>Join with code</strong>.</li>
        <li>Enter the room code, or tap <strong>Paste</strong> after copying it, then tap <strong>Join</strong>.</li>
      </ol>
    </SledlingsShell>
  );
}

import { readPolicyLang, LanguageMenu, type SearchParams } from "./LegalDoc";
import type { PolicyLang } from "@/lib/sledlings-languages";
import { landingCopy } from "./landing-copy";
import type { Metadata } from "next";
import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID, SLEDLINGS_STORE } from "@/lib/site";
import { CopyCode } from "./CopyCode";
import { SledlingsShell } from "./SledlingsShell";
import styles from "./sledlings.module.css";

const invites = {
  en: {
    title: "Join a race in Sledlings", description: "Open Sledlings: Kart Rush and join the room with its code.",
    kicker: "Room invite", label: "Room code", missing: "Ask the host for their current four-digit room code.",
    copy: "Copy code", copied: "Copied", selected: "Code selected. Copy it from your phone’s menu.",
    free: "Free on iPhone and iPad. Android is in closed testing.", steps: "In the game",
    first: "Open Sledlings → Friends → Join with code.", second: "Enter the room code or tap Paste after copying it. Then tap Join.",
  },
  tr: {
    title: "Sledlings’te yarışa katıl", description: "Sledlings: Kart Rush’ı aç ve kodla odaya katıl.",
    kicker: "Oda daveti", label: "Oda kodu", missing: "Odayı kuran kişiden güncel dört haneli kodu iste.",
    copy: "Kodu kopyala", copied: "Kopyalandı", selected: "Kod seçildi. Telefonunun menüsünden kopyala.",
    free: "iPhone ve iPad’de ücretsiz. Android sürümü kapalı testte.", steps: "Oyunda",
    first: "Sledlings → Arkadaşlar → Kodla katıl yolunu aç.", second: "Kodu gir veya kopyaladıysan Yapıştır’a dokun. Ardından Katıl’a dokun.",
  },
  de: {
    title: "Fahr bei Sledlings mit", description: "Öffne Sledlings: Kart Rush und tritt dem Raum mit dem Code bei.",
    kicker: "Einladung", label: "Raumcode", missing: "Frag den Gastgeber nach dem aktuellen vierstelligen Raumcode.",
    copy: "Code kopieren", copied: "Kopiert", selected: "Code ausgewählt. Kopiere ihn über das Menü deines Handys.",
    free: "Kostenlos auf iPhone und iPad. Android befindet sich im geschlossenen Test.", steps: "Im Spiel",
    first: "Öffne Sledlings → Freunde → Mit Code.", second: "Gib den Code ein oder tippe nach dem Kopieren auf Einfügen. Tippe dann auf Beitreten.",
  },
  es: {
    title: "Únete a una carrera de Sledlings", description: "Abre Sledlings: Kart Rush y entra a la sala con el código.",
    kicker: "Invitación a la sala", label: "Código de la sala", missing: "Pídele al anfitrión el código actual de cuatro dígitos.",
    copy: "Copiar código", copied: "Copiado", selected: "Código seleccionado. Cópialo desde el menú del teléfono.",
    free: "Gratis en iPhone y iPad. Android está en prueba cerrada.", steps: "En el juego",
    first: "Abre Sledlings → Amigos → Usar código.", second: "Escribe el código o toca Pegar si lo copiaste. Después toca Unirse.",
  },
  pt: {
    title: "Entre em uma corrida do Sledlings", description: "Abra Sledlings: Kart Rush e entre na sala com o código.",
    kicker: "Convite para a sala", label: "Código da sala", missing: "Peça o código atual de quatro dígitos a quem criou a sala.",
    copy: "Copiar código", copied: "Copiado", selected: "Código selecionado. Copie pelo menu do celular.",
    free: "Grátis no iPhone e iPad. A versão Android está em teste fechado.", steps: "No jogo",
    first: "Abra Sledlings → Amigos → Usar código.", second: "Digite o código ou toque em Colar se já o copiou. Depois toque em Entrar.",
  },
};

export function roomInviteMetadata(lang: PolicyLang): Metadata {
  const { title, description } = invites[lang];
  return {
    title, description,
    referrer: "no-referrer",
    robots: { index: false, follow: false },
    itunes: { appId: SLEDLINGS_APP_STORE_ID },
    ...shareMetadata({ card: "sledlings", title, description, lang, url: "https://www.simpleideas.net/sledlings/join" }),
  };
}

export async function RoomInvite({ params, searchParams }: { params: Promise<{ code?: string[] }>; searchParams: SearchParams }) {
  const lang = await readPolicyLang(searchParams);
  const copy = invites[lang];
  const { code: segments } = await params;
  // The game accepts four digits. A letter in a legacy invite cannot identify a current room.
  const raw = segments?.length === 1 ? segments[0] : "";
  const code = /^[0-9]{4}$/.test(raw) ? raw : null;

  return (
    <SledlingsShell lang={lang}>
      <Image
        className={styles.icon}
        src="/sledlings/app-icon.jpg"
        alt="Sledlings: Kart Rush"
        width={512}
        height={512}
        sizes="(max-width: 720px) 72px, 88px"
        preload
      />
      <p className={styles.kicker}>{copy.kicker}</p>
      <h1>{copy.title}</h1>
      <LanguageMenu lang={lang} path={code ? "/sledlings/join/" + code : "/sledlings/join"} />
      {code ? <CopyCode label={copy.label} action={copy.copy} copied={copy.copied} selected={copy.selected} code={code} /> : (
        <p className={styles.lede}>{copy.missing}</p>
      )}
      <div className={styles.stores}><StoreBadges store={SLEDLINGS_STORE} appleLabel={landingCopy[lang].download} /></div>
      <p>{copy.free}</p>
      <h2>{copy.steps}</h2>
      <ol className={styles.steps}>
        <li>{copy.first}</li>
        <li>{copy.second}</li>
      </ol>
    </SledlingsShell>
  );
}

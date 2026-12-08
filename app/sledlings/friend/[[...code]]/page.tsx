import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID } from "@/lib/site";
import { SledlingsLanding } from "../../SledlingsLanding";
import { friendInvitation, inviteStoreLink } from "../../landing";
import { landingCopy } from "../../landing-copy";
import styles from "../../landing.module.css";

type Props = {
  params: Promise<{ code?: string[] }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

async function getInvite({ params, searchParams }: Props) {
  const [{ code }, { lang }] = await Promise.all([params, searchParams]);
  return friendInvitation(code, lang);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, url, lang } = await getInvite(props);
  const copy = landingCopy[lang];
  const title = name ? copy.share(name) : copy.generic;

  return {
    title,
    description: copy.description,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    itunes: { appId: SLEDLINGS_APP_STORE_ID, appArgument: name ? url : undefined },
    ...shareMetadata({ card: "sledlings", title, description: copy.description, url, lang }),
  };
}

export default async function SledlingsFriendPage(props: Props) {
  const { code, name, lang } = await getInvite(props);
  const copy = landingCopy[lang];

  return (
    <main className={styles.friendPage}>
      <SledlingsLanding title={name ? copy.invitation(name) : copy.generic}
        appStore={inviteStoreLink()} code={code} lang={lang}>
        {!code && <p className={styles.invalid}>{copy.invalid}</p>}
      </SledlingsLanding>
      <footer className={styles.friendFooter} lang={lang}>
        <a href={`/sledlings/privacy?lang=${lang}`}>{copy.privacy}</a>
        <a href={`/cookies?lang=${lang}`}>{copy.cookies}</a>
      </footer>
    </main>
  );
}

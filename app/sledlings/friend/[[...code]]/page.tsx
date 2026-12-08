import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID } from "@/lib/site";
import { SledlingsLanding } from "../../SledlingsLanding";
import { SledlingsShell } from "../../SledlingsShell";
import { SLEDLINGS_URL } from "../../landing";
import { landingCopy } from "../../landing-copy";

type Props = { searchParams: Promise<{ lang?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = (await searchParams).lang === "en" ? "en" : "tr";
  const { title, description } = landingCopy[lang];
  const url = SLEDLINGS_URL + "/friend" + (lang === "en" ? "?lang=en" : "");

  return {
    title,
    description,
    referrer: "no-referrer",
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    itunes: { appId: SLEDLINGS_APP_STORE_ID, appArgument: url },
    ...shareMetadata({ card: "sledlings", title, description, url, lang }),
  };
}

export default async function SledlingsFriendPage({ searchParams }: Props) {
  const lang = (await searchParams).lang === "en" ? "en" : "tr";
  return (
    <SledlingsShell lang={lang} hero={<SledlingsLanding title={landingCopy[lang].title} lang={lang} surface="friend" />} />
  );
}

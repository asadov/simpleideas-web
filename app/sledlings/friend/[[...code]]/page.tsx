import { LanguageMenu } from "../../LegalDoc";
import { language } from "@/lib/sledlings-languages";
import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { SLEDLINGS_APP_STORE_ID } from "@/lib/site";
import { SledlingsLanding } from "../../SledlingsLanding";
import { SledlingsShell } from "../../SledlingsShell";
import { SLEDLINGS_URL } from "../../landing";
import { landingCopy } from "../../landing-copy";

type Props = { params: Promise<{ code?: string[] }>; searchParams: Promise<{ lang?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = language((await searchParams).lang, "tr");
  const { title, description } = landingCopy[lang];
  const url = SLEDLINGS_URL + "/friend" + (lang === "tr" ? "" : "?lang=" + lang);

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

export default async function SledlingsFriendPage({ searchParams, params }: Props) {
  const path = ["/sledlings/friend", ...((await params).code ?? []).map(encodeURIComponent)].join("/");
  const lang = language((await searchParams).lang, "tr");
  return (
    <SledlingsShell lang={lang} hero={<SledlingsLanding title={landingCopy[lang].title} lang={lang} surface="friend" />}>
      <LanguageMenu path={path} lang={lang} defaultLang="tr" />
    </SledlingsShell>
  );
}

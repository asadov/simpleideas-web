import { headers } from "next/headers";
import { SLEDLINGS_STORE } from "@/lib/site";

export const SLEDLINGS_URL = "https://www.simpleideas.net/sledlings";
export const PLAY_TEST_URL = "https://play.google.com/apps/testing/com.sledlings.kartrush";

export type LandingLanguage = "tr" | "en";
export type Platform = "ios" | "android" | "desktop";

export async function landingPlatform(): Promise<Platform> {
  const request = await headers();
  const agent = request.get("user-agent") ?? "";
  if (/Android/i.test(agent) || request.get("sec-ch-ua-platform") === '"Android"') return "android";
  if (/iPhone|iPad|iPod/i.test(agent)) return "ios";
  return "desktop";
}

export function friendInvitation(segments?: string[], language?: string | string[]) {
  const lang: LandingLanguage = language === "en" ? "en" : "tr";
  const raw = segments?.length === 1 ? segments[0] : "";
  // Next has already decoded the path segment. Accept the format from old shares and current player names.
  const parsed = /^([A-Za-z]{1,40})-([0-9]{1,10})$/.exec(raw);
  const match = parsed?.[0] === raw ? parsed : null;
  const url = new URL(SLEDLINGS_URL + "/friend" + (match ? "/" + match[0] : ""));
  if (lang === "en") url.searchParams.set("lang", "en");
  return {
    code: match ? `${match[1]}#${match[2]}` : null,
    name: match ? match[1].replace(/([a-z])([A-Z])/g, "$1 $2") : null,
    lang,
    url: url.href,
  };
}

export function inviteStoreLink() {
  const provider = process.env.SLEDLINGS_APP_STORE_PROVIDER_TOKEN?.trim();
  if (!provider || !/^\d{1,24}$/.test(provider)) return SLEDLINGS_STORE.appStore;

  const url = new URL(SLEDLINGS_STORE.appStore);
  url.searchParams.set("pt", provider);
  url.searchParams.set("ct", "friend-invite");
  return url.href;
}

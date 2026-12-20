import type { PolicyLang } from "@/lib/sledlings-languages";
import { headers } from "next/headers";
import { SLEDLINGS_STORE } from "@/lib/site";

export const SLEDLINGS_URL = "https://www.simpleideas.net/sledlings";
export const PLAY_TEST_URL = "https://play.google.com/apps/testing/com.sledlings.kartrush";

export type LandingLanguage = PolicyLang;
export type LandingSurface = "friend" | "game";
export type Platform = "ios" | "android" | "desktop";

export async function landingPlatform(): Promise<Platform> {
  const request = await headers();
  const agent = request.get("user-agent") ?? "";
  if (/Android/i.test(agent) || request.get("sec-ch-ua-platform") === '"Android"') return "android";
  if (/iPhone|iPad|iPod/i.test(agent)) return "ios";
  return "desktop";
}

export function inviteStoreLink() {
  const provider = process.env.SLEDLINGS_APP_STORE_PROVIDER_TOKEN?.trim();
  if (!provider || !/^\d{1,24}$/.test(provider)) return SLEDLINGS_STORE.appStore;

  const url = new URL(SLEDLINGS_STORE.appStore);
  url.searchParams.set("pt", provider);
  url.searchParams.set("ct", "friend-invite");
  return url.href;
}

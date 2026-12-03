import type { LegalLang } from "@/lib/legal";

/*
 * Sledlings: Kart Rush 1.0.2, the ways to save an account (Settings › Services › Keep your account), shared by the
 * privacy policy, the terms, the account deletion page and the KVKK entry.
 *
 * Facts: Race docs/site/site-update-1.0.2.md section 7 (the advisor, 2 December 2026) and the game's switches in
 * build 65 (cut from 5dd133f79): Sledlings/Assets/Game/Resources/Online/SignInConfiguration.json (apple, gameCenter,
 * googleAndroid and usernamePassword on, the iOS and server Google client ids filled) and
 * OnlinePanel.AccountSheet.cs (iPhone: Apple, Google, Game Center, username; Android: Play Games, Google, username).
 * Google asks for `openid` alone on both platforms (SledSignIn.mm, SledAndroidSignIn.java.txt). Sign in with Apple
 * (iPhone and iPad) and Google Play Games (Android, from 1.0.2) are always on. Google was added on 3 December on the
 * owner's yes ("Evet, ekle"), after the advisor showed it is on in build 65.
 * The pages name only the ways that are on: if the owner switched one off in the submitted build, set it to false
 * here and rebuild.
 */
export const SIGN_IN = {
  google: true,
  gameCenter: true,
  username: true,
};

type Words = Record<LegalLang, string>;

const APPLE: Words = { en: "Sign in with Apple", tr: "Apple ile Giriş Yap" };
const GOOGLE: Words = { en: "Google", tr: "Google" };
const GAME_CENTER: Words = { en: "Game Center", tr: "Game Center" };
const PLAY_GAMES: Words = { en: "Google Play Games", tr: "Google Play Games" };

/* How a list names the username way, by sentence. */
export const USERNAME_OWN: Words = { en: "a username and password of your own", tr: "kendi kullanıcı adınız ve şifreniz" };
export const USERNAME_ANY: Words = { en: "a username and password", tr: "bir kullanıcı adı ve şifre" };
export const USERNAME_WITH: Words = { en: "a username with a password", tr: "kullanıcı adıyla şifre" };
export const USERNAME_YOURS: Words = { en: "your username and password", tr: "kullanıcı adınız ve şifreniz" };

const pick = (items: (Words | false)[], lang: LegalLang) =>
  items.filter((item): item is Words => Boolean(item)).map((item) => item[lang]);

/** The ways that are on: on iPhone and iPad, on Android (from 1.0.2), or all of them (for deletion). */
export function savingWays(platform: "ios" | "android" | "all", lang: LegalLang, username: Words): string[] {
  const google = SIGN_IN.google && GOOGLE;
  const gameCenter = SIGN_IN.gameCenter && GAME_CENTER;
  const user = SIGN_IN.username && username;
  if (platform === "ios") return pick([APPLE, google, gameCenter, user], lang);
  if (platform === "android") return pick([PLAY_GAMES, google, user], lang);
  return pick([APPLE, google, gameCenter, PLAY_GAMES, user], lang);
}

/** The ways for which Unity keeps the provider's identifier. */
export const providerWays = (lang: LegalLang) => pick([APPLE, SIGN_IN.gameCenter && GAME_CENTER, PLAY_GAMES], lang);

/** The ways whose profile the game could read and does not. */
export const profileWays = (lang: LegalLang) => pick([SIGN_IN.gameCenter && GAME_CENTER, PLAY_GAMES], lang);

/** "A, B or C" / "A, B veya C" (no serial comma, as on the rest of the site). */
export function joinList(items: string[], lang: LegalLang, conj: "or" | "and" = "or"): string {
  if (items.length <= 1) return items.join("");
  const word = lang === "tr" ? (conj === "or" ? "veya" : "ve") : conj;
  return `${items.slice(0, -1).join(", ")} ${word} ${items[items.length - 1]}`;
}

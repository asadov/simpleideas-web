import type { LegalLang } from "@/lib/legal";

/*
 * Sledlings: Kart Rush 1.0.2, the ways to save an account (Settings › Services › Keep your account), shared by the
 * privacy policy, the terms, the account deletion page and the KVKK entry.
 *
 * Facts: Race docs/site/site-update-1.0.2.md section 7 (the advisor, 2 December 2026) and the game's switches,
 * Sledlings/Assets/Game/Resources/Online/SignInConfiguration.json on online/rooms 5a44a55c1 (apple, gameCenter and
 * usernamePassword on). Sign in with Apple (iPhone and iPad) and Google Play Games (Android, from 1.0.2) are always
 * on. Sign in with Google is not described as live: the owner said on 2 December not to add it, so it stays in the
 * privacy policy's "Planned" box until he says otherwise.
 * The pages name only the ways that are on: if the owner switched one off in the submitted build, set it to false
 * here and rebuild.
 */
export const SIGN_IN = {
  gameCenter: true,
  username: true,
};

type Words = Record<LegalLang, string>;

const APPLE: Words = { en: "Sign in with Apple", tr: "Apple ile Giriş Yap" };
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
  const gameCenter = SIGN_IN.gameCenter && GAME_CENTER;
  const user = SIGN_IN.username && username;
  if (platform === "ios") return pick([APPLE, gameCenter, user], lang);
  if (platform === "android") return pick([PLAY_GAMES, user], lang);
  return pick([APPLE, gameCenter, PLAY_GAMES, user], lang);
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

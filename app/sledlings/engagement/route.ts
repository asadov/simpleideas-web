import { SLEDLINGS_STORE } from "@/lib/site";
import { inviteStoreLink, PLAY_TEST_URL } from "../landing";

/**
 * Same-origin event tallies via the hosting runtime log. Only fixed event labels are accepted.
 * There is no URL, code, friend name, cookie, or user identifier in the event.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const sameHost = host && (origin === `https://${host}` || origin === `http://${host}`);
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite ? fetchSite !== "same-origin" : !sameHost) {
    return new Response(null, { status: 403 });
  }

  const length = Number(request.headers.get("content-length"));
  if (length < 1 || length > 48) return new Response(null, { status: 400 });

  const event = await request.text();
  const matchedEvent = /^(friend|game)\/(ios|android|desktop)\/view$/.exec(event);
  if (matchedEvent?.[0] !== event) {
    return new Response(null, { status: 400 });
  }

  console.info("sledlings_engagement", event);
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

// Count store taps before redirecting. The browser can leave the page immediately.
export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const event = `${query.get("surface")}/${query.get("device")}/${query.get("action")}`;
  const destination = /^(friend|game)\/(ios|android|desktop)\/(app_store|play_test)$/.exec(event);
  if (destination?.[0] !== event) return new Response(null, { status: 400 });

  const [, surface, , action] = destination;
  const location = action === "play_test"
    ? PLAY_TEST_URL
    : surface === "friend"
      ? inviteStoreLink()
      : SLEDLINGS_STORE.appStore;
  console.info("sledlings_engagement", event);
  return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store" } });
}

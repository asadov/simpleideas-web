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
  const matchedEvent = /^(friend|game)\/(ios|android|desktop)\/(view|app_store|play_test|copy_code)$/.exec(event);
  if (matchedEvent?.[0] !== event) {
    return new Response(null, { status: 400 });
  }

  console.info("sledlings_engagement", event);
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

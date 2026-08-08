import {
  ensureStravaSchema,
  getStravaConnection,
  getStravaRuntimeEnv,
  saveStravaConnection,
} from "../../../../db/strava";

export const dynamic = "force-dynamic";

type TokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  athlete: { id: number; firstname?: string; lastname?: string };
};

export async function GET(request: Request): Promise<Response> {
  const runtime = getStravaRuntimeEnv();
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const acceptedScope = url.searchParams.get("scope") ?? "";

  if (
    !runtime.DB ||
    !runtime.STRAVA_CLIENT_ID ||
    !runtime.STRAVA_CLIENT_SECRET ||
    !runtime.STRAVA_OAUTH_STATE ||
    !code ||
    state !== runtime.STRAVA_OAUTH_STATE
  ) {
    return new Response("The Strava connection could not be verified.", { status: 400 });
  }

  await ensureStravaSchema(runtime.DB);
  if (await getStravaConnection(runtime.DB)) {
    return Response.redirect(new URL("/?strava=already-connected#training", request.url), 302);
  }

  const response = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: runtime.STRAVA_CLIENT_ID,
      client_secret: runtime.STRAVA_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
    }),
  });
  if (!response.ok) {
    return new Response("Strava did not complete the connection.", { status: 502 });
  }

  const token = (await response.json()) as TokenResponse;
  const athleteName = [token.athlete.firstname, token.athlete.lastname].filter(Boolean).join(" ") || "The African 24 athlete";
  await saveStravaConnection(runtime.DB, {
    athlete_id: token.athlete.id,
    athlete_name: athleteName,
    access_token: token.access_token,
    refresh_token: token.refresh_token,
    expires_at: token.expires_at,
    scope: acceptedScope,
  });

  return Response.redirect(new URL("/?strava=connected#training", request.url), 302);
}

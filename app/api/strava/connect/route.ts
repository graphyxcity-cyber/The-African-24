import {
  ensureStravaSchema,
  getStravaConnection,
  getStravaRuntimeEnv,
} from "../../../../db/strava";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const runtime = getStravaRuntimeEnv();
  const requestUrl = new URL(request.url);
  const suppliedState = requestUrl.searchParams.get("setup");

  if (
    !runtime.DB ||
    !runtime.STRAVA_CLIENT_ID ||
    !runtime.STRAVA_CLIENT_SECRET ||
    !runtime.STRAVA_OAUTH_STATE ||
    suppliedState !== runtime.STRAVA_OAUTH_STATE
  ) {
    return new Response("Strava setup is unavailable.", { status: 404 });
  }

  await ensureStravaSchema(runtime.DB);
  if (await getStravaConnection(runtime.DB)) {
    return Response.redirect(new URL("/?strava=already-connected#training", request.url), 302);
  }

  const authorizationUrl = new URL("https://www.strava.com/oauth/authorize");
  authorizationUrl.searchParams.set("client_id", runtime.STRAVA_CLIENT_ID);
  authorizationUrl.searchParams.set("redirect_uri", `${requestUrl.origin}/api/strava/callback`);
  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("approval_prompt", "auto");
  authorizationUrl.searchParams.set("scope", "read,activity:read");
  authorizationUrl.searchParams.set("state", runtime.STRAVA_OAUTH_STATE);
  return Response.redirect(authorizationUrl, 302);
}

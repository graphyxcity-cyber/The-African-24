import { env } from "cloudflare:workers";

export type StravaRuntimeEnv = {
  DB?: D1Database;
  STRAVA_CLIENT_ID?: string;
  STRAVA_CLIENT_SECRET?: string;
  STRAVA_OAUTH_STATE?: string;
};

export type StoredStravaConnection = {
  athlete_id: number;
  athlete_name: string;
  access_token: string;
  refresh_token: string;
  expires_at: number;
  scope: string;
};

export function getStravaRuntimeEnv(): StravaRuntimeEnv {
  return env as unknown as StravaRuntimeEnv;
}

export async function ensureStravaSchema(db: D1Database): Promise<void> {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS strava_connection (
      id INTEGER PRIMARY KEY,
      athlete_id INTEGER NOT NULL,
      athlete_name TEXT NOT NULL,
      access_token TEXT NOT NULL,
      refresh_token TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      scope TEXT NOT NULL,
      connected_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS strava_dashboard_cache (
      id INTEGER PRIMARY KEY,
      payload TEXT NOT NULL,
      updated_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    )`),
  ]);
}

export async function getStravaConnection(db: D1Database): Promise<StoredStravaConnection | null> {
  return db
    .prepare(`SELECT athlete_id, athlete_name, access_token, refresh_token, expires_at, scope
      FROM strava_connection WHERE id = 1`)
    .first<StoredStravaConnection>();
}

export async function saveStravaConnection(
  db: D1Database,
  connection: StoredStravaConnection,
): Promise<void> {
  const now = Math.floor(Date.now() / 1000);
  await db
    .prepare(`INSERT INTO strava_connection
      (id, athlete_id, athlete_name, access_token, refresh_token, expires_at, scope, connected_at, updated_at)
      VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        athlete_id = excluded.athlete_id,
        athlete_name = excluded.athlete_name,
        access_token = excluded.access_token,
        refresh_token = excluded.refresh_token,
        expires_at = excluded.expires_at,
        scope = excluded.scope,
        updated_at = excluded.updated_at`)
    .bind(
      connection.athlete_id,
      connection.athlete_name,
      connection.access_token,
      connection.refresh_token,
      connection.expires_at,
      connection.scope,
      now,
      now,
    )
    .run();
}

export async function refreshStravaAccessToken(
  db: D1Database,
  connection: StoredStravaConnection,
): Promise<StoredStravaConnection> {
  const runtime = getStravaRuntimeEnv();
  if (!runtime.STRAVA_CLIENT_ID || !runtime.STRAVA_CLIENT_SECRET) {
    throw new Error("Strava credentials are not configured.");
  }

  const response = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: runtime.STRAVA_CLIENT_ID,
      client_secret: runtime.STRAVA_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: connection.refresh_token,
    }),
  });

  if (!response.ok) throw new Error(`Strava token refresh failed (${response.status}).`);

  const token = (await response.json()) as {
    access_token: string;
    refresh_token: string;
    expires_at: number;
  };
  const refreshed = {
    ...connection,
    access_token: token.access_token,
    refresh_token: token.refresh_token,
    expires_at: token.expires_at,
  };
  await saveStravaConnection(db, refreshed);
  return refreshed;
}

export function stravaJson(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");
  headers.set("x-content-type-options", "nosniff");
  return new Response(JSON.stringify(data), { ...init, headers });
}

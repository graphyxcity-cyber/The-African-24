import {
  ensureStravaSchema,
  getStravaConnection,
  getStravaRuntimeEnv,
  refreshStravaAccessToken,
  stravaJson,
} from "../../../../db/strava";

export const dynamic = "force-dynamic";

const DASHBOARD_CACHE_ID = 2;

type StravaActivity = {
  id: number;
  name: string;
  distance: number;
  moving_time: number;
  total_elevation_gain: number;
  sport_type: string;
  start_date: string;
};

type DashboardPayload = {
  connected: true;
  athleteName: string;
  updatedAt: string;
  stats: Array<{ label: string; value: string; unit: string }>;
  recentActivities: Array<{ id: number; name: string; date: string; distance: string }>;
};

const disconnected = {
  connected: false as const,
  athleteName: null,
  updatedAt: null,
  stats: [
    { label: "Weekly distance", value: "-", unit: "KM" },
    { label: "Longest this week", value: "-", unit: "KM" },
    { label: "Weekly time", value: "-", unit: "" },
    { label: "Average pace", value: "-", unit: "/KM" },
    { label: "Elevation gain", value: "-", unit: "M" },
  ],
  recentActivities: [],
};

function mondayEpochSeconds(): number {
  const now = new Date();
  const day = now.getUTCDay();
  const distanceFromMonday = day === 0 ? 6 : day - 1;
  const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  monday.setUTCDate(monday.getUTCDate() - distanceFromMonday);
  return Math.floor(monday.getTime() / 1000);
}

function formatPace(secondsPerKm: number): string {
  if (!Number.isFinite(secondsPerKm) || secondsPerKm <= 0) return "-";
  const minutes = Math.floor(secondsPerKm / 60);
  const seconds = Math.round(secondsPerKm % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function createPayload(athleteName: string, activities: StravaActivity[]): DashboardPayload {
  const runs = activities.filter((activity) => activity.sport_type.toLowerCase().includes("run"));
  const totalDistance = runs.reduce((sum, activity) => sum + activity.distance, 0);
  const totalTime = runs.reduce((sum, activity) => sum + activity.moving_time, 0);
  const longestDistance = runs.reduce((longest, activity) => Math.max(longest, activity.distance), 0);
  const elevation = runs.reduce((sum, activity) => sum + activity.total_elevation_gain, 0);
  const updatedAt = new Date().toISOString();

  return {
    connected: true,
    athleteName,
    updatedAt,
    stats: [
      { label: "Weekly distance", value: (totalDistance / 1000).toFixed(1), unit: "KM" },
      { label: "Longest this week", value: (longestDistance / 1000).toFixed(1), unit: "KM" },
      { label: "Weekly time", value: formatDuration(totalTime), unit: "" },
      { label: "Average pace", value: formatPace(totalDistance ? totalTime / (totalDistance / 1000) : 0), unit: "/KM" },
      { label: "Elevation gain", value: Math.round(elevation).toLocaleString("en-ZA"), unit: "M" },
    ],
    recentActivities: runs.slice(0, 3).map((activity) => ({
      id: activity.id,
      name: activity.name,
      date: activity.start_date,
      distance: `${(activity.distance / 1000).toFixed(1)} km`,
    })),
  };
}

export async function GET(): Promise<Response> {
  const runtime = getStravaRuntimeEnv();
  if (!runtime.DB) return stravaJson(disconnected);

  try {
    await ensureStravaSchema(runtime.DB);
    const cached = await runtime.DB
      .prepare("SELECT payload, expires_at FROM strava_dashboard_cache WHERE id = ?")
      .bind(DASHBOARD_CACHE_ID)
      .first<{ payload: string; expires_at: number }>();
    const now = Math.floor(Date.now() / 1000);
    if (cached && cached.expires_at > now) {
      return stravaJson(JSON.parse(cached.payload));
    }

    let connection = await getStravaConnection(runtime.DB);
    if (!connection) return stravaJson(disconnected);
    if (connection.expires_at <= now + 90) {
      connection = await refreshStravaAccessToken(runtime.DB, connection);
    }

    const activitiesUrl = new URL("https://www.strava.com/api/v3/athlete/activities");
    activitiesUrl.searchParams.set("after", mondayEpochSeconds().toString());
    activitiesUrl.searchParams.set("page", "1");
    activitiesUrl.searchParams.set("per_page", "100");
    const activitiesResponse = await fetch(activitiesUrl, {
      headers: { authorization: `Bearer ${connection.access_token}` },
    });
    if (!activitiesResponse.ok) {
      throw new Error(`Strava activities request failed (${activitiesResponse.status}).`);
    }

    const activities = (await activitiesResponse.json()) as StravaActivity[];
    const payload = createPayload(connection.athlete_name, activities);
    await runtime.DB
      .prepare(`INSERT INTO strava_dashboard_cache (id, payload, updated_at, expires_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET payload = excluded.payload,
          updated_at = excluded.updated_at, expires_at = excluded.expires_at`)
      .bind(DASHBOARD_CACHE_ID, JSON.stringify(payload), now, now + 900)
      .run();

    return stravaJson(payload);
  } catch (error) {
    console.error("Strava dashboard error", error);
    return stravaJson({ ...disconnected, temporarilyUnavailable: true });
  }
}

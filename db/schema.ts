import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const stravaConnection = sqliteTable("strava_connection", {
  id: integer("id").primaryKey(),
  athleteId: integer("athlete_id").notNull(),
  athleteName: text("athlete_name").notNull(),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token").notNull(),
  expiresAt: integer("expires_at").notNull(),
  scope: text("scope").notNull(),
  connectedAt: integer("connected_at").notNull(),
  updatedAt: integer("updated_at").notNull(),
});

export const stravaDashboardCache = sqliteTable("strava_dashboard_cache", {
  id: integer("id").primaryKey(),
  payload: text("payload").notNull(),
  updatedAt: integer("updated_at").notNull(),
  expiresAt: integer("expires_at").notNull(),
});

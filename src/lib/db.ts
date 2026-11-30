import "server-only";
import { neon } from "@neondatabase/serverless";

/**
 * Neon Postgres client. Returns null when DATABASE_URL is not set,
 * so callers can fall back to sample data during local work.
 *
 * Usage (tagged template, values are safely parameterised):
 *   const rows = await sql`select * from packages where slug = ${slug}`;
 */
export const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

export const hasDatabase = sql !== null;

import "server-only";
import { Pool } from "pg";

const globalForDatabase = globalThis as typeof globalThis & {
  preregistrationPool?: Pool;
};

// Connect lazily: builds and pages that do not save data need no database access.
// Reuse the pool across requests and development hot reloads.
export function getDatabase(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to save pre-registrations");
  }

  if (!globalForDatabase.preregistrationPool) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      statement_timeout: 10_000,
    });
    // Idle connections can fail independently of an active query.
    pool.on("error", () => console.error("PostgreSQL idle connection failed"));
    globalForDatabase.preregistrationPool = pool;
  }

  return globalForDatabase.preregistrationPool;
}

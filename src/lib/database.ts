import "server-only";
import { Client, type QueryResult, type QueryResultRow } from "pg";
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface HyperdriveBinding {
  connectionString: string;
}

interface CloudflareEnvWithHyperdrive {
  HYPERDRIVE?: HyperdriveBinding;
  DATABASE_URL?: string;
}

/**
 * Resolves the PostgreSQL connection string.
 * Supports Cloudflare Hyperdrive bindings, Cloudflare environment secrets,
 * and standard process.env (for local development or Node.js runtimes).
 */
export async function getConnectionString(): Promise<string> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const cfEnv = env as unknown as CloudflareEnvWithHyperdrive;
    if (cfEnv?.HYPERDRIVE?.connectionString) {
      return cfEnv.HYPERDRIVE.connectionString;
    }
    if (cfEnv?.DATABASE_URL) {
      return cfEnv.DATABASE_URL;
    }
  } catch {
    // getCloudflareContext throws when executing outside Cloudflare Workers context.
  }

  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  throw new Error(
    "DATABASE_URL or HYPERDRIVE binding is required to save pre-registrations",
  );
}

/**
 * Executes a parameterized SQL query using a request-scoped PostgreSQL client.
 * In Cloudflare Workers, using an ephemeral client with clean teardown
 * avoids socket leaks and integrates seamlessly with Cloudflare Hyperdrive pooling.
 */
export async function queryDatabase<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  const connectionString = await getConnectionString();
  const client = new Client({
    connectionString,
    connectionTimeoutMillis: 10_000,
    statement_timeout: 10_000,
  });

  await client.connect();
  try {
    return await client.query<T>(text, params);
  } finally {
    await client.end().catch((err) => {
      console.error("Error closing PostgreSQL connection:", err);
    });
  }
}

/**
 * Backward-compatible helper returning a query runner.
 */
export function getDatabase() {
  return {
    query: <T extends QueryResultRow = QueryResultRow>(
      text: string,
      params: unknown[] = [],
    ) => queryDatabase<T>(text, params),
  };
}

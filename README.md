# Makeathon 9.0

MLSC TIET's Makeathon website, built with Next.js, React, Tailwind CSS and PostgreSQL. Pre-registration uses the `pg` driver with parameterized SQL. School search runs in a Next.js route handler.

## Local setup

Requires Node.js 22+ (for the Next.js server), Bun 1.3.11+ (package manager), PostgreSQL and the `psql` CLI.

```sh
bun install --frozen-lockfile
cp .env.example .env.local
```

Set `DATABASE_URL` in `.env.local` to your PostgreSQL connection string. This is a server-only secret; do not commit it. Next.js loads `.env.local` automatically. Use the database provider's TLS configuration for remote connections, for example `?sslmode=verify-full` with a trusted server certificate. For a private certificate authority, supply its CA using the driver's `sslrootcert` connection option.

Initialize the database once, using the same connection string with `psql`:

```sh
psql "postgresql://USER:PASSWORD@HOST:PORT/DATABASE" -v ON_ERROR_STOP=1 -f db/001_preregistrations.sql
bun run dev
```

The SQL creates only the `makeathon9` schema and its `preregistrations` table. It is safe to rerun and does not modify other applications' tables. Open <http://localhost:3000>.

## Production handoff

Set these environment variables in the hosting platform:

| Variable | When needed | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Runtime, server only | PostgreSQL connection string, including provider TLS options |
| `NEXT_PUBLIC_SITE_URL` | Build time | Final public HTTPS URL for metadata and share previews |
| `NEXT_PUBLIC_DEVFOLIO_SLUG` | Build time | Devfolio hackathon slug; defaults to `makeathon-9` |

Run the SQL setup against the production database before accepting registrations. Then:

```sh
bun install --frozen-lockfile
bun run build
bun run start
```

`next start` runs on port 3000 by default; set `PORT` to override it. The build does not require a database connection. Each server process uses a pool of at most five connections, so size the database connection limit for the number of application instances.

## Cloudflare Workers deployment

This project is configured and optimized for Cloudflare Workers using OpenNext (`@opennextjs/cloudflare`) and `wrangler`.

### Commands

| Command | Purpose |
| --- | --- |
| `bun run build:worker` | Builds Next.js and packages the Cloudflare Worker bundle into `.open-next/` |
| `bun run preview` | Builds and runs the worker in local `workerd` runtime via Wrangler |
| `bun run deploy` | Builds and deploys the worker to Cloudflare Workers |
| `bun run cf-typegen` | Generates TypeScript definitions from `wrangler.jsonc` into `cloudflare-env.d.ts` |

### Database configuration on Cloudflare

The PostgreSQL connector in `src/lib/database.ts` is optimized for Cloudflare Workers isolates:
- **Direct connection:** Supply `DATABASE_URL` via Cloudflare Worker secrets (`bun x wrangler secret put DATABASE_URL`). The worker connects over TCP using the `nodejs_compat` compatibility flag.
- **Hyperdrive (recommended):** For global connection pooling and edge acceleration, bind your Hyperdrive configuration in `wrangler.jsonc`:
  ```jsonc
  "hyperdrive": [
    {
      "binding": "HYPERDRIVE",
      "id": "<your-hyperdrive-id>"
    }
  ]
  ```
  The database utility automatically uses `env.HYPERDRIVE.connectionString` when bound, and uses request-scoped clients with clean connection teardown to avoid connection leaks across worker instances.
- **Local preview:** Create `.dev.vars` (see `.dev.vars.example`) with your `DATABASE_URL` for `bun run preview`.

## Checks

```sh
bun run lint
bun run build
bun run build:worker
```

- Required fields and MLH consent are validated on the server.
- Submissions save to `makeathon9.preregistrations`; submitting the same normalized email updates the existing entry, preserving `created_at` and refreshing `updated_at`.
- Missing database configuration or failed writes show an error instead of reporting success. There is no local-file or webhook fallback.
- This app stores pre-registrations; it does not send notification emails itself.

Event details live in `src/config/event.ts`. Devfolio must enable the button for the final website URL in the hackathon settings.

## Checks

```sh
bun run lint
bun run build
```

## Sponsorship content

The sponsors page invites enquiries at `msc@thapar.edu`. Audience figures, community links and past speakers are maintained in `src/config/sponsors.ts`.

## Travel services

`src/config/travel-services.ts` contains selected regular train services and verified PRTC route links for the travel planner. These are manually checked schedules, not live availability. Train entries show departure days at the listed boarding station (the Humsafar boards Delhi/Ambala on Saturday after leaving its origin on Friday). Recheck the linked ixigo schedules and official PRTC pages before changing `travelChecked` or before the event.

Bus departures are left to the operator's date-specific search. The Chandigarh route is listed in PRTC's directory but may have no online departures for a given date. No operator-specific Ambala bus timetable was verified, so the page says to enquire locally and offers published train alternatives. Chandigarh Airport bus guidance explicitly includes a transfer to the city bus stand.

`railway.json` contains the current Railway build and start settings; `.railwayignore` excludes local credentials and build artifacts from uploads.

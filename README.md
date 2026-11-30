# Makeathon 9.0

MLSC TIET's Makeathon website, built with Next.js, React and Tailwind CSS. The site is static content: applications are taken on Devfolio, and the site links there. It has no database and no forms.

## Local setup

Requires Node.js 22+ (for the Next.js server) and Bun 1.3.11+ (package manager).

```sh
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

Open <http://localhost:3000>.

## Production handoff

Set these environment variables in the hosting platform:

| Variable | When needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Build time | Final public HTTPS URL for metadata and share previews; defaults to `https://makeathon9.mlsctiet.com` |
| `NEXT_PUBLIC_DEVFOLIO_SLUG` | Build time | Devfolio hackathon slug; defaults to `makeathon-9` |

```sh
bun install --frozen-lockfile
bun run build
bun run start
```

`next start` runs on port 3000 by default; set `PORT` to override it.

## Cloudflare Workers deployment

This project is configured and optimized for Cloudflare Workers using OpenNext (`@opennextjs/cloudflare`) and `wrangler`.

### Commands

| Command | Purpose |
| --- | --- |
| `bun run build:worker` | Builds Next.js and packages the Cloudflare Worker bundle into `.open-next/` |
| `bun run preview` | Builds and runs the worker in local `workerd` runtime via Wrangler |
| `bun run deploy` | Builds and deploys the worker to Cloudflare Workers |
| `bun run cf-typegen` | Generates TypeScript definitions from `wrangler.jsonc` into `cloudflare-env.d.ts` |

### Old pre-registration data

Pre-registration ran until applications opened on 1 December 2026 and has been removed from the site. The entries it collected are still in the Cloudflare D1 database bound as `DB` in `wrangler.jsonc` (table `preregistrations`); `db/` and `migrations/` keep the table definitions. The site no longer reads or writes that database.

## Checks

```sh
bun run lint
bun run build
bun run build:worker
```

Event details live in `src/config/event.ts`. The apply buttons link to the Devfolio page set by `NEXT_PUBLIC_DEVFOLIO_SLUG`.

## Sponsorship content

The sponsors page invites enquiries at `msc@thapar.edu`. Audience figures, community links and past speakers are maintained in `src/config/sponsors.ts`.

## Travel services

`src/config/travel-services.ts` contains selected regular train services and verified PRTC route links for the travel planner. These are manually checked schedules, not live availability. Train entries show departure days at the listed boarding station (the Humsafar boards Delhi/Ambala on Saturday after leaving its origin on Friday). Recheck the linked ixigo schedules and official PRTC pages before changing `travelChecked` or before the event.

Bus departures are left to the operator's date-specific search. The Chandigarh route is listed in PRTC's directory but may have no online departures for a given date. No operator-specific Ambala bus timetable was verified, so the page says to enquire locally and offers published train alternatives. Chandigarh Airport bus guidance explicitly includes a transfer to the city bus stand.

`railway.json` contains the current Railway build and start settings; `.railwayignore` excludes local credentials and build artifacts from uploads.

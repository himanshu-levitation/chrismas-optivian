# Website v3: release plan

Status: **deployed to production on 14 November 2026** at the founder's instruction (`optivian.cloud` and `www.optivian.cloud`). The items under "Before deploying" were not all resolved first and remain open on the live site, apart from the price placeholders, which were replaced with an "Ask us for current pricing" link, and the KV namespace, which was created.

The previous site (v2) is preserved, untouched, in `Archive/Website v2/` (app, components, lib, public, scripts, and the HTML design drafts).

## What is in the build

37 indexable pages, statically exported to `out/`.

| Section | Pages |
| --- | --- |
| Home | `/` |
| Platform | `/platform/` and one page per service: compute, database, cache, queue, storage, monitoring |
| Pricing | `/pricing/` |
| Deploy guides | `/deploy/` and nextjs, node, python, dockerfile, docker-compose, static-site, claude-code |
| Compare | `/compare/` and vercel, railway, render, heroku |
| Resources | `/docs/`, `/templates/`, `/changelog/`, `/blog/` and three posts, `/security/` |
| Company | `/about/`, `/contact/` |
| Legal | `/terms/`, `/privacy/`, `/acceptable-use/`, `/dpa/`, `/sla/` (text unchanged from v2) |
| Utility | 404 page, `sitemap.xml`, `robots.txt`, `llms.txt`, `/changelog/feed.xml`, `/blog/feed.xml`, `og.png` |

Removed from v2, with 301 redirects in `public/_redirects`: `/agents/`, `/infrastructure/`, `/blog/weekly-performance-brief/`. They contradicted ADR 0062 (AI operations and infrastructure topology are not marketed).

## How it is put together

- Content lives in data files, pages are templates: `lib/services.ts`, `lib/guides.ts`, `lib/compare.ts`, `lib/content.ts`. Adding a guide or a comparison is one entry; the page, sitemap entry, footer link and cross-links follow.
- Design system: `app/globals.css` (base, ported from the approved design) and `app/site.css` (inner pages). Shared components in `components/`.
- SEO: unique title and description per page, canonical URLs, Open Graph and Twitter cards, and JSON-LD (Organization, WebSite, SoftwareApplication, BreadcrumbList, FAQPage, HowTo, BlogPosting).
- Internal linking: every page ends with onward links; the footer links every section; service pages link to guides and guides link back.

## Checks

```
pnpm verify           # typecheck, lint, build, site audit
pnpm verify:release   # the same, and fails while any [NEEDS FACT] marker remains
```

`scripts/audit-site.mjs` reads the built site and fails on: a broken internal link or asset, a missing `#anchor`, a page without a title, description, canonical or exactly one `<h1>`, duplicate titles or descriptions, a page missing from the sitemap, and any page nothing links to.

Last run: 37 pages, 37 sitemap entries, no problems. External links were checked by hand and all respond.

## Before deploying: decisions and facts needed

These block the release. Each one is a fact only the founder can supply or a call only the founder can make.

1. **Prices.** Resolved 15 November 2026: `/pricing/` shows Hobby $5, Pro $20 and Business $50 a month in USD, each including usage worth its price, and a usage-rate table (`RATES` in `lib/content.ts`) converted from the founder's per-minute price list to 30-day-month and per-GB figures. The AI copilot rate is deliberately not published. Update `RATES` whenever the price list changes.
2. **Egress.** Resolved 15 November 2026: egress is billed. Every "egress not billed" claim was removed, and the comparison row now reads "Billed per GB at a published rate".
3. **Trial.** `/pricing/` says every account starts with a one-month trial. Confirm that is still true.
4. **Call to action during closed beta.** Every button says "Deploy your first app" and goes to signup, which is waitlisted, and deploys are gated per organization (ADR 0056). Decide whether the label should say so. It is one constant: `SITE.cta` in `lib/site.ts`.
5. **Comparison rows.** The rows in `lib/compare.ts` were gathered from each competitor's own pages on 12 November 2026 by an automated research pass and not re-read by a person. Read each source link once before publishing, and update `CHECKED`. Rows that could not be confirmed were left out.
6. **Changelog.** Entries were written from platform commits (June to September 2026). Confirm each is live for customers, not only merged.
7. **Closing line.** "Ship faster. On one secure cloud." is the founder's choice; it does not pass the content guidelines' swap test. Kept as requested.
8. **Servers and domain registration** exist in the dashboard but are outside the six services in the positioning, so the site does not sell them. Say if they should have pages.
9. **Project screenshot.** The dashboard view on the home page is an illustration, labelled as such. Replace with a real screenshot when one is available.
10. **Social accounts.** None are linked, because none are known.

## The footer game and its shared best score

The footer's pixel field is a small game: packets drift across it, the mark catches them, and a visitor who points at it takes over. Every 10 catches is a level; 5 misses end a run.

The best score is shared by all visitors. It is the site's only server code: `worker/index.ts`, a Worker route at `/api/leaderboard` backed by one KV namespace. Pages are still served as static files.

Before the first deploy:

11. **Create the KV namespace** and paste its id into `wrangler.jsonc` in place of `REPLACE_WITH_KV_NAMESPACE_ID`: `wrangler kv namespace create LEADERBOARD`. The deploy fails until this is done.
12. **Privacy policy.** The board collects and publishes a name and a LinkedIn profile link. `/privacy/` does not mention this yet. The legal text was left untouched; it needs a line added by whoever owns it.
13. **Moderation.** Nothing reviews a name before it appears, and anyone can enter someone else's name and profile. To remove an entry: `wrangler kv key delete top --binding LEADERBOARD` clears the board. Decide whether that is acceptable or whether entries should be held for approval.
14. **Scores can be faked.** The score is reported by the browser. The Worker rejects impossible scores and limits each address to one submission a minute, which stops casual abuse and not a determined person.

Local preview with the API: `pnpm preview` (runs `wrangler dev`). A plain static server has no API, so there the game falls back to a best score kept in that browser and labels it "Best on this device".

## Deploy steps (when the list above is clear)

1. `pnpm verify:release` passes.
2. `pnpm preview` and click through on a phone and a laptop.
3. `pnpm deploy` (builds and runs `wrangler deploy`).
4. Check `https://optivian.cloud/`, `/sitemap.xml`, `/robots.txt`, and that `/agents/` redirects.
5. Submit the sitemap in Search Console and request indexing for the home, platform and pricing pages.

## After launch

- Add a guide per stack that shows up in search queries (Rails, Laravel, Go, Spring).
- One changelog entry per shipped change, weekly.
- Flip a service badge in `lib/services.ts` only when the service status changes.
- Re-verify the comparison rows on a schedule.

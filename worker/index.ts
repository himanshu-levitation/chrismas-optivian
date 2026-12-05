/**
 * The marketing site's only server code: a shared best score for the footer game.
 *
 *   GET  /api/leaderboard  -> { best: { name, linkedin, score } | null }
 *   POST /api/leaderboard  { name, linkedin?, score, ms } -> { saved, best }
 *
 * Everything else is served straight from the static export (wrangler.jsonc
 * routes only /api/* through this Worker).
 *
 * What this can and cannot do:
 *  - The score is reported by the browser, so a determined person can fake one.
 *    The checks below (bounds, a plausible catch rate, one submission a minute
 *    per address) stop casual abuse, not a motivated cheat.
 *  - A name and a LinkedIn link are personal data that this publishes. Only a
 *    linkedin.com/in/ profile URL is accepted, so the link cannot point anywhere else.
 *  - To remove an entry: `wrangler kv key delete --binding LEADERBOARD top`
 *    (clears the board) or edit the JSON value with `wrangler kv key put`.
 */
type KV = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
};
type Env = { LEADERBOARD: KV; ASSETS: { fetch(request: Request): Promise<Response> } };
type Entry = { name: string; linkedin: string | null; score: number; at: string };

const KEY = "top";
const KEEP = 5;
const NAME = /^[\p{L}\p{N}][\p{L}\p{N} .'-]{1,23}$/u;
const LINKEDIN = /^https:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]{3,100}\/?$/;

const json = (body: unknown, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache, "X-Content-Type-Options": "nosniff" } });

async function readTop(env: Env): Promise<Entry[]> {
  try {
    const parsed: unknown = JSON.parse((await env.LEADERBOARD.get(KEY)) ?? "[]");
    return Array.isArray(parsed) ? (parsed as Entry[]) : [];
  } catch {
    return [];
  }
}
const publicBest = (top: Entry[]) => (top[0] ? { name: top[0].name, linkedin: top[0].linkedin, score: top[0].score } : null);

async function sha(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function submit(request: Request, env: Env): Promise<Response> {
  const raw = await request.text();
  if (raw.length > 1024) return json({ error: "Too large." }, 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ error: "Send JSON." }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const link = typeof body.linkedin === "string" ? body.linkedin.trim() : "";
  const score = body.score;
  const ms = body.ms;
  if (!NAME.test(name)) return json({ error: "Use 2 to 24 letters, numbers or spaces for the name." }, 400);
  if (link && !LINKEDIN.test(link)) return json({ error: "Use a link like https://www.linkedin.com/in/your-name" }, 400);
  if (typeof score !== "number" || !Number.isInteger(score) || score < 1 || score > 5000) return json({ error: "That score is not valid." }, 400);
  // A run cannot catch faster than a few packets a second.
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0 || ms > 2 * 60 * 60 * 1000 || score > Math.floor(ms / 250) + 5) return json({ error: "That score is not valid." }, 400);

  // One submission a minute per address. Only a hash is kept, and only for that minute.
  const who = await sha(`${request.headers.get("cf-connecting-ip") ?? "local"}:${new Date().toISOString().slice(0, 10)}`);
  if (await env.LEADERBOARD.get(`rl:${who}`)) return json({ error: "One score a minute. Try again shortly." }, 429);
  await env.LEADERBOARD.put(`rl:${who}`, "1", { expirationTtl: 60 });

  const top = await readTop(env);
  if (score <= (top[0]?.score ?? 0)) return json({ saved: false, best: publicBest(top) });
  const next = [{ name, linkedin: link || null, score, at: new Date().toISOString() }, ...top].sort((a, b) => b.score - a.score).slice(0, KEEP);
  await env.LEADERBOARD.put(KEY, JSON.stringify(next));
  return json({ saved: true, best: publicBest(next) });
}

/**
 * First-party analytics ingestion (platform ADR 0072): /ingest/* is relayed to
 * PostHog's EU ingestion so ad-blockers don't drop it. The visitor's address is
 * forwarded for the country lookup. Cookies are stripped both ways.
 */
async function ingest(request: Request, url: URL): Promise<Response> {
  const path = url.pathname.slice("/ingest".length) || "/";
  const upstream = path.startsWith("/static/") || path.startsWith("/array/") ? "eu-assets.i.posthog.com" : "eu.i.posthog.com";
  // The host is fixed and the path is only ever assigned as a path: resolving
  // `path` against a base would let `/ingest//evil.example/x` (a
  // protocol-relative URL) pick the host and turn this into an open proxy.
  const target = new URL(`https://${upstream}`);
  target.pathname = path;
  target.search = url.search;
  if (target.hostname !== upstream) return new Response("Bad request.", { status: 400 });
  const headers = new Headers(request.headers);
  headers.delete("cookie");
  headers.set("host", upstream);
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) headers.set("x-forwarded-for", ip);
  const res = await fetch(target.toString(), {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? null : request.body,
    redirect: "manual",
  });
  const out = new Response(res.body, res);
  out.headers.delete("set-cookie");
  return out;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    if (pathname === "/ingest" || pathname.startsWith("/ingest/")) return ingest(request, url);
    if (pathname === "/api/leaderboard" || pathname === "/api/leaderboard/") {
      if (request.method === "GET") return json({ best: publicBest(await readTop(env)) }, 200, "public, max-age=15");
      if (request.method === "POST") return submit(request, env);
      return json({ error: "Method not allowed." }, 405);
    }
    if (pathname.startsWith("/api/")) return json({ error: "Not found." }, 404);
    return env.ASSETS.fetch(request);
  },
};

export default worker;

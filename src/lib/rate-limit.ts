/* Limits how often one visitor can use a form or the chat.
   Counts are kept in the free Upstash Redis database, so every server sees the same count.
   If Redis isn't set up or doesn't answer, it falls back to counting in memory. */

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const memory = new Map<string, number[]>();

function inMemory(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (memory.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  memory.set(key, recent);
  return recent.length > max;
}

// The visitor's address as Vercel reports it
export function visitorIp(req: Request) {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

// true = this visitor has gone over the limit
export async function tooMany(name: string, ip: string, max: number, windowMs: number) {
  const slot = Math.floor(Date.now() / windowMs);
  const key = `rl:${name}:${ip}:${slot}`;
  if (!URL_ || !TOKEN) return inMemory(key, max, windowMs);
  try {
    const res = await fetch(`${URL_}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, String(windowMs)],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) throw new Error(String(res.status));
    const [first] = (await res.json()) as { result: number }[];
    return first.result > max;
  } catch {
    return inMemory(key, max, windowMs);
  }
}

// Forms and chat only accept requests sent from this site (stops other sites posting to them)
export function fromOtherSite(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  if (origin === "https://solodevx.vercel.app" || /^http:\/\/localhost:\d+$/.test(origin))
    return false;
  // Vercel preview links for this project
  return !/^https:\/\/solo-?devx[a-z0-9-]*\.vercel\.app$/.test(origin);
}
/* The Spotify card: the playlist's songs, and the last song any visitor played.
   Memory: a free Upstash Redis database connected in Vercel (Storage tab). */

type Track = {
  uri: string;
  title: string;
  artist: string;
  art: string;
  url: string;
  duration: number;
};
type Song = { uri: string; title: string; artist: string; duration: number };

const PLAYLIST = "4VVW8Esf378aOj7rFgtLhX";
const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "studio:last-played";
const TRACK = /^spotify:track:([A-Za-z0-9]{22})$/;

async function redis(cmd: string[]) {
  const res = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  return ((await res.json()) as { result: string | null }).result;
}

async function info(uri: string, list?: Song[]): Promise<Track | null> {
  const id = uri.match(TRACK)?.[1];
  if (!id) return null;
  const url = `https://open.spotify.com/track/${id}`;
  const o = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`, {
    next: { revalidate: 86400 },
  });
  if (!o.ok) return null;
  const d = (await o.json()) as { title?: string; thumbnail_url?: string };
  const s = (list ?? (await songs())).find((x) => x.uri === uri);
  return {
    uri,
    title: s?.title || d.title || "",
    artist: s?.artist ?? "",
    art: d.thumbnail_url ?? "",
    url,
    duration: s?.duration ?? 0,
  };
}

// The song list, read from Spotify's public player page for the playlist
async function songs(): Promise<Song[]> {
  try {
    const res = await fetch(`https://open.spotify.com/embed/playlist/${PLAYLIST}`, {
      next: { revalidate: 3600 },
    });
    const html = await res.text();
    const json = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    const out: Song[] = [];
    const walk = (v: unknown) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (!v || typeof v !== "object") return;
      const o = v as Record<string, unknown>;
      if (typeof o.uri === "string" && TRACK.test(o.uri) && typeof o.title === "string") {
        if (!out.some((x) => x.uri === o.uri))
          out.push({
            uri: o.uri,
            title: o.title,
            artist: typeof o.subtitle === "string" ? o.subtitle : "",
            duration: typeof o.duration === "number" ? o.duration : 0,
          });
        return;
      }
      Object.values(o).forEach(walk);
    };
    if (json) walk(JSON.parse(json));
    if (!out.length)
      for (const u of new Set(html.match(/spotify:track:[A-Za-z0-9]{22}/g) ?? []))
        out.push({ uri: u, title: "", artist: "", duration: 0 });
    return out;
  } catch {
    return [];
  }
}

export async function GET(req: Request) {
  const uri = new URL(req.url).searchParams.get("uri");
  if (uri) return Response.json({ track: await info(uri) });
  const list = await songs();
  let track: Track | null = null;
  if (URL_ && TOKEN) {
    const raw = await redis(["GET", KEY]).catch(() => null);
    if (raw) track = JSON.parse(raw) as Track;
  }
  if (!track && list[0]) track = await info(list[0].uri, list);
  return Response.json({ track, list }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const { uri } = (await req.json().catch(() => ({}))) as { uri?: string };
  const track = uri ? await info(uri) : null;
  if (!track) return Response.json({ error: "bad uri" }, { status: 400 });
  if (URL_ && TOKEN) await redis(["SET", KEY, JSON.stringify(track)]).catch(() => null);
  return Response.json({ track });
}
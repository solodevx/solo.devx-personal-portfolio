"use client";

import { useEffect, useRef, useState } from "react";
import { FaBackwardStep, FaForwardStep, FaPause, FaPlay, FaSpotify } from "react-icons/fa6";
import { Alien, glyph } from "../alien";
import { games, languages, SPOTIFY_PLAYLIST } from "../data";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

// Fried Liver Attack: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const MOVES = "e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 g5f7 e8f7 d1f3 f7e6 b1c3"
  .split(" ")
  .map((m) => [m.slice(0, 2), m.slice(2)]);
const PIECE: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const boardFrom = (fen: string) =>
  fen.split("/").map((row) => row.replace(/\d/g, (d) => ".".repeat(+d)).split(""));
const sq = (s: string) => [8 - +s[1], s.charCodeAt(0) - 97];

function Chess() {
  const [ply, setPly] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPly((p) => (p + 1) % (MOVES.length + 4)), 1100);
    return () => clearInterval(id);
  }, []);
  const n = Math.min(ply, MOVES.length);
  const b = boardFrom(START);
  MOVES.slice(0, n).forEach(([f, t]) => {
    const [fr, fc] = sq(f),
      [tr, tc] = sq(t);
    b[tr][tc] = b[fr][fc];
    b[fr][fc] = ".";
  });
  const last = n > 0 ? MOVES[n - 1].map(sq) : [];
  return (
    <div className="board" aria-label="Fried Liver Attack">
      {b.flatMap((row, r) =>
        row.map((p, c) => {
          const hl = last.some(([lr, lc]) => lr === r && lc === c);
          return (
            <span key={`${r}${c}`} className={`${(r + c) % 2 ? "dk" : "lt"} ${hl ? "hl" : ""}`}>
              {p !== "." && (
                <i className={p === p.toUpperCase() ? "w" : "b"}>
                  {PIECE[p.toLowerCase()] + "\uFE0E"}
                </i>
              )}
            </span>
          );
        })
      )}
    </div>
  );
}

const GREETINGS = [
  "Hello",
  "Ẹ n lẹ",
  "Ndewo",
  "Hola",
  "Ciao",
  "你好",
  "こんにちは",
  "안녕하세요",
  "Привет",
  "Bonjour",
  "Olá",
  "Sawubona",
  "Habari",
  "Γειά",
  "Salve",
  "Mae govannen",
  "Rytsas",
];

type Track = {
  uri: string;
  title: string;
  artist: string;
  art: string;
  url: string;
  duration: number;
};
type Song = { uri: string; title: string; artist: string; duration: number };
type PlayData = { playingURI?: string; position?: number; duration?: number; isPaused?: boolean };
type Controller = {
  addListener: (ev: string, cb: (e: { data: PlayData }) => void) => void;
  loadUri: (uri: string) => void;
  play: () => void;
  togglePlay: () => void;
};
type SpotifyWindow = Window & {
  onSpotifyIframeApiReady?: (api: {
    createController: (
      el: HTMLElement,
      o: { uri: string; width: string; height: number },
      cb: (c: Controller) => void
    ) => void;
  }) => void;
};

const mmss = (ms: number) => {
  const t = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

// One picture (the song playing now, or the last song anyone played here) and a small player
function Spotify() {
  const [track, setTrack] = useState<Track | null>(null);
  const [list, setList] = useState<Song[]>([]);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [paused, setPaused] = useState(true);
  const [now, setNow] = useState("");
  const host = useRef<HTMLDivElement>(null);
  const ctl = useRef<Controller | null>(null);
  const cur = useRef("");
  const wantPlay = useRef(false);

  const show = (uri: string) =>
    fetch(`/api/last-played?uri=${encodeURIComponent(uri)}`)
      .then((r) => r.json())
      .then((d: { track: Track | null }) => d.track && setTrack(d.track))
      .catch(() => {});

  useEffect(() => {
    let alive = true;
    const mount = (uri: string) => {
      const w = window as SpotifyWindow;
      w.onSpotifyIframeApiReady = (api) => {
        if (!host.current) return;
        api.createController(host.current, { uri, width: "100%", height: 80 }, (c) => {
          ctl.current = c;
          let saved = "";
          c.addListener("ready", () => {
            if (wantPlay.current) c.play();
          });
          c.addListener("playback_update", (e) => {
            const d = e.data ?? {};
            setPos(d.position ?? 0);
            if (d.duration) setDur(d.duration);
            setPaused(d.isPaused !== false);
            const u = d.playingURI;
            if (!u || !u.startsWith("spotify:track:")) return;
            if (u !== cur.current) {
              cur.current = u;
              setNow(u);
              show(u);
            }
            if (d.isPaused === false && u !== saved) {
              saved = u;
              fetch("/api/last-played", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ uri: u }),
              }).catch(() => {});
            }
          });
        });
      };
      if (!document.getElementById("spotify-iframe-api")) {
        const sc = document.createElement("script");
        sc.id = "spotify-iframe-api";
        sc.src = "https://open.spotify.com/embed/iframe-api/v1";
        sc.async = true;
        document.body.appendChild(sc);
      }
    };
    fetch("/api/last-played")
      .then((r) => r.json())
      .then((d: { track: Track | null; list: Song[] }) => {
        if (!alive) return;
        setList(d.list ?? []);
        if (d.track) {
          setTrack(d.track);
          setDur(d.track.duration);
          cur.current = d.track.uri;
          setNow(d.track.uri);
        }
        mount(d.track?.uri ?? `spotify:playlist:${SPOTIFY_PLAYLIST}`);
      })
      .catch(() => mount(`spotify:playlist:${SPOTIFY_PLAYLIST}`));
    return () => {
      alive = false;
    };
  }, []);

  const at = list.findIndex((x) => x.uri === now);
  const step = (dir: number) => {
    if (!list.length) return;
    const next = list[(at + dir + list.length) % list.length];
    cur.current = next.uri;
    setNow(next.uri);
    setPos(0);
    setDur(next.duration);
    wantPlay.current = true;
    ctl.current?.loadUri(next.uri);
    show(next.uri);
  };
  const toggle = () => {
    wantPlay.current = true;
    ctl.current?.togglePlay();
  };
  const upNext = list.length
    ? [1, 2].map((k) => list[(Math.max(at, 0) + k) % list.length]).filter((x) => x && x.uri !== now)
    : [];
  const pct = dur ? Math.min(100, (pos / dur) * 100) : 0;

  return (
    <div className="sp">
      <a
        className="sp-cover"
        href={track?.url ?? `https://open.spotify.com/playlist/${SPOTIFY_PLAYLIST}`}
        target="_blank"
        rel="noreferrer"
      >
        {track?.art ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={track.art} alt={`${track.title} cover`} />
        ) : (
          <span className="sp-ph">♪</span>
        )}
      </a>
      <div className="sp-box">
        <div className="sp-head">
          <div>
            <p className="sp-title">{track?.title || "On repeat"}</p>
            <p className="sp-artist">{track?.artist || "solo.devx playlist"}</p>
          </div>
          <a
            href={`https://open.spotify.com/playlist/${SPOTIFY_PLAYLIST}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Open on Spotify"
            className="sp-logo"
          >
            <FaSpotify />
          </a>
        </div>
        <div className="sp-bar">
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="sp-time mono">
          <span>{mmss(pos)}</span>
          <span>-{mmss(dur - pos)}</span>
        </div>
        <div className="sp-ctrl">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous song"
            disabled={!list.length}
          >
            <FaBackwardStep />
          </button>
          <button
            type="button"
            className="sp-play"
            onClick={toggle}
            aria-label={paused ? "Play" : "Pause"}
          >
            {paused ? <FaPlay /> : <FaPause />}
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next song"
            disabled={!list.length}
          >
            <FaForwardStep />
          </button>
        </div>
        {upNext.length > 0 && (
          <div className="sp-next">
            <p className="mono">UP NEXT</p>
            {upNext.map((x) => (
              <p key={x.uri}>
                <b>{x.title}</b> <span>{x.artist}</span>
              </p>
            ))}
          </div>
        )}
      </div>
      <div className="sp-engine" aria-hidden="true">
        <div ref={host} />
      </div>
    </div>
  );
}

function Translator() {
  const all = [
    ...languages.speaks.map((l) => [...l, "SPEAKS"]),
    ...languages.learning.map((l) => [...l, "LEARNING"]),
    ...languages.radar.map((l) => [...l, "ON RADAR"]),
  ];
  const [i, setI] = useState(0);
  const [word, setWord] = useState(all[0][1]);
  useEffect(() => {
    let k = 0,
      raf = 0,
      t0 = 0;
    const id = setInterval(() => {
      k = (k + 1) % all.length;
      const target = all[k][1];
      t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 700);
        setWord(
          target
            .split("")
            .map((ch, j) => (j / target.length < p ? ch : ch === " " ? " " : glyph()))
            .join("")
        );
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setI(k);
      raf = requestAnimationFrame(step);
    }, 2200);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [name, , status] = all[i];
  return (
    <div className="tr">
      <p className="tr-word">{word}</p>
      <p className="mono">
        {name.toUpperCase()} ·{" "}
        <span className={status === "ON RADAR" ? "dim" : "lit"}>{status}</span>
      </p>
      <div className="tr-bar">
        {all.map((l, j) => (
          <i
            key={l[0]}
            className={`${j === i ? "on" : ""} ${l[2] === "ON RADAR" ? "radar" : ""}`}
            title={l[0]}
          />
        ))}
      </div>
    </div>
  );
}

/* Games picture: switches between the controller and the gaming room by itself.
   Hover (or tap) shows a game I'm playing, picked at random; stay a while and it swaps to the other. */
const SCENES = ["/studio/gaming-controller.jpg", "/studio/gaming-desk.webp"];
const PLAYING = ["/studio/game-acb.webp", "/studio/game-sleeping-dogs.webp"];

function GamesPicture() {
  const [scene, setScene] = useState(0);
  const [game, setGame] = useState(-1); // -1 = not hovering
  useEffect(() => {
    const t = setInterval(
      () => {
        if (game < 0) setScene((s) => (s + 1) % SCENES.length);
        else setGame((g) => (g + 1) % PLAYING.length);
      },
      game < 0 ? 4500 : 3500
    );
    return () => clearInterval(t);
  }, [game]);
  const show = () => setGame(Math.floor(Math.random() * PLAYING.length));
  return (
    <div
      className="games-img"
      onMouseEnter={show}
      onMouseLeave={() => setGame(-1)}
      onClick={() => (game < 0 ? show() : setGame(-1))}
    >
      {SCENES.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          loading="lazy"
          decoding="async"
          key={src}
          src={src}
          alt={i === 0 ? "Purple game controller on a dark desk" : ""}
          aria-hidden={i !== 0}
          className={game < 0 && scene === i ? "on" : ""}
        />
      ))}
      {PLAYING.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          loading="lazy"
          decoding="async"
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          className={game === i ? "on" : ""}
        />
      ))}
    </div>
  );
}

export function AfterHours() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const first = setTimeout(() => setTime(fmt()), 0);
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <section id="after-hours" className="sec after" data-sec="after">
      <div className="ah-head">
        <header className="sec-head" data-rv="up">
          <p className="kick mono">08 · AFTER HOURS</p>
          <Alien as="h2" text="After hours." />
          <p className="lede">What I&apos;m up to when I&apos;m not coding.</p>
        </header>
        <div className="hud mono" data-rv="down">
          <span>LAGOS {time}</span>
          <span>
            <i className="live" /> OFF DUTY
          </span>
          <span>BOOKING · OPEN</span>
        </div>
      </div>
      <div className="bento">
        <article className="card music" data-rv="up">
          <p className="mono k">ON REPEAT</p>
          <Spotify />
        </article>

        <article className="card games" data-rv="up">
          <GamesPicture />
          <p className="mono k">ON THE CONSOLE</p>
          <ul>
            {games.map((g) => (
              <li key={g.title}>
                <div>
                  <b>{g.title}</b>
                  <small>{g.note}</small>
                </div>
                <em className={g.tag === "NOW" ? "now" : "next"}>{g.tag}</em>
              </li>
            ))}
          </ul>
        </article>

        <article className="card photo gym" data-rv="up">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/studio/gym.webp"
            alt="Dumbbells in a dark gym"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            className="alt"
            src="/studio/gym-2.webp"
            alt=""
            aria-hidden="true"
          />
          <p className="mono tag">GYM · TRAINING</p>
        </article>

        <article className="card photo ball" data-rv="up">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/studio/basketball-clean.jpg"
            alt="Basketball on a wet court at dusk"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            className="alt a1"
            src="/studio/basketball-2.webp"
            alt=""
            aria-hidden="true"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            className="alt a2"
            src="/studio/basketball-3.webp"
            alt=""
            aria-hidden="true"
          />
          <p className="mono tag">BASKETBALL · COURT 01</p>
        </article>

        <article className="card chess" data-rv="up">
          <p className="mono k">STRATEGY MODULE</p>
          <Chess />
          <p className="mono">OPENING · FRIED LIVER ATTACK</p>
        </article>

        <article className="card lang" data-rv="up">
          <div className="lang-bg" aria-hidden="true">
            {GREETINGS.map((g, i) => (
              <span key={i}>{g}</span>
            ))}
          </div>
          <p className="mono k">UNIVERSAL TRANSLATOR</p>
          <Translator />
        </article>
      </div>
    </section>
  );
}
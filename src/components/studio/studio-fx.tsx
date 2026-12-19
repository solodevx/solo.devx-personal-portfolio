"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { glyph } from "./alien";

const CONSTELLATIONS = ["ORION", "LYRA", "CYGNUS", "DRACO", "VELA", "CARINA", "PERSEUS", "AQUILA"];

/* Space behind every Studio section: drifting stars, purple constellations,
   signal pings from random stars, scroll reveals and the Back to Earth outro */
export function StudioFX() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const outro = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.getElementById("hero");
    let W = 0,
      H = 0,
      DPR = 1,
      raf = 0;
    type Star = { x: number; y: number; z: number; s: number; tw: number };
    let stars: Star[] = [];
    let groups: { pts: [number, number][]; name: string }[] = [];
    let neb: HTMLCanvasElement;

    const build = () => {
      DPR = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth;
      H = innerHeight;
      cv.width = W * DPR;
      cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.round((W * H) / 1500);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 3,
        z: 0.2 + Math.random() * 0.8,
        s: Math.random() < 0.05 ? 1.8 + Math.random() : 0.5 + Math.random() * 0.9,
        tw: Math.random() * 100,
      }));
      groups = Array.from({ length: 6 }, (_, g) => {
        const cx = Math.random() * W,
          cy = Math.random() * H * 3,
          k = 4 + ((Math.random() * 4) | 0);
        const pts: [number, number][] = [];
        let x = cx,
          y = cy;
        for (let i = 0; i < k; i++) {
          x += (Math.random() - 0.5) * 160;
          y += (Math.random() - 0.5) * 110;
          pts.push([x, y]);
        }
        return { pts, name: CONSTELLATIONS[g % CONSTELLATIONS.length] };
      });
      neb = document.createElement("canvas");
      neb.width = Math.max(1, W / 4);
      neb.height = Math.max(1, H / 4);
      const n2 = neb.getContext("2d")!;
      for (const [x, y, r, a] of [
        [0.18, 0.3, 0.5, 0.08],
        [0.85, 0.7, 0.45, 0.06],
        [0.55, 0.1, 0.35, 0.04],
      ]) {
        const g = n2.createRadialGradient(
          x * neb.width,
          y * neb.height,
          0,
          x * neb.width,
          y * neb.height,
          r * neb.width
        );
        g.addColorStop(0, `rgba(51,25,164,${a})`);
        g.addColorStop(1, "rgba(51,25,164,0)");
        n2.fillStyle = g;
        n2.fillRect(0, 0, neb.width, neb.height);
      }
    };

    /* ---- signal pings ---- */
    type Ping = { x: number; y: number; t0: number; label: string };
    const pings: Ping[] = [];
    let actx: AudioContext | null = null;
    const beep = () => {
      try {
        if (localStorage.getItem("solodevx-sound") !== "on") return;
        actx ??= new AudioContext();
        const o = actx.createOscillator(),
          g = actx.createGain(),
          t = actx.currentTime;
        o.frequency.setValueAtTime(880, t);
        o.frequency.exponentialRampToValueAtTime(1500, t + 0.12);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.03, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        o.connect(g).connect(actx.destination);
        o.start(t);
        o.stop(t + 0.4);
      } catch {}
    };
    const ping = (sound = false) => {
      if (reduce || !stars.length) return;
      const st = stars[(Math.random() * stars.length) | 0];
      const y = (((st.y - scrollY * 0.12 * st.z) % (H * 3)) + H * 3) % (H * 3);
      const name = CONSTELLATIONS[(Math.random() * CONSTELLATIONS.length) | 0];
      pings.push({
        x: Math.min(W - 180, Math.max(30, st.x)),
        y: Math.min(H - 40, Math.max(90, y % H)),
        t0: performance.now(),
        label: `SIGNAL · ${name}-${((Math.random() * 90) | 0) + 10} · ${glyph()}${glyph()}${glyph()}`,
      });
      if (sound) beep();
    };
    const pingTimer = setInterval(() => ping(), 7000);
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(".sx a, .sx button")) ping(true);
    };
    addEventListener("click", onClick);

    /* ---- reveals (reverse when scrolling back up) ---- */
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) e.target.classList.toggle("in", e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    const seen = new WeakSet<Element>();
    const watch = () =>
      document.querySelectorAll(".sx [data-rv]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    const secIO = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) ping(true);
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll(".sx section[data-sec]").forEach((el) => secIO.observe(el));

    /* ---- draw ---- */
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const heroEnd = hero ? hero.offsetHeight - innerHeight : 0;
      const vis = Math.max(0, Math.min(1, (scrollY - heroEnd * 0.7) / (heroEnd * 0.25 + 1)));
      cv.style.opacity = String(vis);
      if (vis <= 0) return;
      const t = now / 1000,
        sy = scrollY;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#020203";
      ctx.fillRect(0, 0, W, H);
      const wrap = (y: number, z: number) => (((y - sy * 0.12 * z) % (H * 3)) + H * 3) % (H * 3);
      for (const s of stars) {
        const y = wrap(s.y, s.z);
        if (y > H) continue;
        const tw = reduce
          ? 0.7
          : 0.25 + 0.75 * Math.pow(Math.sin(t * (0.6 + s.z * 1.7) + s.tw) * 0.5 + 0.5, 3);
        ctx.fillStyle = `rgba(${s.z > 0.75 ? "236,233,251" : "182,170,240"},${tw * s.z})`;
        ctx.fillRect(s.x, y, s.s, s.s);
      }
      ctx.lineWidth = 0.6;
      for (const g of groups) {
        ctx.strokeStyle = "rgba(200,200,220,.08)";
        ctx.beginPath();
        g.pts.forEach(([x, y0], i) => {
          const y = wrap(y0, 0.5);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.stroke();
        for (const [x, y0] of g.pts) {
          const y = wrap(y0, 0.5);
          ctx.fillStyle = "rgba(182,170,240,.7)";
          ctx.beginPath();
          ctx.arc(x, y, 1.4, 0, 7);
          ctx.fill();
        }
      }
      ctx.font = "10px ui-monospace, monospace";
      for (let i = pings.length - 1; i >= 0; i--) {
        const p = pings[i],
          a = (now - p.t0) / 1800;
        if (a > 1) {
          pings.splice(i, 1);
          continue;
        }
        for (const k of [0, 0.25]) {
          const q = Math.max(0, a - k);
          ctx.strokeStyle = `rgba(182,170,240,${(1 - q) * 0.7})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3 + q * 46, 0, 7);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(34,197,94,${1 - a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, 7);
        ctx.fill();
        ctx.fillStyle = `rgba(182,170,240,${Math.min(1, (1 - a) * 1.6)})`;
        ctx.fillText(p.label, p.x + 12, p.y - 10);
      }
    };
    build();
    raf = requestAnimationFrame(draw);
    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(build, 150);
    };
    addEventListener("resize", onResize);

    /* ---- Back to Earth outro ---- */
    const onEarth = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("[data-earth]") as HTMLAnchorElement | null;
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      outro.current?.classList.add("go");
      setTimeout(() => router.push(a.getAttribute("href") || "/"), reduce ? 50 : 1500);
    };
    addEventListener("click", onEarth, true);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(pingTimer);
      clearTimeout(rt);
      io.disconnect();
      mo.disconnect();
      secIO.disconnect();
      removeEventListener("click", onClick);
      removeEventListener("click", onEarth, true);
      removeEventListener("resize", onResize);
      actx?.close();
    };
  }, [router]);

  return (
    <>
      <canvas ref={canvas} className="space" aria-hidden="true" />
      <div ref={outro} className="outro" aria-hidden="true">
        <div className="warp" />
        <p className="mono">RETURNING TO EARTH</p>
      </div>
    </>
  );
}
"use client";

import { useEffect } from "react";

/* Makes flat pictures feel 3D as you scroll: anything with data-depth tilts,
   drifts and grows slightly as it passes through the screen, and leans toward the mouse.
   data-depth="1" is normal strength; bigger numbers move more. */
export function DepthFx() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0,
      mx = 0,
      my = 0,
      sx = 0,
      sy = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };
    addEventListener("pointermove", onMove, { passive: true });
    // phones: tilting the phone moves them too
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      mx = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
      my = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60));
    };
    addEventListener("deviceorientation", onTilt);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;
      const H = innerHeight;
      // hero astronaut: as you scroll into the S, it flies past the camera and fades
      const ha = document.querySelector<HTMLElement>(".hero-astro");
      if (ha) {
        const z = Math.max(0, Math.min(1, scrollY / (H * 0.9)));
        ha.style.opacity = String(1 - z);
        ha.style.scale = String(1 + z * 1.4);
        ha.style.marginTop = `${-z * H * 0.25}px`;
      }
      // Entrances, tied to scroll (they rewind when you scroll back up):
      // data-enter="rise"  → comes up from below, from far away, into focus
      // data-enter="right" → flies in from the right, turning, from far away
      document.querySelectorAll<HTMLElement>("[data-enter]").forEach((el) => {
        const sec = el.parentElement!.getBoundingClientRect();
        if (sec.bottom < -200 || sec.top > H + 200) return;
        const raw = Math.max(0, Math.min(1, (H - sec.top) / (H * 0.85)));
        const e = 1 - Math.pow(1 - raw, 3); // ease out
        const f = 1 - e;
        if (el.dataset.enter === "rise") {
          el.style.transform = `translate3d(${f * -4}vw, ${f * 55}vh, 0) scale(${0.55 + 0.45 * e}) rotate(${f * -10}deg)`;
        } else {
          el.style.transform = `translate3d(${f * 45}vw, ${f * -12}vh, 0) scale(${0.5 + 0.5 * e}) rotate(${f * 16}deg)`;
        }
        el.style.opacity = String(Math.min(1, e * 1.4));
        el.style.filter = f > 0.01 ? `blur(${(f * 6).toFixed(2)}px)` : "";
      });

      document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > H + 100) return;
        const k = Number(el.dataset.depth) || 1;
        // -1 when entering from below, 0 at the middle, 1 leaving at the top
        const q = Math.max(-1.2, Math.min(1.2, (r.top + r.height / 2 - H / 2) / H));
        const ry = sx * 10 * k + q * 6 * k,
          rx = -sy * 8 * k - q * 10 * k,
          ty = q * 50 * k,
          s = 1 - Math.abs(q) * 0.1 * k;
        el.style.transform = `perspective(1000px) translate3d(${sx * 18 * k}px, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("deviceorientation", onTilt);
    };
  }, []);
  return null;
}
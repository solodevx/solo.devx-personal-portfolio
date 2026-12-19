"use client";

import { useEffect, useRef } from "react";
import { LAND, LH, LW } from "@/lib/land";

// Dotted Earth that spins slowly, can be dragged, and pings Nigeria.
// Same look, size and speed as the Studio globe. A short tap calls onTap.
export function NavGlobe({
  size = 58,
  className = "",
  onTap,
}: {
  size?: number;
  className?: string;
  onTap?: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const tap = useRef(onTap);
  useEffect(() => {
    tap.current = onTap;
  });

  useEffect(() => {
    const c = ref.current!,
      x = c.getContext("2d")!;
    // Mouse only: over the globe the cursor becomes a ring with ‹ › (green while spinning), like the Studio
    const fine = matchMedia("(pointer: fine)").matches;
    const h = document.createElement("div");
    h.className = "globe-cur";
    h.setAttribute("aria-hidden", "true");
    h.innerHTML = "<span></span><span></span>";
    if (fine) document.body.appendChild(h);
    let over = false;
    const place = (e: PointerEvent) => {
      if (!fine || e.pointerType !== "mouse") return;
      h.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    const showHint = () => {
      h.classList.toggle("on", fine && (over || !!drag));
      h.classList.toggle("drag", !!drag);
    };
    const enter = (e: PointerEvent) => {
      over = true;
      place(e);
      showHint();
    };
    const leave = () => {
      over = false;
      showHint();
    };
    if (fine) c.style.cursor = "none";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fit = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      c.width = (c.clientWidth || size) * d;
      c.height = (c.clientHeight || size) * d;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);

    const bits: number[] = [];
    for (const h of LAND) {
      const v = parseInt(h, 16);
      bits.push((v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1);
    }
    const pts: [number, number, number][] = [];
    for (let j = 0; j < LH; j++) {
      const lat = ((90 - (j + 0.5) * (180 / LH)) * Math.PI) / 180;
      const n = Math.max(1, Math.round((LW * Math.cos(lat)) / 1.15));
      for (let k = 0; k < n; k++) {
        const lon = ((-180 + ((k + 0.5) * 360) / n) * Math.PI) / 180;
        const i = Math.min(LW - 1, Math.floor((((lon * 180) / Math.PI + 180) / 360) * LW));
        pts.push([lat, lon, bits[j * LW + i]]);
      }
    }
    const NG = [(6.52 * Math.PI) / 180, (3.38 * Math.PI) / 180];
    let rot = -NG[1] + 0.3,
      vel = 0.0052,
      drag: { x: number; r: number } | null = null,
      moved = 0,
      raf = 0;
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, r: rot };
      moved = 0;
      vel = 0;
      c.setPointerCapture(e.pointerId);
      showHint();
    };
    const move = (e: PointerEvent) => {
      place(e);
      if (!drag) return;
      moved = Math.max(moved, Math.abs(e.clientX - drag.x));
      const nr = drag.r + (e.clientX - drag.x) * 0.02;
      vel = nr - rot;
      rot = nr;
    };
    const up = () => {
      if (drag && moved < 5) tap.current?.();
      drag = null;
      showHint();
    };
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    c.addEventListener("pointerenter", enter);
    c.addEventListener("pointerleave", leave);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!drag && !reduce) {
        rot += vel;
        vel += (0.0052 - vel) * 0.02;
      }
      const W = c.width,
        R = W / 2 - 2,
        cx = W / 2,
        tilt = 0.25,
        ct = Math.cos(tilt),
        st = Math.sin(tilt),
        s = W / 58;
      x.clearRect(0, 0, W, W);
      const g = x.createRadialGradient(cx - R * 0.3, cx - R * 0.3, R * 0.1, cx, cx, R);
      g.addColorStop(0, "#1a1240");
      g.addColorStop(1, "#07050f");
      x.fillStyle = g;
      x.beginPath();
      x.arc(cx, cx, R, 0, 7);
      x.fill();
      const proj = (lat: number, lon: number) => {
        const px = Math.cos(lat) * Math.sin(lon + rot),
          py = Math.sin(lat),
          pz = Math.cos(lat) * Math.cos(lon + rot);
        return [px, py * ct - pz * st, py * st + pz * ct];
      };
      for (const [lat, lon, l] of pts) {
        const [px, py, pz] = proj(lat, lon);
        if (pz < 0) continue;
        x.fillStyle = l
          ? `rgba(182,170,240,${0.35 + pz * 0.6})`
          : `rgba(182,170,240,${0.05 + pz * 0.05})`;
        const r = (l ? 1.05 : 0.6) * s;
        x.fillRect(cx + px * R - r / 2, cx - py * R - r / 2, r, r);
      }
      const [px, py, pz] = proj(NG[0], NG[1]);
      if (pz > 0) {
        const p = ((now / 1000) * 1.2) % 1;
        x.strokeStyle = `rgba(34,197,94,${1 - p})`;
        x.lineWidth = 1.5 * s;
        x.beginPath();
        x.arc(cx + px * R, cx - py * R, (2 + p * 8) * s, 0, 7);
        x.stroke();
        x.fillStyle = "#22c55e";
        x.beginPath();
        x.arc(cx + px * R, cx - py * R, 2.2 * s, 0, 7);
        x.fill();
      }
      x.strokeStyle = "rgba(182,170,240,.25)";
      x.lineWidth = 1;
      x.beginPath();
      x.arc(cx, cx, R, 0, 7);
      x.stroke();
    };
    raf = requestAnimationFrame(draw);
    return () => {
      h.remove();
      cancelAnimationFrame(raf);
      ro.disconnect();
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
      c.removeEventListener("pointerenter", enter);
      c.removeEventListener("pointerleave", leave);
    };
  }, [size]);

  return (
    <canvas
      ref={ref}
      title="Drag to spin"
      aria-hidden="true"
      className={`nav-globe ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        cursor: "grab",
        touchAction: "none",
      }}
    />
  );
}
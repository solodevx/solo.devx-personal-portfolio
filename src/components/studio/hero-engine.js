export function startStudioHero(root) {
  const ls = [];
  const on = (t, e, f, o) => {
    t.addEventListener(e, f, o);
    ls.push([t, e, f, o]);
  };
  let raf = 0,
    alive = true;
  const bhMode = 0,
    bhJets = 0,
    bhScale = 0.6;
  let curScale = bhScale;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- clock ---------- */
  const tEl = root.querySelector("#time");
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const tick = () => {
    tEl.textContent = fmt.format(new Date());
  };
  tick();
  const clk = setInterval(tick, 1000);

  /* ---------- globe ---------- */
  const LAND =
    "00000000000000000000000000000000000000000000000000000000000000000001fe0ff800000000000000000000000fe3fffc00d00000180000000000192fc7fff80000002003800000000018bec07ff800000201fff4100003c003cbf83fe0000c0037ffffff8087ffffffae3f80007fcff7ffffffff03ffffffbc1c0600effffffffffffe07fffff8300c0003dfffffffffff5c0083fff83a000022cfffffffffe0400000fffe3f0000209fffffffff80c000007fffbf80005ffffffffffff08000001ffffc00001ffffffffffff00000001ffffc00001ffd7bffffffd00000001ffff800005df877ffffff900000001fffe000007073fbfffff6000000001fffe000007097fbfffffa200000000fffc000003e00fffffff0c000000007ff8000007f98fffffff90000000001f0800000fffef7fffff80000000000f0000001fffff8fffff0000000000060400001ffff7f1fdfc0000000000072080001ffff3e0f1e8000000000001e000003ffffbc0e1f08000000000003000003fffff00607000000000000011d0001fffff80601000000000000003f0000fffff80000040000000000003fe00043fff00008300000000000003fe00001ffe00006e00000000000007ff80001ffc00002688000000000007ffe0000ff800002007000000000007fff0000ff800000c03800000000003fff0000ff800000000000000000001ffe0000ffc80000019000000000000ffe0000ff98000007d8000000000007fe0000ff1000000ff8000000000007fc00007f3000003ffc00000000000ff000007e0000003ffe00000000000ff000007e0000003ffe00000000000fe000003c0000001ffe00000000000fc0000020000000103c00000000001f80000000000000001c02000000001e00000000000000000002000000000c00000000000000000004000000001c0000000000000000000800000000180000000000000000000000000000180000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000004000000000f01fffff800000000000e000002efffefffffffc00000102f4f0001fffffffffffffff0001ffffff8001fffffffffffffffe0023fffffc01c3fffffffffffffffc0007fffffff3fffffffffffffffffe0ffdfffffffffffffffffffffffffffffffffffffffffffffffffffffffff";
  const LW = 120,
    LH = 60;
  const bits = [];
  for (const h of LAND) {
    const v = parseInt(h, 16);
    bits.push((v >> 3) & 1, (v >> 2) & 1, (v >> 1) & 1, v & 1);
  }
  const gc = root.querySelector("#globe"),
    gx = gc.getContext("2d");
  const gpts = [];
  for (let j = 0; j < LH; j++) {
    const lat = ((90 - ((j + 0.5) * 180) / LH) * Math.PI) / 180;
    const n = Math.max(1, Math.round((LW * Math.cos(lat)) / 1.15));
    for (let k = 0; k < n; k++) {
      const lon = ((-180 + ((k + 0.5) * 360) / n) * Math.PI) / 180;
      const i = Math.min(LW - 1, Math.floor((((lon * 180) / Math.PI + 180) / 360) * LW));
      gpts.push([lat, lon, bits[j * LW + i]]);
    }
  }
  const NG = [(6.52 * Math.PI) / 180, (3.38 * Math.PI) / 180];
  let rot = -NG[1] + 0.3,
    vel = 0.0052,
    drag = null;
  function gsize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    gc.width = gc.clientWidth * d;
    gc.height = gc.clientHeight * d;
  }
  gsize();
  gc.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, r: rot };
    gc.setPointerCapture(e.pointerId);
    vel = 0;
  });
  gc.addEventListener("pointermove", (e) => {
    if (drag) {
      const nr = drag.r + (e.clientX - drag.x) * 0.02;
      vel = nr - rot;
      rot = nr;
    }
  });
  gc.addEventListener("pointerup", () => {
    drag = null;
  });
  function drawGlobe(t) {
    if (!drag) {
      rot += vel;
      vel += (0.0052 - vel) * 0.02;
    }
    const W = gc.width,
      H = gc.height,
      R = W / 2 - 2,
      cx = W / 2,
      cy = H / 2,
      tilt = 0.25;
    gx.clearRect(0, 0, W, H);
    const g = gx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, "#1a1240");
    g.addColorStop(1, "#07050f");
    gx.fillStyle = g;
    gx.beginPath();
    gx.arc(cx, cy, R, 0, 7);
    gx.fill();
    const ct = Math.cos(tilt),
      st = Math.sin(tilt);
    const proj = (lat, lon) => {
      const x = Math.cos(lat) * Math.sin(lon + rot),
        y = Math.sin(lat),
        z = Math.cos(lat) * Math.cos(lon + rot);
      return [x, y * ct - z * st, y * st + z * ct];
    };
    const s = W / 58;
    for (const [lat, lon, l] of gpts) {
      const [x, y, z] = proj(lat, lon);
      if (z < 0) continue;
      gx.fillStyle = l
        ? `rgba(182,170,240,${0.35 + z * 0.6})`
        : `rgba(182,170,240,${0.05 + z * 0.05})`;
      const r = (l ? 1.05 : 0.6) * s;
      gx.fillRect(cx + x * R - r / 2, cy - y * R - r / 2, r, r);
    }
    const [x, y, z] = proj(NG[0], NG[1]);
    if (z > 0) {
      const px = cx + x * R,
        py = cy - y * R,
        p = (t * 1.2) % 1;
      gx.strokeStyle = `rgba(34,197,94,${1 - p})`;
      gx.lineWidth = 1.5 * s;
      gx.beginPath();
      gx.arc(px, py, (2 + p * 8) * s, 0, 7);
      gx.stroke();
      gx.fillStyle = "#22c55e";
      gx.beginPath();
      gx.arc(px, py, 2.2 * s, 0, 7);
      gx.fill();
    }
    gx.strokeStyle = "rgba(182,170,240,.25)";
    gx.lineWidth = 1;
    gx.beginPath();
    gx.arc(cx, cy, R, 0, 7);
    gx.stroke();
  }

  /* ---------- headline scramble (calm 6s cycle + hover scramble) ---------- */
  const GL = "ⴰⴱⴳⴷⴹⴻⴼⴽⵀⵃⵄⵅⵇⵉⵊⵍⵎⵏⵓⵔⵕⵖⵙⵛⵜⵟⵡⵢⵣᐁᐃᐅᐊᐸᑌᑎᑐᑕᒉᒋᒍᒐᓀᓂᓄᓇᔦᔨᔪᔭᕓᕕᕗᕙ";
  const head = root.querySelector("#head"),
    LINES = ["Built to\nlast.", "Tested to\nbreak.", "Secured to\nlaunch."];
  let li = 0,
    cur = LINES[0],
    level = 0,
    target = 0,
    hovering = false,
    swapT = 0;
  const rg = () => GL[(Math.random() * GL.length) | 0];
  const esc = (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c);
  let lastRender = "";
  function renderHead() {
    let html = "";
    for (let i = 0; i < cur.length; i++) {
      const c = cur[i];
      if (c === " ") {
        html += " ";
        continue;
      }
      if (c === "\n") {
        html += "<br>";
        continue;
      }
      const th = ((i * 37) % 100) / 100;
      html += level > th * 0.95 + 0.02 ? `<span class="g">${rg()}</span>` : esc(c);
    }
    if (html !== lastRender) {
      head.innerHTML = html;
      lastRender = html;
    }
  }
  let hx = -1e4,
    hy = -1e4,
    tapT = -1e4;
  on(
    window,
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse") {
        hx = e.clientX;
        hy = e.clientY;
      }
    },
    { passive: true }
  );
  on(document, "pointerleave", () => {
    hx = hy = -1e4;
  });
  head.addEventListener(
    "touchstart",
    () => {
      tapT = performance.now();
    },
    { passive: true }
  );
  function overText() {
    for (const r of head.getClientRects()) {
      if (hx >= r.left - 4 && hx <= r.right + 4 && hy >= r.top && hy <= r.bottom) return true;
    }
    return false;
  }
  let lastScr = 0;
  function updateHead(now, dt) {
    hovering = overText() || now - tapT < 1600;
    swapT += dt;
    if (!hovering && !reduce && swapT > 6.0) {
      swapT = 0;
      target = 1;
    }
    if (target === 1 && level >= 1 && !hovering) {
      li = (li + 1) % LINES.length;
      cur = LINES[li];
      target = 0;
    }
    const goal = hovering ? 1 : target;
    level +=
      Math.sign(goal - level) * Math.min(Math.abs(goal - level), dt * (goal > level ? 2.6 : 1.6));
    if (now - lastScr > 55) {
      lastScr = now;
      renderHead();
    }
  }

  /* ---------- WebGL Particle Engine: Clean Studio Void Vortex (02) & Polar Quasar (04) ---------- */
  const cv = root.querySelector("#gl");
  const gl = cv.getContext("webgl", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    powerPreference: "high-performance",
  });
  cv.addEventListener("webglcontextlost", (e) => e.preventDefault(), false);

  const PATHS = [
    "M350.297 300.5L328.578 290.481L267 262.076V319.994L350.297 352.532V300.5Z",
    "M432.293 232.141V197L267 262.076L328.578 290.481L432.293 232.141Z",
    "M432.293 388.975V352.532L267 442.988V502.207L432.293 388.975Z",
  ];

  let W = 0,
    H = 0,
    DPR = 1,
    NS = 0,
    NB = 0;
  let P, V, HOME, HEAT, SEED, BUF, LIT, COL, SZ, LIFE, EMBER, OX, OY;
  let Scx = 0,
    Scy = 0,
    camZcX = 0,
    camZcY = 0,
    camPanX = 0,
    camPanY = 0;

  const hash = (x, y) => {
    const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return h - Math.floor(h);
  };
  const vnoise = (x, y) => {
    const ix = Math.floor(x),
      iy = Math.floor(y),
      fx = x - ix,
      fy = y - iy,
      u = fx * fx * (3 - 2 * fx),
      v = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy),
      b = hash(ix + 1, iy),
      c = hash(ix, iy + 1),
      d = hash(ix + 1, iy + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  const SMASK = (() => {
    const oc = document.createElement("canvas");
    oc.width = 332;
    oc.height = 612;
    const o = oc.getContext("2d");
    o.setTransform(2, 0, 0, 2, -534, -394);
    PATHS.forEach((d, i) => {
      o.fillStyle = i === 0 ? "#f00" : "#0f0";
      o.fill(new Path2D(d));
    });
    return o.getImageData(0, 0, 332, 612).data;
  })();

  function sPoint() {
    for (;;) {
      const x = Math.random() * 332,
        y = Math.random() * 612,
        k = ((y | 0) * 332 + (x | 0)) * 4;
      if (SMASK[k + 3] > 128) return [(x - 166) / 612, (y - 306) / 612, SMASK[k] > 128 ? 1 : 0];
    }
  }

  let SL,
    SFACET,
    SFIT = { cx: 0, cy: 0, s: 1 };
  function sampleS(small) {
    const nCloud = small ? 13000 : 28000;
    const out = [],
      facets = [];
    for (let j = 0; j < nCloud; j++) {
      const [x, y, isMidFold] = sPoint();
      const nn = vnoise(x * 7, y * 7) * 0.5 + 0.5;
      if (Math.random() > nn) continue;
      let jx = (Math.random() - 0.5) * 0.009,
        jy = (Math.random() - 0.5) * 0.009;
      if (Math.random() < 0.07) {
        const r = Math.random() ** 2 * 0.06,
          an = Math.random() * 6.283;
        jx += Math.cos(an) * r;
        jy += Math.sin(an) * r;
      }
      out.push(x + jx, y + jy);
      facets.push(isMidFold);
    }
    SL = out;
    SFACET = facets;
  }

  const SPOSE = { size: 118, x: 12, y: 10, roll: 0 };
  function fitS() {
    const small = W < 760;
    SFIT = {
      cx: W / 2 + (SPOSE.x / 100) * W,
      cy: H / 2 + (SPOSE.y / 100) * H,
      s: ((H * SPOSE.size) / 100) * (small ? 0.75 : 1),
    };
  }
  function sUpdate(t) {
    const { cx, cy, s } = SFIT;
    const rz = (SPOSE.roll * Math.PI) / 180,
      sc = s * (1 + Math.sin(t * 0.4) * 0.006);
    const c = Math.cos(rz),
      sn = Math.sin(rz);
    for (let i = 0; i < NS; i++) {
      const x = SL[i * 2] * sc,
        y = SL[i * 2 + 1] * sc;
      HOME[i * 2] = cx + x * c - y * sn;
      HOME[i * 2 + 1] = cy + x * sn + y * c;
    }
    Scx = cx;
    Scy = cy;
  }

  const SD = [
    [[-0.28, 0, -0.24, 1], [0.16, 0.35, 2.4, 0], [0, 0.62, 0.09, 0], 56000],
    [[0.3, 0, 0.02, 1], [0.14, -0.4, 2.0, 1.7], [0, 0.56, -0.07, 0], 44000],
    [[-0.35, 0.3, -0.26, 0.8], [0.45, 0, 2.6, 0.5], [2, 0, 0.03, 0], 28000],
    [[-0.3, 0.3, -0.26, 0.98], [0.3, 0, 0, 0], [3, 0.004, 0.035, 0], 8000],
    [[0.45, 0.3, -0.26, 0.9], [0.26, 0, 0, 0], [3, 0.004, -0.03, 0], 7000],
    [[-0.05, 0.93, 0.3, 0.7], [0.58, 1.04, 1.06, 0.76], [4, 0.085, 2.2, 0.25], 42000],
    [[0.03, 0.12, 0.27, 0.32], [0.24, 0.66, 0.5, 0.99], [5, 0.09, 5, 0.35], 0],
    [[0, 0, 0, 0], [0, 0, 0, 0], [9, 0, 0, 0], 0],
  ];

  const PAL = new Float32Array([
    0.82, 0.76, 1.0, 0.6, 0.49, 1.0, 0.52, 0.4, 0.98, 0.4, 0.27, 0.92, 0.24, 0.12, 0.72, 0.34, 0.2,
    1.0, 0.92, 0.92, 0.96, 0.76, 0.7, 1.0, 0.56, 0.48, 0.92, 0.42, 0.3, 0.84, 0.84, 0.76, 1.0, 0.6,
    0.6, 0.64, 0.74, 0.74, 0.78, 0.96, 0.95, 1.0,
  ]);
  const BGC = [6, 6, 6, 13, 12, 12, 11],
    FUSE = [1, 1, 7, 10];

  /* Program A: S Logo Particles with Velocity Speed-Streak Elongation */
  const VS = `
  attribute vec4 aPosVel;
  attribute vec4 aAttr;
  uniform vec2 res, sc, zc, pan;
  uniform float dpr, zoom, fade, halo;
  uniform vec3 pal[14];
  varying float va, vl, vhalo, vStretch;
  varying vec2 vDir;
  varying vec3 vc;

  void main() {
    vl = aAttr.z;
    vhalo = halo;
    float own = floor(aAttr.x / 16.0 + 0.01), alt = aAttr.x - own * 16.0;
    float h = aAttr.y;
    vec3 c0 = pal[0], c1 = pal[0];
    for (int k = 0; k < 14; k++) {
      if (abs(float(k) - own) < 0.5) c0 = pal[k];
      if (abs(float(k) - alt) < 0.5) c1 = pal[k];
    }
    vc = mix(c0, c1, clamp(h * 1.05, 0.0, 1.0)) + vec3(0.30, 0.22, 0.68) * h * h * 0.36;

    vec2 vel = aPosVel.zw;
    float spd = length(vel);
    vStretch = 1.0 + clamp(spd * 0.32, 0.0, 3.8);
    vDir = spd > 0.15 ? vel / spd : vec2(1.0, 0.0);

    vec2 q = aPosVel.xy;
    vec2 d = q - zc;
    q = zc + d * (1.0 + zoom * zoom * 16.0) + pan;
    vec2 c = (q / res) * 2.0 - 1.0;
    gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
    float spdScale = mix(1.0, 1.48, clamp(spd * 0.11, 0.0, 1.0));
    gl_PointSize = (1.85 * aAttr.w + h * 0.75) * dpr * (1.0 + zoom * 3.0) * mix(1.0, mix(3.4, 1.9, h), halo) * spdScale;
    va = fade * (1.0 - smoothstep(0.45, 0.90, zoom));
  }`;

  const FS = `
  precision mediump float;
  varying float va, vl, vhalo, vStretch;
  varying vec2 vDir;
  varying vec3 vc;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    vec2 perp = vec2(-vDir.y, vDir.x);
    float along = dot(c, vDir);
    float across = dot(c, perp) * vStretch;
    float r = length(vec2(along, across));
    if (r > 0.5) discard;
    float f = mix(smoothstep(0.5, 0.0, r), pow(smoothstep(0.5, 0.0, r), 2.0), vhalo);
    gl_FragColor = vec4(vc * (0.94 * vl * f * va * mix(1.0, 0.042, vhalo)), 1.0);
  }`;

  /* Program B: Background Ribbons, Milky Way & Stars — Calm Void Scar & Milky Way Scroll Zoom */
  const VSB = `
  attribute vec4 a0; attribute vec4 a1; attribute vec3 a2; attribute vec3 a3;
  uniform vec2 res, sc, zc, pan, mouse;
  uniform float t, dpr, zoom, fade, rad, bh, gravBoost, uMode;
  uniform vec4 r0[8], r1[8], r2[8], tr[24];
  varying vec3 vc; varying float va, vbig;

  float hs(float n) { return fract(sin(n) * 43758.5453); }
  vec2 bz(vec2 a, vec2 b, vec2 c, vec2 d, float u) {
    float v = 1.0 - u;
    return v*v*v*a + 3.0*v*v*u*b + 3.0*v*u*u*c + u*u*u*d;
  }
  float nz(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    float n = i.x + i.y * 57.0;
    return mix(mix(hs(n), hs(n + 1.0), f.x), mix(hs(n + 57.0), hs(n + 58.0), f.x), f.y);
  }

  void main() {
    float rib = a1.x, sz = a1.y, sd = a1.z;
    vec2 pos; float lit; float star = step(rib, -0.5);
    if (star > 0.5) {
      pos = vec2(a0.z * res.x, a0.w * res.y);
      float tw = sin(t * (0.7 + sd * 2.6) + sd * 40.0) * 0.5 + 0.5;
      float fl = sin(t * (5.0 + sd * 9.0) + sd * 7.0) * 0.5 + 0.5;
      lit = (0.18 + 0.82 * pow(tw, 4.0)) * (0.85 + 0.15 * fl) * (sz > 2.0 ? 1.4 : 1.0);
    } else {
      vec4 A = r0[0], B = r1[0], C = r2[0];
      for (int k = 0; k < 8; k++) {
        if (abs(float(k) - rib) < 0.5) { A = r0[k]; B = r1[k]; C = r2[k]; }
      }
      float D = min(res.x, res.y), L = length(res) * 1.3 * A.w, uu = a0.x, vv = a0.y;
      float x = 0.0, y = 0.0, depth = 1.0;
      if (C.x > 3.5) {
        vec2 p0 = A.xy * res, p1 = A.zw * res, p2 = B.xy * res, p3 = B.zw * res;
        vec2 p = bz(p0, p1, p2, p3, uu);
        vec2 q = bz(p0, p1, p2, p3, min(uu + 0.01, 1.0)) - bz(p0, p1, p2, p3, max(uu - 0.01, 0.0));
        vec2 n = normalize(vec2(-q.y, q.x) + 1e-4);
        if (C.x < 4.5) {
          float ph = uu * C.z * 6.2832 + t * C.w, w = C.y * D;
          pos = p + n * vv * w * (0.35 + 0.65 * abs(cos(ph))) * 2.0 + a0.zw;
          depth = (0.3 + 0.7 * (1.0 - abs(sin(ph))) * 0.7 + abs(vv) * 0.6) * smoothstep(0.0, 0.08, uu) * (1.0 - smoothstep(0.9, 1.0, uu));
        } else {
          float sg = vv < 0.0 ? -1.0 : 1.0, ph = uu * C.z * 6.2832 + t * C.w, vis = sin(uu * 9.0 + t * 0.3 + sg) * 0.5 + 0.5;
          float scv = (1.0 - vis) * 0.05 * D;
          pos = p + n * (sg * sin(ph) * C.y * D) + vec2(hs(sd * 3.0) - 0.5, hs(sd * 5.0) - 0.5) * scv * 2.0 + a0.zw * 0.3;
          depth = (vis > 0.45 ? 0.85 : 0.12) * pow(max(0.0, sin(uu * 3.1416)), 1.4);
        }
      } else {
        if (C.x < 0.5) {
          float lx = -L * 0.5 + uu * L, q = uu - 0.5, ph = uu * 3.0 + t * 0.16 + B.w, tw = cos(ph), sw = sin(ph);
          float ly0 = sin(uu * B.z + t * C.z + B.w) * B.x * D + B.y * D * q * q * 2.0;
          x = lx + vv * C.y * D * 0.45 * sw; y = ly0 + vv * C.y * D * tw;
          depth = 0.25 + 0.75 * (1.0 - abs(tw)) * 0.6 + (0.25 + 1.5 * abs(vv)) * 0.4;
        } else if (C.x < 2.5) {
          float R = A.w * D * 0.5, h1 = hs(sd * 13.0), h2 = hs(sd * 29.0), h3 = hs(sd * 47.0), h4 = hs(sd * 61.0), h5 = hs(sd * 73.0), h6 = hs(sd * 89.0);
          float arm = step(0.5, hs(sd * 7.0)) * 3.1416, tt = pow(uu, 0.8), g3 = (h1 + h2 + h3) / 3.0 - 0.5, g4 = (h4 + h5 + h6) / 3.0 - 0.5;
          float an = arm + tt * B.z * 3.1416 + g3 * B.w * (1.2 - tt * 0.5) + t * C.z;
          float r = (0.06 + tt * 0.94 + g4 * B.w * 0.35 * (0.4 + tt)) * R;
          x = cos(an) * r; y = sin(an) * r; depth = max(0.12, 0.52 - tt * 0.36);
          if (hs(sd * 97.0) < 0.16) {
            float ca = hs(sd * 71.0) * 6.2832, cr = pow(hs(sd * 83.0), 2.0) * R * 0.15;
            x = cos(ca) * cr; y = sin(ca) * cr; depth = 2.2 - cr / (R * 0.15) * 1.4;
          }
          y *= B.x;
        } else {
          float R = A.w * D * 0.5, a = uu * 6.2832 + t * C.z;
          x = cos(a) * R + vv * C.y * D; y = sin(a) * R * B.x + (hs(sd * 11.0) - 0.5) * C.y * D;
          depth = 0.62 * (0.6 + 0.4 * sin(a * 3.0 + sd * 6.0));
        }
        x += a0.z; y += a0.w;
        float ca = cos(A.x), sa = sin(A.x);
        pos = res * 0.5 + vec2(A.y * res.x, A.z * res.y) + vec2(x * ca - y * sa, x * sa + y * ca);
      }
      float gap = clamp((nz(vec2(uu * 7.0 + B.w * 3.0 + rib, t * 0.05 + B.w)) - 0.26) * 2.4, 0.0, 1.0);
      lit = gap * depth * (sz > 4.0 ? 0.35 : 1.0);
    }

    float heat = 0.0, flfade = 1.0;
    vec2 disp = vec2(0.0);

    // Inward gravitational spiral suction on background ribbons & starlight
    if (bh > 0.01) {
      vec2 dm = pos - mouse;
      float lm = length(dm) + 0.001;
      float Rlens = rad * 3.35 * gravBoost;
      float rHor = rad * 0.33 * (0.85 + 0.25 * (gravBoost - 1.0));
      if (lm < Rlens) {
        float pull = bh * (1.0 - smoothstep(rHor * 0.55, Rlens, lm));
        float drainPhase = fract(sd * 3.7 + t * 0.24);
        float theta = atan(dm.y, dm.x) + pull * (uMode > 0.5 ? 2.1 : 2.9) + drainPhase * pull * 1.05;
        float rIn = mix(lm, max(rHor * 0.42, lm * (1.0 - 0.72 * drainPhase)), pull);
        vec2 np = mouse + vec2(cos(theta), sin(theta)) * rIn;
        disp += np - pos;
        heat += pull * (star > 0.5 ? 0.45 : 1.0);
        flfade = mix(1.0, smoothstep(rHor * 0.62, rHor * 1.25, rIn), bh);
      }
    }

    // Carved void scar + gentle cooling embers along recent black hole path
    if (star < 0.5) {
      for (int k = 0; k < 24; k++) {
        vec4 T = tr[k];
        float ag = t - T.z;
        if (ag < 0.0 || ag > 3.2) continue;
        vec2 d = pos - T.xy;
        float l = length(d) + 0.01;
        float Rw = rad * 1.12;
        if (l < Rw) {
          float fadeAge = exp(-ag * 1.05);
          float f = (1.0 - l / Rw) * fadeAge;
          vec2 tang = vec2(-d.y, d.x) / l;
          disp += (-d / l) * (f * 14.0) + tang * (f * 15.0);
          float scarHeal = smoothstep(0.55, 2.75, ag);
          float scarHole = mix(smoothstep(0.0, Rw * 0.62, l), 1.0, scarHeal);
          flfade *= scarHole;
          float drEm = (l - Rw * 0.72) / (Rw * 0.28);
          float emberRim = exp(-(drEm * drEm)) * fadeAge;
          heat += emberRim * 0.48 + f * 0.16;
        }
      }
    }
    heat = clamp(heat, 0.0, 1.0);

    pos += disp;
    vc = mix(a2, a3, heat * 0.92) + vec3(0.58, 0.50, 1.0) * heat * heat * 0.6;

    // Scroll Zoom: drift smoothly through stars toward Top-Right Milky Way constellation
    float warpBlend = star * smoothstep(0.10, 0.36, zoom) * step(0.32, sd);
    vec2 zoomedPos = zc + (pos - zc) * (1.0 + zoom * zoom * 24.0) + pan;
    if (warpBlend > 0.01) {
      vec2 rayDir = normalize((vec2(a0.z, a0.w) - 0.5) * res + vec2(1e-4, 0.0));
      float cyc = fract(sd * 17.31 + zoom * 3.0);
      float rWarp = length(res) * 0.86 * cyc * cyc;
      vec2 streamPos = zc + rayDir * rWarp + pan;
      pos = mix(zoomedPos, streamPos, warpBlend);
      lit *= mix(1.0, 0.35 + 1.4 * sin(cyc * 3.1416), warpBlend);
    } else {
      pos = zoomedPos;
    }

    vec2 c = (pos / res) * 2.0 - 1.0;
    gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
    gl_PointSize = (1.25 * sz + heat * 2.1) * dpr * (1.0 + zoom * 1.15);
    vbig = step(3.0, sz) * (1.0 - star);
    float isMW = (1.0 - star) * step(1.5, rib) * (1.0 - step(4.5, rib));
    float ribFade = mix(1.0 - smoothstep(0.38, 0.88, zoom), 1.0 - smoothstep(0.76, 0.98, zoom), isMW);
    float zoomFade = mix(ribFade, 1.0 - smoothstep(0.84, 0.99, zoom), star);
    va = fade * lit * zoomFade * 0.86 * flfade;
  }`;

  const FSB = `
  precision mediump float;
  varying vec3 vc; varying float va, vbig;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float f = mix(smoothstep(0.5, 0.0, r), smoothstep(0.5, 0.15, r) * 0.35, vbig);
    gl_FragColor = vec4(vc * f * va, 1.0);
  }`;

  /* Program C: Dual-Model Black Hole Shader (0 = Model 02 Spiral Void Vortex, 1 = Model 04 Polar Quasar) */
  const VS_BH = `
  attribute vec2 aPos;
  uniform vec2 res;
  varying vec2 vPos;
  void main() {
    vPos = vec2((aPos.x * 0.5 + 0.5) * res.x, (0.5 - aPos.y * 0.5) * res.y);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }`;

  const FS_BH = `
  precision highp float;
  varying vec2 vPos;
  uniform vec2 mouse, mvel;
  uniform float t, rad, bh, zoom, gravBoost, uMode, uJets;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float activeBH = bh * (1.0 - smoothstep(0.0, 0.72, zoom));
    if (activeBH < 0.01) discard;

    vec2 d = vPos - mouse;
    float maxR = rad * 4.2 * gravBoost;
    if (abs(d.x) > maxR || abs(d.y) > maxR) discard;
    float dist = length(d);
    if (dist > maxR) discard;

    vec2 p = d / (rad * gravBoost);
    float r = dist / (rad * gravBoost);
    float rHor = (uMode > 0.5 ? 0.28 : 0.34) * (0.78 + 0.22 * activeBH);
    float ang = atan(p.y, p.x);

    vec3 colDeep = vec3(0.20, 0.10, 0.68);
    vec3 colLav  = vec3(0.66, 0.56, 0.98);
    vec3 colCore = vec3(0.96, 0.95, 1.00);

    float shadowAlpha = (1.0 - smoothstep(rHor - 0.022, rHor + 0.025, r)) * activeBH;
    vec3 totalGlow = vec3(0.0);

    if (uMode < 0.5) {
      float drRim = (r - (rHor + 0.018)) / 0.028;
      float rimGlow = exp(-(drRim * drRim));
      float drOuter = (r - (rHor + 0.09)) / 0.16;
      float outerRim = exp(-(drOuter * drOuter)) * 0.42;

      float logR = log(max(r, 0.04));
      float spiralA = sin(ang * 5.0 + logR * 11.0 - t * 2.3) * 0.5 + 0.5;
      float spiralB = fbm(vec2(ang * 3.0 + logR * 6.5 - t * 1.6, logR * 4.0 + t * 0.35));
      float vortexBand = smoothstep(rHor * 0.92, rHor * 1.25, r) * exp(-max(0.0, r - rHor) * 1.65);
      float vortexEnergy = vortexBand * (0.35 + 0.95 * spiralA * spiralB);

      vec3 rimCol = mix(colDeep, colLav, 0.68) + colCore * rimGlow * 0.42;
      vec3 armCol = mix(colDeep, colLav, smoothstep(0.2, 0.85, vortexEnergy));

      totalGlow = rimCol * (rimGlow * 0.92 + outerRim * 0.85) + armCol * vortexEnergy * 0.72;
      totalGlow *= smoothstep(rHor * 0.75, rHor * 1.05, r);
    } else {
      float drRim = (r - (rHor + 0.024)) / 0.036;
      float rimGlow = exp(-(drRim * drRim));

      float tilt = clamp(mvel.x * 0.008, -0.3, 0.3);
      float ca = cos(tilt), sa = sin(tilt);
      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      vec2 pd = vec2(rp.x, rp.y / 0.44);
      float rd = length(pd);
      float angD = atan(pd.y, pd.x);

      float magSpiral = fbm(vec2(rd * 5.5 - t * 1.05, angD * 3.0 + rd * 5.0 - t * 1.9));
      float magLanes = 0.5 + 0.5 * sin(rd * 20.0 - t * 2.5 + magSpiral * 4.0);
      float magBand = smoothstep(rHor * 0.95, rHor * 1.32, rd) * exp(-max(0.0, rd - 0.35) * 1.45);
      float isFront = smoothstep(-0.04, 0.06, rp.y);
      float behind = smoothstep(rHor - 0.02, rHor + 0.03, r);
      float discVis = mix(behind, 1.0, isFront);
      float magEnergy = magBand * (0.4 + 0.95 * magSpiral * magLanes) * discVis;

      float absY = abs(rp.y);
      float jetStart = smoothstep(rHor * 0.72, rHor * 1.35, absY);
      float jetHalfWidth = 0.055 + absY * 0.16;
      float jetProfile = exp(-(rp.x * rp.x) / (jetHalfWidth * jetHalfWidth));
      float jetFlow = 0.55 + 0.45 * fbm(vec2(rp.x * 8.0, absY * 5.5 - t * 2.8));
      float jetFade = exp(-max(0.0, absY - 0.35) * 0.78);
      float jetEnergy = jetStart * jetProfile * jetFlow * jetFade * behind;

      vec3 magCol = mix(colDeep, colLav, smoothstep(0.15, 0.7, magEnergy));
      magCol = mix(magCol, colCore, smoothstep(0.7, 1.25, magEnergy));
      vec3 jetCol = mix(colDeep, colLav, 0.6) + colCore * (jetProfile * 0.55);

      totalGlow =
        mix(colLav, colCore, rimGlow) * rimGlow * 0.96 +
        magCol * magEnergy * 0.95 +
        jetCol * jetEnergy * 1.35 * uJets;
    }

    totalGlow *= activeBH;
    gl_FragColor = vec4(totalGlow, shadowAlpha);
  }`;

  function sh(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s);
    return s;
  }
  function mk(v, f) {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p);
    return p;
  }

  let progA, progB, progBH, bufA, bufB, bufBH;
  let UA = {},
    UB = {},
    UBH = {};
  let LA = {},
    LB = {},
    LBH = {};

  if (gl) {
    progA = mk(VS, FS);
    progB = mk(VSB, FSB);
    progBH = mk(VS_BH, FS_BH);
    bufA = gl.createBuffer();
    bufB = gl.createBuffer();
    bufBH = gl.createBuffer();

    for (const n of ["res", "dpr", "zoom", "fade", "sc", "zc", "pan", "halo"])
      UA[n] = gl.getUniformLocation(progA, n);
    for (const n of [
      "res",
      "dpr",
      "zoom",
      "fade",
      "sc",
      "zc",
      "pan",
      "t",
      "rad",
      "tr",
      "r0",
      "r1",
      "r2",
      "bh",
      "mouse",
      "gravBoost",
      "uMode",
    ])
      UB[n] = gl.getUniformLocation(progB, n);
    for (const n of [
      "res",
      "mouse",
      "mvel",
      "t",
      "rad",
      "bh",
      "zoom",
      "gravBoost",
      "uMode",
      "uJets",
    ])
      UBH[n] = gl.getUniformLocation(progBH, n);

    LA = {
      aPosVel: gl.getAttribLocation(progA, "aPosVel"),
      aAttr: gl.getAttribLocation(progA, "aAttr"),
    };
    LB = {
      a0: gl.getAttribLocation(progB, "a0"),
      a1: gl.getAttribLocation(progB, "a1"),
      a2: gl.getAttribLocation(progB, "a2"),
      a3: gl.getAttribLocation(progB, "a3"),
    };
    LBH = { aPos: gl.getAttribLocation(progBH, "aPos") };

    gl.useProgram(progA);
    gl.uniform3fv(gl.getUniformLocation(progA, "pal"), PAL);
    gl.useProgram(progB);
    for (let j = 0; j < 3; j++)
      gl.uniform4fv(UB["r" + j], new Float32Array(SD.flatMap((r) => r[j])));

    gl.bindBuffer(gl.ARRAY_BUFFER, bufBH);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    gl.enable(gl.BLEND);
  }

  function build() {
    DPR = Math.min(devicePixelRatio || 1, 1.75);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * DPR;
    cv.height = H * DPR;
    gl.viewport(0, 0, cv.width, cv.height);
    const small = W < 760;

    sampleS(small);
    NS = SL.length / 2;
    fitS();

    P = new Float32Array(NS * 2);
    V = new Float32Array(NS * 2);
    HOME = new Float32Array(NS * 2);
    HEAT = new Float32Array(NS);
    SEED = new Float32Array(NS);
    BUF = new Float32Array(NS * 8);
    LIT = new Float32Array(NS);
    COL = new Float32Array(NS);
    SZ = new Float32Array(NS);
    LIFE = new Float32Array(NS);
    EMBER = new Float32Array(NS);
    OX = new Float32Array(NS);
    OY = new Float32Array(NS);

    for (let i = 0; i < NS; i++) {
      SEED[i] = Math.random();
      LIFE[i] = 1.0;
      EMBER[i] = 0.0;
      const a = Math.random() * 6.283,
        r = Math.pow(Math.random(), 0.6);
      OX[i] = Math.cos(a) * r;
      OY[i] = Math.sin(a) * r;
    }
    sUpdate(0);

    for (let i = 0; i < NS; i++) {
      P[i * 2] = HOME[i * 2] + (Math.random() - 0.5) * W;
      P[i * 2 + 1] = HOME[i * 2 + 1] + (Math.random() - 0.5) * H;
      const own = SFACET[i] ? (Math.random() < 0.72 ? 4 : 5) : Math.random() < 0.65 ? 1 : 2;
      const alt = [6, 13, 10][(Math.random() * 3) | 0];
      COL[i] = own * 16 + alt;
      const r = Math.random();
      SZ[i] = r < 0.04 ? 2.75 : r < 0.25 ? 1.4 : r < 0.7 ? 1.0 : 0.75;
      LIT[i] = (SFACET[i] ? 0.95 : 0.82) * (0.55 + Math.random() * 0.45);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, bufA);
    gl.bufferData(gl.ARRAY_BUFFER, BUF.byteLength, gl.DYNAMIC_DRAW);

    const B = new Float32Array((small ? 72000 : 210000) * 14);
    NB = 0;
    for (let r = 0; r < SD.length - 1; r++) {
      const [, , , count] = SD[r],
        n = (count * (small ? 0.42 : 1)) | 0;
      for (let k = 0; k < n; k++) {
        const i = NB * 14;
        B[i] = Math.random();
        B[i + 1] = (Math.random() + Math.random() - 1) * 0.5;
        B[i + 2] = (Math.random() + Math.random() + Math.random() - 1.5) * 4;
        B[i + 3] = (Math.random() + Math.random() + Math.random() - 1.5) * 4;
        B[i + 4] = r;
        B[i + 5] = Math.random() < 0.03 ? 4.5 + Math.random() * 2 : 0.9 + Math.random() * 0.8;
        B[i + 6] = Math.random();
        const c0 = r < 5 ? BGC[r] : 13,
          c1 = FUSE[r % 4];
        B[i + 8] = PAL[c0 * 3];
        B[i + 9] = PAL[c0 * 3 + 1];
        B[i + 10] = PAL[c0 * 3 + 2];
        B[i + 11] = PAL[c1 * 3];
        B[i + 12] = PAL[c1 * 3 + 1];
        B[i + 13] = PAL[c1 * 3 + 2];
        NB++;
      }
    }
    const nStars = small ? 3500 : 12000;
    for (let k = 0; k < nStars; k++) {
      const i = NB * 14,
        col = BGC[(Math.random() * 7) | 0];
      B[i] = 0;
      B[i + 1] = 0;
      B[i + 2] = Math.random();
      B[i + 3] = Math.random();
      B[i + 4] = -1;
      B[i + 5] = Math.random() < 0.04 ? 2.2 + Math.random() * 1.4 : 0.7 + Math.random() * 1.0;
      B[i + 6] = Math.random();
      B[i + 8] = PAL[col * 3];
      B[i + 9] = PAL[col * 3 + 1];
      B[i + 10] = PAL[col * 3 + 2];
      B[i + 11] = PAL[39];
      B[i + 12] = PAL[40];
      B[i + 13] = PAL[41];
      NB++;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, bufB);
    gl.bufferData(gl.ARRAY_BUFFER, B.subarray(0, NB * 14), gl.STATIC_DRAW);

    if (reduce) {
      for (let i = 0; i < NS * 2; i++) P[i] = HOME[i];
    }
  }

  const m = { x: -1e4, y: -1e4, vx: 0, vy: 0, px: -1e4, py: -1e4, on: false, down: false };
  on(
    window,
    "pointermove",
    (e) => {
      if (!m.on) {
        m.px = e.clientX;
        m.py = e.clientY;
      }
      m.x = e.clientX;
      m.y = e.clientY;
      m.on = true;
    },
    { passive: true }
  );
  on(window, "pointerdown", () => {
    m.down = true;
  });
  on(window, "pointerup", () => {
    m.down = false;
  });
  on(document, "pointerleave", () => {
    m.on = false;
    m.down = false;
  });

  const TR = new Float32Array(96);
  let TRL = [],
    BH = 0,
    gravBoost = 1.0,
    LOOSE = 0;

  function trail(t) {
    const mOn = m.on ? 1 : 0;
    BH += ((mOn ? 1 : 0) - BH) * (mOn ? 0.09 : 0.08);
    gravBoost += ((m.down ? 1.48 : 1.0) - gravBoost) * 0.12;

    if (m.on) {
      const L = TRL[TRL.length - 1];
      if (!L || Math.hypot(m.x - L.x, m.y - L.y) > 12) TRL.push({ x: m.x, y: m.y, t, s: 1 });
      else {
        L.t = t;
        L.s = 1;
      }
    }

    TRL = TRL.filter((q) => t - q.t < 3.4);
    if (TRL.length > 60) TRL = TRL.slice(-60);
    TR.fill(0);
    for (let k = 0; k < 24; k++) TR[k * 4 + 2] = -1e4;
    const n = TRL.length;
    for (let k = 0; k < Math.min(24, n); k++) {
      const q = TRL[n - 1 - Math.floor(k * Math.max(1, n / 24))];
      if (!q) break;
      TR[k * 4] = q.x;
      TR[k * 4 + 1] = q.y;
      TR[k * 4 + 2] = q.t;
      TR[k * 4 + 3] = q.s;
    }
  }

  function physics(t) {
    sUpdate(t);

    const rawVx = m.on ? m.x - m.px : 0;
    const rawVy = m.on ? m.y - m.py : 0;
    m.vx += (rawVx - m.vx) * 0.22;
    m.vy += (rawVy - m.vy) * 0.22;
    m.px = m.x;
    m.py = m.y;

    trail(t);
    curScale += (bhScale - curScale) * 0.14;

    // Clean camera trajectory: zoom through the S and pan toward Top-Right Milky Way (0.80*W, 0.24*H)
    const mwX = W * 0.8,
      mwY = H * 0.24;
    const sStep = Math.max(0, Math.min(1, (zoom - 0.12) / 0.76));
    const steerT = sStep * sStep * (3 - 2 * sStep);
    camZcX = Scx + (mwX - Scx) * steerT;
    camZcY = Scy + (mwY - Scy) * steerT;
    camPanX = (W * 0.5 - camZcX) * steerT * 0.78;
    camPanY = (H * 0.36 - camZcY) * steerT * 0.78;

    const R = Math.max(90, Math.min(W, H) * 0.13) * curScale * gravBoost;
    const RB = bhMode === 0 ? R * 2.95 : R * 2.65;
    const RB2 = RB * RB;
    const rHor = (bhMode === 0 ? 0.34 : 0.28) * R;
    const Wd = R * 0.95,
      Wd2 = Wd * Wd;

    const dd = m.on ? Math.hypot(m.x - Scx, m.y - Scy) / (Math.min(W, H) * 0.5) : 0;
    const goal = m.on ? Math.max(0, Math.min(1, (dd - 0.35) / 0.7)) : 0;
    LOOSE += (goal - LOOSE) * 0.04;
    const spread = Math.min(W, H) * 0.075 * LOOSE,
      shk = 4.5 * LOOSE;

    const recent = [];
    for (let k = TRL.length - 1; k >= 0 && recent.length < 10; k -= 2) {
      if (t - TRL[k].t < 2.6) recent.push(TRL[k]);
    }
    const cursorSpd = Math.hypot(m.vx, m.vy);

    for (let i = 0; i < NS; i++) {
      const ix = i * 2,
        iy = ix + 1;

      if (LIFE[i] < 0.0) {
        LIFE[i] = Math.min(0.0, LIFE[i] + 0.016);
      } else if (LIFE[i] < 1.0 && HEAT[i] < 0.25) {
        LIFE[i] = Math.min(1.0, LIFE[i] + 0.014);
      }
      if (EMBER[i] > 0.0) {
        EMBER[i] = Math.max(0.0, EMBER[i] - 0.015);
      }

      const x = P[ix],
        y = P[iy];
      let hx =
        HOME[ix] +
        Math.sin(t * 0.9 + HOME[iy] * 0.018) * 2.4 +
        OX[i] * spread +
        Math.sin(t * 9 + SEED[i] * 40) * shk;
      let hy =
        HOME[iy] +
        Math.sin(t * 1.2 + HOME[ix] * 0.02) * 4.0 +
        OY[i] * spread +
        Math.cos(t * 8 + SEED[i] * 30) * shk;

      let h = HEAT[i] * (EMBER[i] > 0.05 ? 0.976 : 0.955);
      let k = EMBER[i] > 0.05 ? 0.0045 : 0.024;
      let inBH = false;

      const dx = x - m.x,
        dy = y - m.y;
      const d2 = dx * dx + dy * dy;

      if (BH > 0.02 && d2 < RB2 && LIFE[i] >= 0.0) {
        inBH = true;
        const d = Math.sqrt(d2) + 0.01;
        const pull = (1 - d / RB) * BH;
        const nx = -dx / d,
          ny = -dy / d;
        const tx = -dy / d,
          ty = dx / d;

        // Gentle trailing cooling embers when moving away
        if (
          d > rHor * 1.08 &&
          d < rHor * 1.95 &&
          EMBER[i] <= 0.01 &&
          SEED[i] < 0.11 &&
          cursorSpd > 3.8
        ) {
          EMBER[i] = 1.0 + SEED[i] * 1.1;
          V[ix] += tx * 1.5 + m.vx * 0.11;
          V[iy] += ty * 1.5 + m.vy * 0.11;
          HEAT[i] = 0.72;
          inBH = false;
        } else {
          const grav = (0.85 + pull * 2.7) * pull;
          const spin = (bhMode === 0 ? 0.92 + pull * 1.65 : 0.72 + pull * 1.35) * pull;
          V[ix] += nx * grav + tx * spin;
          V[iy] += ny * grav + ty * spin;

          h = Math.max(h, Math.min(0.68, pull * 0.88));
          k = 0.0018;

          if (d < rHor * 1.68) {
            const hf = Math.max(0.0, (d - rHor * 0.72) / (rHor * 0.96));
            LIFE[i] = Math.min(LIFE[i], hf);
            h *= Math.min(1.0, hf * 1.25);
          }

          if (d < rHor * 0.74 || LIFE[i] <= 0.02) {
            if (bhMode === 1 && bhJets > 0.5 && SEED[i] < 0.16) {
              const poleDir = i % 2 === 0 ? -1 : 1;
              P[ix] = m.x + (Math.random() - 0.5) * rHor * 0.4;
              P[iy] = m.y + poleDir * rHor * 1.05;
              V[ix] = (Math.random() - 0.5) * 1.1;
              V[iy] = poleDir * (6.5 + SEED[i] * 5.5);
              HEAT[i] = 0.82;
              LIFE[i] = 0.9;
              EMBER[i] = 0.0;
              continue;
            }
            // Carved Void Scar before silently regrowing at HOME
            P[ix] = hx + (Math.random() - 0.5) * 14;
            P[iy] = hy + (Math.random() - 0.5) * 14;
            V[ix] = 0;
            V[iy] = 0;
            HEAT[i] = 0;
            EMBER[i] = 0;
            LIFE[i] = -(1.3 + SEED[i] * 1.1);
            continue;
          }
        }
      }

      if (!inBH && LIFE[i] >= 0.0 && recent.length > 0) {
        let slow = 1.0;
        for (let qIdx = 0; qIdx < recent.length; qIdx++) {
          const q = recent[qIdx];
          const ex = HOME[ix] - q.x,
            ey = HOME[iy] - q.y;
          const e2 = ex * ex + ey * ey;
          if (e2 < Wd2) {
            const age = t - q.t;
            const ed = Math.sqrt(e2) + 0.01;
            const f = (1 - ed / Wd) * Math.exp(-age * 1.15);
            hx += (ex / ed) * f * 28;
            hy += (ey / ed) * f * 28;
            slow = Math.min(slow, 0.25 + age * 0.28);
            h = Math.max(h, f * 0.4);
          }
        }
        k *= slow;
      }

      if (EMBER[i] > 0.05) {
        h = Math.max(h, Math.min(0.75, EMBER[i] * 0.36));
      }

      const dm = inBH ? 0.865 : EMBER[i] > 0.05 ? 0.945 : 0.9;
      V[ix] = (V[ix] + (hx - x) * k) * dm;
      V[iy] = (V[iy] + (hy - y) * k) * dm;
      P[ix] = x + V[ix];
      P[iy] = y + V[iy];
      HEAT[i] = h;
    }
  }

  let zoom = 0;
  const copy = root.querySelector("#copy"),
    status = root.querySelector("#status"),
    hint = root.querySelector("#hint"),
    hero = root.querySelector("#hero");

  function draw(t) {
    gl.clearColor(0.02, 0.016, 0.035, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const fade = 1 - Math.max(0, zoom - 0.86) / 0.14;
    const rad = Math.max(90, Math.min(W, H) * 0.13) * curScale;

    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(progB);
    gl.bindBuffer(gl.ARRAY_BUFFER, bufB);
    gl.enableVertexAttribArray(LB.a0);
    gl.vertexAttribPointer(LB.a0, 4, gl.FLOAT, false, 56, 0);
    gl.enableVertexAttribArray(LB.a1);
    gl.vertexAttribPointer(LB.a1, 4, gl.FLOAT, false, 56, 16);
    gl.enableVertexAttribArray(LB.a2);
    gl.vertexAttribPointer(LB.a2, 3, gl.FLOAT, false, 56, 32);
    gl.enableVertexAttribArray(LB.a3);
    gl.vertexAttribPointer(LB.a3, 3, gl.FLOAT, false, 56, 44);
    gl.uniform2f(UB.res, W, H);
    gl.uniform1f(UB.dpr, DPR);
    gl.uniform1f(UB.zoom, zoom);
    gl.uniform1f(UB.fade, fade);
    gl.uniform2f(UB.sc, Scx, Scy);
    gl.uniform2f(UB.zc, camZcX, camZcY);
    gl.uniform2f(UB.pan, camPanX, camPanY);
    gl.uniform1f(UB.t, reduce ? 0 : t);
    gl.uniform1f(UB.rad, rad);
    gl.uniform4fv(UB.tr, TR);
    gl.uniform1f(UB.bh, BH);
    gl.uniform2f(UB.mouse, m.x, m.y);
    gl.uniform1f(UB.gravBoost, gravBoost);
    gl.uniform1f(UB.uMode, bhMode);
    gl.drawArrays(gl.POINTS, 0, NB);
    gl.disableVertexAttribArray(LB.a0);
    gl.disableVertexAttribArray(LB.a1);
    gl.disableVertexAttribArray(LB.a2);
    gl.disableVertexAttribArray(LB.a3);

    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = 0; i < NS; i++) {
      const j = i * 8;
      BUF[j] = P[i * 2];
      BUF[j + 1] = P[i * 2 + 1];
      BUF[j + 2] = V[i * 2];
      BUF[j + 3] = V[i * 2 + 1];
      BUF[j + 4] = COL[i];
      BUF[j + 5] = HEAT[i];
      BUF[j + 6] = LIT[i] * Math.max(0.0, LIFE[i]);
      BUF[j + 7] = SZ[i];
    }
    gl.useProgram(progA);
    gl.bindBuffer(gl.ARRAY_BUFFER, bufA);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, BUF);
    gl.enableVertexAttribArray(LA.aPosVel);
    gl.vertexAttribPointer(LA.aPosVel, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(LA.aAttr);
    gl.vertexAttribPointer(LA.aAttr, 4, gl.FLOAT, false, 32, 16);
    gl.uniform2f(UA.res, W, H);
    gl.uniform1f(UA.dpr, DPR);
    gl.uniform1f(UA.zoom, zoom);
    gl.uniform1f(UA.fade, fade);
    gl.uniform2f(UA.sc, Scx, Scy);
    gl.uniform2f(UA.zc, camZcX, camZcY);
    gl.uniform2f(UA.pan, camPanX, camPanY);
    gl.uniform1f(UA.halo, 1);
    gl.drawArrays(gl.POINTS, 0, NS);
    gl.uniform1f(UA.halo, 0);
    gl.drawArrays(gl.POINTS, 0, NS);
    gl.disableVertexAttribArray(LA.aPosVel);
    gl.disableVertexAttribArray(LA.aAttr);

    if (BH > 0.01 && !reduce) {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(progBH);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufBH);
      gl.enableVertexAttribArray(LBH.aPos);
      gl.vertexAttribPointer(LBH.aPos, 2, gl.FLOAT, false, 8, 0);
      gl.uniform2f(UBH.res, W, H);
      gl.uniform2f(UBH.mouse, m.x, m.y);
      gl.uniform2f(UBH.mvel, m.vx, m.vy);
      gl.uniform1f(UBH.t, t);
      gl.uniform1f(UBH.rad, rad);
      gl.uniform1f(UBH.bh, BH);
      gl.uniform1f(UBH.zoom, zoom);
      gl.uniform1f(UBH.gravBoost, gravBoost);
      gl.uniform1f(UBH.uMode, bhMode);
      gl.uniform1f(UBH.uJets, bhJets);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.disableVertexAttribArray(LBH.aPos);
    }
  }

  /* ---------- Toned-Down Multi-State Singularity Cursor ---------- */
  const curEl = root.querySelector("#cur");
  const curRing = curEl.querySelector(".cur-ring");
  const curCore = curEl.querySelector(".cur-core");
  const curIbeam = curEl.querySelector(".cur-ibeam");
  const curGrab = curEl.querySelector(".cur-grab");
  const finePtr = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
  const CUR = {
    cx: -1e4,
    cy: -1e4,
    rx: -1e4,
    ry: -1e4,
    rw: 38,
    rh: 38,
    trw: 38,
    trh: 38,
    hoverEl: null,
    hoverKind: "space",
    vis: false,
  };
  if (finePtr) {
    document.documentElement.classList.add("has-cur");
    const classifyTarget = (el) => {
      if (drag) return { kind: "grabbing", el: gc };
      if (!el || el === document.documentElement || el === document.body)
        return { kind: "space", el: null };
      const globe = el.closest("#globe");
      if (globe) return { kind: "grab", el: globe };
      const link = el.closest("a, button, .cta, .ghost, .back-top");
      if (link) return { kind: "link", el: link };
      const txt = el.closest("h1, h2, p, .kick, .clock, .status b, #next .mono");
      if (txt) return { kind: "text", el: txt };
      return { kind: "space", el: null };
    };
    on(
      window,
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        CUR.cx = e.clientX;
        CUR.cy = e.clientY;
        if (CUR.rx < -5000) {
          CUR.rx = CUR.cx;
          CUR.ry = CUR.cy;
        }
        const hit = classifyTarget(e.target);
        CUR.hoverKind = hit.kind;
        CUR.hoverEl = hit.el;
        if (!CUR.vis) {
          CUR.vis = true;
          curEl.classList.add("vis");
        }
      },
      { passive: true }
    );
    on(
      window,
      "pointerdown",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const hit = classifyTarget(e.target);
        CUR.hoverKind = hit.kind;
        CUR.hoverEl = hit.el;
      },
      { passive: true }
    );
    on(
      window,
      "pointerup",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const el = document.elementFromPoint(CUR.cx, CUR.cy);
        const hit = classifyTarget(el);
        CUR.hoverKind = hit.kind;
        CUR.hoverEl = hit.el;
      },
      { passive: true }
    );
    on(document, "pointerleave", () => {
      CUR.vis = false;
      curEl.classList.remove("vis");
    });
    on(window, "blur", () => {
      CUR.vis = false;
      curEl.classList.remove("vis");
    });
  }

  function updateCursor() {
    if (!finePtr || !CUR.vis) return;
    let mode = drag ? "grabbing" : CUR.hoverKind;
    if (mode === "space" && zoom >= 0.72) mode = "page";

    let tx = CUR.cx,
      ty = CUR.cy;
    if (mode === "link" && CUR.hoverEl) {
      const r = CUR.hoverEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        tx = r.left + r.width * 0.5;
        ty = r.top + r.height * 0.5;
        CUR.trw = Math.max(46, r.width + 14);
        CUR.trh = Math.max(32, r.height + 10);
      } else {
        CUR.trw = 50;
        CUR.trh = 50;
      }
    } else if (mode === "grab" || mode === "grabbing") {
      const r = gc.getBoundingClientRect();
      tx = r.left + r.width * 0.5;
      ty = r.top + r.height * 0.5;
      const szG = mode === "grabbing" ? r.width + 14 : r.width + 10;
      CUR.trw = szG;
      CUR.trh = szG;
    } else if (mode === "page") {
      CUR.trw = 24;
      CUR.trh = 24;
    } else {
      const szS = m.down ? 24 : 38;
      CUR.trw = szS;
      CUR.trh = szS;
    }

    const ease = mode === "link" || mode === "grab" || mode === "grabbing" ? 0.28 : 0.24;
    CUR.rx += (tx - CUR.rx) * ease;
    CUR.ry += (ty - CUR.ry) * ease;
    CUR.rw += (CUR.trw - CUR.rw) * 0.24;
    CUR.rh += (CUR.trh - CUR.rh) * 0.24;

    curEl.dataset.mode = mode;
    curEl.dataset.boost = m.down && mode === "space" ? "1" : "0";

    curCore.style.transform = `translate3d(${CUR.cx}px, ${CUR.cy}px, 0) translate(-50%, -50%)`;
    curIbeam.style.transform = `translate3d(${CUR.cx}px, ${CUR.cy}px, 0) translate(-50%, -50%) scaleY(${mode === "text" ? 1 : 0.7})`;
    curGrab.style.transform = `translate3d(${CUR.cx}px, ${CUR.cy}px, 0) translate(-50%, -50%) scale(${mode === "grabbing" ? 0.84 : 1})`;
    curRing.style.width = `${CUR.rw.toFixed(1)}px`;
    curRing.style.height = `${CUR.rh.toFixed(1)}px`;
    curRing.style.transform = `translate3d(${CUR.rx}px, ${CUR.ry}px, 0) translate(-50%, -50%)`;
  }

  let last = performance.now();
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    const sp = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight - innerHeight)));
    zoom += (sp - zoom) * (reduce ? 1 : 0.12);
    hint.style.opacity = String(1 - Math.min(1, zoom * 5));
    copy.style.opacity = String(1 - Math.min(1, zoom * 3));
    copy.style.transform = `translateY(${-zoom * 120}px)`;
    status.style.opacity = String(1 - Math.min(1, zoom * 4));

    if (gl && zoom < 0.999) {
      if (!reduce) physics(t);
      draw(t);
    } else if (gl) {
      gl.clearColor(0.02, 0.016, 0.035, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }

    drawGlobe(t);
    updateHead(now, dt);
    updateCursor();
    raf = requestAnimationFrame(frame);
  }

  build();
  let rt;
  on(window, "resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      build();
      gsize();
    }, 150);
  });
  renderHead();
  raf = requestAnimationFrame(frame);
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    clearInterval(clk);
    clearTimeout(rt);
    for (const [t, e, f, o] of ls) t.removeEventListener(e, f, o);
    document.documentElement.classList.remove("has-cur");
  };
}
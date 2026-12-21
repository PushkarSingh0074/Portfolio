import { useEffect, useRef, useState } from "react";

// Harvey's hologram, ported from Harvey's own app (cloud/app/src/Ring.tsx, itself from the desktop hologram.py):
// lit outer bezel with its dial, a four-segment ring turning one way, a dashed ring turning the other, the inner
// ring and the pulsing reactor core. Static parts are drawn once per state into offscreen layers; a state change
// cross-fades. Here it cycles through Harvey's states on a timer, since nobody is talking to it.

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Steps through [state, ms] pairs forever (stays on the first one for reduced motion). */
export function useCycle(steps) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still()) return;
    const id = setTimeout(() => setI((i + 1) % steps.length), steps[i][1]);
    return () => clearTimeout(id);
  }, [i, steps]);
  return steps[i][0];
}

const GOLD = [255, 196, 64], GOLD_BRIGHT = [255, 226, 140], GOLD_WARM = [255, 212, 112];
const AMBER = [255, 166, 58], WHITE_HOT = [255, 244, 214], ERROR_TINT = [220, 78, 58], GOLD_SLEEP = [206, 152, 52];
const ROSE = [255, 110, 170];
const PARAMS = {
  idle: { tint: GOLD, inten: 1, a: 5, b: -8, hz: 0.25, depth: 0.25 },
  listening: { tint: GOLD_WARM, inten: 1, a: 12, b: -18, hz: 0.7, depth: 0.35, overlay: "listening" },
  thinking: { tint: AMBER, inten: 1, a: 26, b: -40, hz: 1.1, depth: 0.3, overlay: "processing" },
  speaking: { tint: GOLD_BRIGHT, inten: 1, a: 9, b: -13, hz: 0, depth: 0.85, overlay: "speaking" },
  approval: { tint: AMBER, inten: 0.95, a: 4, b: -6, hz: 0.6, depth: 0.5 },
  error: { tint: ERROR_TINT, inten: 0.8, a: 0, b: 0, hz: 0.4, depth: 0.45 },
  sleeping: { tint: GOLD_SLEEP, inten: 0.58, a: 2, b: -3, hz: 0.22, depth: 0.55 },
  interrupted: { tint: WHITE_HOT, inten: 1, a: 40, b: -60, hz: 2.5, depth: 0.8, overlay: "interrupted" },
  // Playing music: gold outside, rose inner rings, rings turning a little faster, a sound wave between them.
  music: { tint: GOLD_BRIGHT, inner: ROSE, inten: 1, a: 9, b: -14, hz: 2, depth: 0.45, overlay: "music" },
};
const TAU = Math.PI * 2, RAD = Math.PI / 180, LIGHT = -55;
const mix = (a, b, f) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, f))));
const shade = (deg) => 0.32 + 0.68 * ((Math.cos((deg - LIGHT) * RAD) + 1) / 2);
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

function layer(px, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = px;
  draw(c.getContext("2d"));
  return c;
}
function litArc(g, cx, r, col, alpha, w, start = 0, end = 360, segs = 1, floor = 0) {
  const step = (end - start) / segs, over = segs > 1 ? step * 0.12 : 0;
  g.lineWidth = w;
  for (let i = 0; i < segs; i++) {
    const a0 = start + i * step, f = floor + (1 - floor) * shade(a0 + step / 2);
    g.strokeStyle = rgba(mix([12, 9, 4], col, f), alpha * (0.45 + 0.55 * f));
    g.beginPath(); g.arc(cx, cx, r, a0 * RAD, (a0 + step + over) * RAD); g.stroke();
  }
}
function specular(g, cx, r, w, span, peak) {
  g.lineWidth = w;
  for (const [sf, af] of [[1, 0.3], [0.55, 0.65], [0.25, 1]]) {
    const h = (span / 2) * sf;
    g.strokeStyle = rgba(WHITE_HOT, peak * af);
    g.beginPath(); g.arc(cx, cx, r, (LIGHT - h) * RAD, (LIGHT + h) * RAD); g.stroke();
  }
}
function glow(g, k, col, alpha, blur, path, w) {
  g.save(); g.filter = `blur(${blur * k}px)`; g.strokeStyle = rgba(col, alpha); g.lineWidth = w * k;
  g.beginPath(); path(); g.stroke(); g.restore();
}

function buildKit(px, s) {
  const p = PARAMS[s], cx = px / 2, u = (cx * 0.92) / 100, k = px / 256;
  const A = (v) => (v / 255) * p.inten;
  const stat = layer(px, (g) => {
    const outer = 96 * u;
    glow(g, k, p.tint, A(150), 2.2, () => g.arc(cx, cx, outer, 0, TAU), 5);
    litArc(g, cx, outer, p.tint, A(255), 1.6 * k, 0, 360, 36, 0.6);
    specular(g, cx, outer, 1.6 * k, 80, A(240));
    g.lineWidth = 0.6 * k; g.strokeStyle = rgba(p.tint, A(38)); g.beginPath(); g.arc(cx, cx, 99 * u, 0, TAU); g.stroke();
    for (let i = 0; i < 72; i++) {
      const deg = i * 5, ang = deg * RAD, major = i % 6 === 0, r0 = (major ? 88 : 91.5) * u, r1 = 94.5 * u;
      g.lineWidth = (major ? 1.6 : 0.7) * k;
      g.strokeStyle = rgba(p.tint, A((major ? 200 : 80) * (0.55 + 0.45 * shade(deg))));
      g.beginPath(); g.moveTo(cx + r0 * Math.cos(ang), cx + r0 * Math.sin(ang)); g.lineTo(cx + r1 * Math.cos(ang), cx + r1 * Math.sin(ang)); g.stroke();
    }
    const inner = 42 * u;
    const ink = p.inner ?? p.tint; // the inner rings' colour (rose while music plays)
    glow(g, k, ink, A(p.inner ? 120 : 70), 2.2, () => g.arc(cx, cx, inner, 0, TAU), 3);
    litArc(g, cx, inner, p.inner ?? mix(GOLD, p.tint, 0.4), A(235), (p.inner ? 1.2 : 0.8) * k, 0, 360, 18, 0.45);
    specular(g, cx, inner, 0.8 * k, 60, A(200));
    g.lineWidth = 0.6 * k; g.strokeStyle = rgba(ink, A(p.inner ? 90 : 42)); g.beginPath(); g.arc(cx, cx, 31 * u, 0, TAU); g.stroke();
  });
  const a = layer(px, (g) => {
    const r = 78 * u;
    let start = 0;
    for (const [span, gap] of [[104, 16], [58, 12], [34, 18], [100, 18]]) {
      glow(g, k, p.tint, A(150), 2, () => g.arc(cx, cx, r, start * RAD, (start + span) * RAD), 6);
      litArc(g, cx, r, p.tint, A(250), 2.6 * k, start, start + span, 4);
      start += span + gap;
    }
    g.lineWidth = 0.8 * k; g.strokeStyle = rgba(p.tint, A(150));
    for (const mid of [40, 220]) { g.beginPath(); g.arc(cx, cx, 73 * u, (mid - 14) * RAD, (mid + 14) * RAD); g.stroke(); }
  });
  const b = layer(px, (g) => {
    g.lineWidth = 1.6 * k;
    for (let i = 0; i < 24; i++) {
      const a0 = i * 15;
      g.strokeStyle = rgba(p.tint, A(i % 6 === 0 ? 210 : 120));
      g.beginPath(); g.arc(cx, cx, 62 * u, a0 * RAD, (a0 + (i % 6 === 0 ? 10 : 6)) * RAD); g.stroke();
    }
  });
  return { stat, a, b, p };
}

const pulse = (t, s, p, level) => {
  const wave = s === "speaking"
    ? Math.max(level, Math.abs(Math.sin(TAU * 1.9 * t) * Math.sin(TAU * 0.43 * t + 1.1)))
    : 0.5 + 0.5 * Math.sin(TAU * p.hz * t);
  return (1 - p.depth) * 0.6 + p.depth * wave;
};
// A pretend voice level for listening / speaking, since there is no microphone here.
const fakeLevel = (s, t) => (s === "listening" || s === "speaking" || s === "music" ? 0.35 + 0.35 * Math.abs(Math.sin(t * 5.3) * Math.sin(t * 1.7 + 0.6)) : 0);

export default function HarveyRing({ state = "idle", size = 220 }) {
  const cv = useRef(null);
  const want = useRef(state);
  want.current = state;

  useEffect(() => {
    const c = cv.current;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.round(size * dpr);
    c.width = c.height = px;
    const g = c.getContext("2d");
    const kits = new Map();
    const kit = (s) => kits.get(s) || kits.set(s, buildKit(px, s)).get(s);
    const noMotion = still();
    let raf = 0, rotA = 0, rotB = 0, last = 0, cur = want.current, prev = null, since = 0;

    const frame = (s, alpha, t) => {
      const K = kit(s), p = K.p, cx = px / 2, u = (cx * 0.92) / 100, k = px / 256, L = fakeLevel(s, t);
      g.globalAlpha = alpha;
      g.drawImage(K.stat, 0, 0);
      for (const [img, rot] of [[K.a, p.a ? rotA : 0], [K.b, p.b ? rotB : 0]]) {
        g.save(); g.translate(cx, cx); g.rotate(rot * RAD); g.drawImage(img, -cx, -cx); g.restore();
      }
      const lvl = pulse(t, s, p, L), tint = p.tint;
      if (p.overlay === "listening" || p.overlay === "interrupted") {
        const fast = p.overlay === "interrupted";
        g.lineWidth = 0.8 * k;
        for (let i = 0; i < 2; i++) {
          const ph = (t / (fast ? 0.8 : 2.4) + i / 2) % 1, r = (44 + 48 * ph) * u;
          g.strokeStyle = rgba(tint, ((fast ? 220 : 150) / 255) * (1 - ph) ** 1.5); g.beginPath(); g.arc(cx, cx, r, 0, TAU); g.stroke();
        }
      }
      if (p.overlay === "listening") {
        g.lineWidth = 1.6 * k;
        for (let i = 0; i < 16; i++) {
          const ang = i * 22.5 * RAD;
          const wob = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (2.2 + 0.15 * (i % 5)) + i * 0.9));
          const lev = Math.min(1, wob * (0.55 + L * 0.9)), r0 = 15 * u, r1 = r0 + 11 * u * lev;
          g.strokeStyle = rgba(tint, 0.6 + 0.4 * lev);
          g.beginPath(); g.moveTo(cx + r0 * Math.cos(ang), cx + r0 * Math.sin(ang)); g.lineTo(cx + r1 * Math.cos(ang), cx + r1 * Math.sin(ang)); g.stroke();
        }
      } else if (p.overlay === "processing") {
        const head = (t * 200) % 360;
        g.lineWidth = 2.4 * k;
        [255, 190, 120, 60].forEach((al, i) => {
          g.strokeStyle = rgba(tint, al / 255);
          g.beginPath(); g.arc(cx, cx, 69 * u, (head - 16 * (i + 1)) * RAD, (head - 16 * i) * RAD); g.stroke();
        });
      } else if (p.overlay === "speaking") {
        g.lineWidth = 1.6 * k;
        for (const [extra, al] of [[0, 90 + 140 * lvl], [5, 55 * lvl]]) {
          g.strokeStyle = rgba(tint, al / 255); g.beginPath(); g.arc(cx, cx, (47 + 4 * lvl + extra) * u, 0, TAU); g.stroke();
        }
      } else if (p.overlay === "music") {
        // A sound wave running round the ring and a fainter echo, plus equalizer ticks on the outer dial.
        for (const [base, amp, n, speed, w, al] of [[53, 4.2, 14, 1.6, 1.8, 0.95], [53, 2.6, 22, -2.3, 1, 0.45]]) {
          g.lineWidth = w * k; g.strokeStyle = rgba(p.inner ?? tint, al); g.beginPath();
          for (let i = 0; i <= 180; i++) {
            const th = (i / 180) * TAU;
            const env = 0.55 + 0.45 * Math.sin(th * 3 + t * 1.3) * Math.sin(t * 2.1 + th);
            const r = (base + amp * (0.6 + 0.4 * lvl) * env * Math.sin(n * th + t * speed * 3)) * u;
            const x = cx + r * Math.cos(th), y = cx + r * Math.sin(th);
            if (i) g.lineTo(x, y); else g.moveTo(x, y);
          }
          g.closePath(); g.stroke();
        }
        g.lineWidth = 1.4 * k;
        for (let i = 0; i < 48; i++) {
          const ang = (i * 7.5 - 90) * RAD;
          const lev = 0.5 + 0.5 * Math.sin(t * (3 + (i % 7) * 0.45) + i * 1.7);
          const r0 = 83 * u, r1 = r0 + (1.5 + 4 * lev * (0.6 + 0.4 * lvl)) * u;
          g.strokeStyle = rgba(tint, 0.35 + 0.5 * lev);
          g.beginPath(); g.moveTo(cx + r0 * Math.cos(ang), cx + r0 * Math.sin(ang)); g.lineTo(cx + r1 * Math.cos(ang), cx + r1 * Math.sin(ang)); g.stroke();
        }
      }
      const coreR = (6.5 + 2.5 * lvl) * u, glowR = coreR * (1.7 + 0.8 * lvl);
      const gr = g.createRadialGradient(cx, cx, 0, cx, cx, glowR * 1.6);
      gr.addColorStop(0, rgba(tint, ((45 + 60 * lvl) / 255) * p.inten * 1.6)); gr.addColorStop(1, rgba(tint, 0));
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cx, glowR * 1.6, 0, TAU); g.fill();
      g.lineWidth = 0.9 * k; g.strokeStyle = rgba(mix(GOLD, tint, 0.35 + 0.3 * lvl), p.inten);
      g.beginPath(); g.arc(cx, cx, coreR, 0, TAU); g.stroke();
      g.fillStyle = rgba(WHITE_HOT, ((200 + 55 * lvl) / 255) * p.inten);
      g.beginPath(); g.arc(cx, cx, coreR * 0.45, 0, TAU); g.fill();
      g.globalAlpha = 1;
    };

    const draw = (ms) => {
      const t = noMotion ? 0.6 : ms / 1000;
      const dt = last ? Math.min(0.05, t - last) : 0;
      last = t;
      if (want.current !== cur) { prev = cur; cur = want.current; since = t; }
      const p = kit(cur).p;
      rotA = (rotA + dt * p.a) % 360;
      rotB = (rotB + dt * p.b) % 360;
      g.clearRect(0, 0, px, px);
      const blend = prev ? Math.min(1, (t - since) / 0.25) : 1;
      if (prev && blend < 1) frame(prev, 1 - blend, t);
      else prev = null;
      frame(cur, blend, t);
      if (!noMotion) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return <canvas ref={cv} style={{ width: size, height: size, display: "block" }} aria-hidden="true" />;
}

import { useEffect, useRef } from "react";

// Cora's orb, ported from Cora's own Ring (app/src/Ring.tsx): tick halo, counter-rotating arcs, dashed orbit,
// particles, holographic core and the "C", on Cora's navy. Colours ease between states.
const TAU = Math.PI * 2;
const CYAN = [34, 211, 255];
const FIXED = { approval: [255, 176, 32] };
const SPEED = { idle: 0.35, listening: 0.6, thinking: 2.2, speaking: 0.8, approval: 0.25, music: 1.0 };
const ROSE = "255,110,170";
const fakeLevel = (s, t) => (s === "listening" || s === "speaking" ? 0.45 + 0.4 * Math.abs(Math.sin(t * 5.3) * Math.sin(t * 1.7 + 0.6)) : 0);

export default function CoraOrb({ state = "idle", size = 64 }) {
  const cv = useRef(null);
  const want = useRef(state);
  want.current = state;

  useEffect(() => {
    const c = cv.current;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    c.width = c.height = Math.round(size * dpr);
    const g = c.getContext("2d");
    const cx = size / 2;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * TAU + i, v: 0.12 + (i % 5) * 0.05, r: 0.8 + (i % 6) * 0.06, s: 0.7 + (i % 3) * 0.45 }));
    const col = [...CYAN];
    let raf = 0, last = 0, spin = 0, lv = 0, prev = want.current, since = -10;

    const draw = (ms) => {
      const s = want.current;
      const t = still ? 0 : ms / 1000;
      const dt = last ? Math.min(0.05, t - last) : 0;
      last = t;
      if (s !== prev) { prev = s; since = t; }
      lv += (fakeLevel(s, t) - lv) * 0.25;
      const L = still ? 0 : lv;
      spin += dt * SPEED[s];
      const target = FIXED[s] || CYAN;
      for (let i = 0; i < 3; i++) col[i] += (target[i] - col[i]) * (still ? 1 : 0.08);
      const rgb = col.map(Math.round).join(",");
      const rgba = (a) => `rgba(${rgb},${Math.max(0, Math.min(1, a))})`;
      const breathe = still ? 0.5 : Math.sin(t * 1.3) * 0.5 + 0.5;
      // Music has no audio level here, so the beat is synthetic (about 2 pulses a second), as in Cora's own ring.
      const beat = still ? 0.6 : 0.55 * Math.sin(6.6 * t) ** 2 + 0.45 * Math.sin(3.1 * t + 1) ** 2;
      const dim = s === "idle" ? 0.85 + breathe * 0.15 : s === "approval" ? 0.8 + breathe * 0.2 : s === "music" ? 0.85 + 0.15 * beat : 1;
      const pulse = s === "listening" || s === "speaking" ? L : 0;
      const R = size * 0.27 * (1 + pulse * 0.09), O = size * 0.42, lw = Math.max(0.6, size * 0.004);

      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, size, size);
      g.fillStyle = "#050b14";
      g.beginPath(); g.arc(cx, cx, cx, 0, TAU); g.fill();
      g.lineCap = "round";

      const bg = g.createRadialGradient(cx, cx, R * 0.3, cx, cx, size * 0.5);
      bg.addColorStop(0, rgba(0.25 * dim + pulse * 0.15)); bg.addColorStop(0.55, rgba(0.06 * dim)); bg.addColorStop(1, rgba(0));
      g.fillStyle = bg; g.fillRect(0, 0, size, size);

      const rot = spin * 0.18;
      for (const major of [false, true]) {
        g.beginPath();
        for (let i = major ? 0 : 1; i < 72; i += major ? 6 : 1) {
          if (!major && i % 6 === 0) continue;
          const a = (i / 72) * TAU + rot;
          let len = size * (major ? 0.018 : 0.008);
          if (s === "listening") len += size * 0.055 * L * (0.4 + 0.6 * Math.sin(i * 1.7 + t * 9) ** 2);
          if (s === "speaking") len += size * 0.045 * L * (0.4 + 0.6 * Math.sin(i * 0.9 - t * 7) ** 2);
          if (s === "music") len += size * 0.04 * beat * (0.25 + 0.75 * Math.abs(Math.sin(1.3 * i + 5 * t)));
          g.moveTo(cx + Math.cos(a) * (O - len), cx + Math.sin(a) * (O - len));
          g.lineTo(cx + Math.cos(a) * (O + len * 0.35), cx + Math.sin(a) * (O + len * 0.35));
        }
        g.lineWidth = lw; g.strokeStyle = rgba((major ? 0.7 : 0.3) * dim); g.stroke();
      }

      g.lineWidth = lw; g.strokeStyle = rgba(0.25 * dim);
      g.beginPath(); g.arc(cx, cx, O, 0, TAU); g.stroke();
      g.setLineDash([size * 0.006, size * 0.022]); g.lineDashOffset = spin * size * 0.05;
      g.strokeStyle = rgba(0.45 * dim);
      g.beginPath(); g.arc(cx, cx, R * 1.32, 0, TAU); g.stroke();
      g.setLineDash([]);

      const arcs = [
        [O + size * 0.022, 1.0, 0, 0.9, 0.009], [O + size * 0.022, 1.0, Math.PI, 0.5, 0.009],
        [O - size * 0.035, -0.7, 0.6, 1.4, 0.004], [O - size * 0.035, -0.7, 3.4, 0.35, 0.004],
        [R * 1.16, 1.6, 1.2, 0.6, 0.012], [R * 1.16, 1.6, 1.2 + TAU / 3, 0.6, 0.012], [R * 1.16, 1.6, 1.2 + (2 * TAU) / 3, 0.6, 0.012],
      ];
      for (const [r, v, a0, len, w] of arcs) {
        const a = a0 + spin * v;
        g.lineWidth = Math.max(0.8, size * w); g.strokeStyle = rgba((w > 0.008 ? 0.9 : 0.6) * dim);
        g.beginPath(); g.arc(cx, cx, r, a, a + len); g.stroke();
      }

      const fast = s === "thinking" ? 4 : s === "listening" ? 1.8 : 1;
      for (const p of parts) {
        p.a += dt * p.v * fast * p.s;
        const rr = R * 1.1 + ((O - R * 1.1) * (p.r - 0.8)) / 0.3 + Math.sin(t * p.s + p.a * 3) * size * 0.012;
        g.fillStyle = rgba((0.3 + 0.6 * Math.sin(t * 2 * p.s + p.a) ** 2) * dim);
        g.beginPath(); g.arc(cx + Math.cos(p.a) * rr, cx + Math.sin(p.a) * rr, Math.max(0.5, size * 0.005 * p.s), 0, TAU); g.fill();
      }

      if (s === "thinking") { // scanning comet on the core ring
        const a = spin * 1.4;
        g.lineWidth = size * 0.022;
        for (let i = 0; i < 12; i++) {
          g.strokeStyle = `rgba(200,248,255,${0.9 * (1 - i / 12)})`;
          g.beginPath(); g.arc(cx, cx, R, a - i * 0.06, a - i * 0.06 + 0.08); g.stroke();
        }
      }
      if ((s === "speaking" || s === "listening") && !still) { // ripples out (speaking) or in (listening)
        g.lineWidth = Math.max(0.6, size * 0.005);
        for (let i = 0; i < 4; i++) {
          const p = (t * 0.55 + i / 4) % 1, q = s === "speaking" ? p : 1 - p;
          g.strokeStyle = rgba((s === "speaking" ? 1 - p : p) * (0.1 + L * 0.55));
          g.beginPath(); g.arc(cx, cx, R + q * size * (0.1 + L * 0.05), 0, TAU); g.stroke();
        }
      }
      if (s === "music") { // a rose sound wave between the arc trio and the dashed ring, plus a fainter echo
        for (const [off, ph, a0, a1, w, al] of [[0, 0, 0.006, 0.014, 0.006, 0.85], [0.012, 0.9, 0.004, 0.01, 0.004, 0.3]]) {
          const A = size * (a0 + a1 * beat), base = R * 1.24 + size * off, rot = spin * 0.3;
          g.lineWidth = size * w; g.strokeStyle = `rgba(${ROSE},${al})`; g.beginPath();
          for (let i = 0; i <= 160; i++) {
            const th = (i / 160) * TAU;
            const r = base + A * (0.6 * Math.sin(9 * th + 4 * t + ph) + 0.4 * Math.sin(14 * th - 6 * t + ph));
            const x = cx + r * Math.cos(th + rot), y = cx + r * Math.sin(th + rot);
            if (i) g.lineTo(x, y); else g.moveTo(x, y);
          }
          g.closePath(); g.stroke();
        }
      }
      const ft = t - since; // state-change flash
      if (ft >= 0 && ft < 0.7 && !still) {
        g.lineWidth = size * 0.008; g.strokeStyle = rgba((1 - ft / 0.7) * 0.7);
        g.beginPath(); g.arc(cx, cx, Math.min(cx, R + ft * size * 0.3), 0, TAU); g.stroke();
      }

      const core = g.createRadialGradient(cx, cx - R * 0.3, 0, cx, cx, R);
      core.addColorStop(0, rgba(0.35 * dim + pulse * 0.25)); core.addColorStop(0.7, rgba(0.1 * dim)); core.addColorStop(1, rgba(0.02));
      g.fillStyle = core;
      g.beginPath(); g.arc(cx, cx, R * 0.94, 0, TAU); g.fill();
      for (const [w, a] of [[0.07, 0.08 + pulse * 0.08], [0.035, 0.22 * dim], [0.018, 0.5 + 0.45 * dim]]) {
        g.lineWidth = size * w; g.strokeStyle = rgba(a);
        g.beginPath(); g.arc(cx, cx, R, 0, TAU); g.stroke();
      }

      g.shadowColor = rgba(dim); g.shadowBlur = size * 0.04;
      g.fillStyle = `rgba(${s === "approval" ? "255,226,160" : "215,250,255"},${0.6 + 0.4 * dim})`;
      g.font = `600 ${size * 0.26}px Inter, "Segoe UI", system-ui, sans-serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("C", cx, cx + size * 0.008);
      g.shadowBlur = 0;

      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return <canvas ref={cv} className="sub-logo" style={{ width: size, height: size }} role="img" aria-label={`Cora: ${state}`} />;
}

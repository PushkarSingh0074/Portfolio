import { useEffect, useRef } from "react";

// Cora's orb (idle state), ported from Cora's own Ring: tick halo, counter-rotating arcs,
// dashed orbit, particles, holographic core and the "C", on Cora's navy.
const TAU = Math.PI * 2;
const RGB = "34,211,255";

export default function CoraOrb({ size = 64 }) {
  const cv = useRef(null);

  useEffect(() => {
    const c = cv.current;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    c.width = c.height = Math.round(size * dpr);
    const g = c.getContext("2d");
    const cx = size / 2;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * TAU + i, v: 0.12 + (i % 5) * 0.05, r: 0.8 + (i % 6) * 0.06, s: 0.7 + (i % 3) * 0.45 }));
    const rgba = (a) => `rgba(${RGB},${Math.max(0, Math.min(1, a))})`;
    let raf = 0, last = 0, spin = 0;

    const draw = (ms) => {
      const t = still ? 0 : ms / 1000;
      const dt = last ? Math.min(0.05, t - last) : 0;
      last = t;
      spin += dt * 0.5;
      const dim = 0.85 + (Math.sin(t * 1.3) * 0.5 + 0.5) * 0.15;
      const R = size * 0.27, O = size * 0.42, lw = Math.max(0.6, size * 0.004);

      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, size, size);
      g.fillStyle = "#050b14";
      g.beginPath(); g.arc(cx, cx, cx, 0, TAU); g.fill();
      g.lineCap = "round";

      const bg = g.createRadialGradient(cx, cx, R * 0.3, cx, cx, size * 0.5);
      bg.addColorStop(0, rgba(0.25 * dim)); bg.addColorStop(0.55, rgba(0.06 * dim)); bg.addColorStop(1, rgba(0));
      g.fillStyle = bg; g.fillRect(0, 0, size, size);

      const rot = spin * 0.18;
      for (const major of [false, true]) {
        g.beginPath();
        for (let i = major ? 0 : 1; i < 72; i += major ? 6 : 1) {
          if (!major && i % 6 === 0) continue;
          const a = (i / 72) * TAU + rot, len = size * (major ? 0.018 : 0.008);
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

      for (const p of parts) {
        p.a += dt * p.v * p.s;
        const rr = R * 1.1 + ((O - R * 1.1) * (p.r - 0.8)) / 0.3 + Math.sin(t * p.s + p.a * 3) * size * 0.012;
        g.fillStyle = rgba((0.3 + 0.6 * Math.sin(t * 2 * p.s + p.a) ** 2) * dim);
        g.beginPath(); g.arc(cx + Math.cos(p.a) * rr, cx + Math.sin(p.a) * rr, Math.max(0.5, size * 0.005 * p.s), 0, TAU); g.fill();
      }

      const core = g.createRadialGradient(cx, cx - R * 0.3, 0, cx, cx, R);
      core.addColorStop(0, rgba(0.35 * dim)); core.addColorStop(0.7, rgba(0.1 * dim)); core.addColorStop(1, rgba(0.02));
      g.fillStyle = core;
      g.beginPath(); g.arc(cx, cx, R * 0.94, 0, TAU); g.fill();

      for (const [w, a] of [[0.07, 0.08], [0.035, 0.22], [0.018, 0.5 + 0.45 * dim]]) {
        g.lineWidth = size * w; g.strokeStyle = rgba(a * (w === 0.018 ? 1 : dim));
        g.beginPath(); g.arc(cx, cx, R, 0, TAU); g.stroke();
      }

      g.shadowColor = rgba(dim); g.shadowBlur = size * 0.04;
      g.fillStyle = `rgba(215,250,255,${0.6 + 0.4 * dim})`;
      g.font = `600 ${size * 0.26}px Inter, "Segoe UI", system-ui, sans-serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("C", cx, cx + size * 0.008);
      g.shadowBlur = 0;

      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return <canvas ref={cv} className="sub-logo" style={{ width: size, height: size }} role="img" aria-label="Cora logo" />;
}

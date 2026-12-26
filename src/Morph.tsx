import { useEffect, useRef } from 'react';

const N = 12;
const TAU = Math.PI * 2;
const GHOSTS = [
  { color: "var(--mint)", lag: 1.26, scale: 1.18 },
  { color: "var(--amber)", lag: 0.84, scale: 1.12 },
  { color: "var(--coral)", lag: 0.42, scale: 1.06 },
];
const GLYPHS = [
  { text: "/", x: -208, y: -140, color: "var(--coral)" },
  { text: "?", x: 208, y: -150, color: "var(--amber)" },
  { text: "【 】", x: 196, y: 172, color: "var(--mint)" },
];

type Point = [number, number];

// 三個疊加的波決定 12 個頂點的半徑（與 math/index.html 的主視覺相同）
const points = (t: number): Point[] =>
  Array.from({ length: N }, (_, i) => {
    const a = (i / N) * TAU;
    const r = 158 + 26 * Math.sin(3 * a + t * 0.9) + 17 * Math.cos(2 * a - t * 0.63) + 12 * Math.sin(5 * a + t * 1.35);
    const b = a + t * 0.07;
    return [r * Math.cos(b), r * Math.sin(b)];
  });

// 封閉 Catmull-Rom 曲線轉成三次貝茲
const toPath = (p: Point[]) => {
  const at = (i: number) => p[(i + N) % N];
  let s = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < N; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    s += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]].map(v => v.toFixed(1)).join(" ")}`;
  }
  return s + "Z";
};

export default function Morph({ playing }: { playing: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const time = useRef(2);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const shape = svg.querySelector(".m-shape")!;
    const front = svg.querySelector(".m-front")!;
    const ghosts = svg.querySelectorAll(".m-ghost");
    const dots = svg.querySelectorAll(".m-dot");
    const glyphs = svg.querySelectorAll(".m-glyph");
    let raf = 0, last = 0, seen = true, mx = 0, my = 0, px = 0, py = 0;

    const draw = () => {
      const t = time.current;
      const p = points(t);
      shape.setAttribute("d", toPath(p));
      front.setAttribute("transform", `translate(${px * 12} ${py * 12})`);
      ghosts.forEach((g, i) => g.setAttribute("d", toPath(points(t - GHOSTS[i].lag))));
      dots.forEach((d, i) => {
        d.setAttribute("cx", String(p[i][0]));
        d.setAttribute("cy", String(p[i][1]));
        d.setAttribute("r", String(6.5 + 2.6 * Math.sin(t * (1.6 + (i % 4) * 0.35) + i * 1.9)));
      });
      glyphs.forEach((g, i) => g.setAttribute("transform",
        `translate(${GLYPHS[i].x + 9 * Math.sin(t * 0.6 + i * 2) - px * 20} ${GLYPHS[i].y + 9 * Math.cos(t * 0.5 + i) - py * 20})`));
    };
    const tick = (now: number) => {
      raf = 0;
      if (!seen) return;
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      time.current += dt;
      const ease = 1 - Math.exp(-dt * 5);
      px += (mx - px) * ease;
      py += (my - py) * ease;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    draw();
    if (!playing) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // 捲出畫面就停止計算
    const io = new IntersectionObserver(entries => { seen = entries[entries.length - 1].isIntersecting; start(); });
    io.observe(svg);
    window.addEventListener("pointermove", onMove);
    start();
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [playing]);

  return (
    <svg ref={ref} className="morph" viewBox="-250 -250 500 500" aria-hidden="true">
      <defs>
        <linearGradient id="morph-fill" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e6ff7d" /><stop offset=".55" stopColor="#d4ff3a" /><stop offset="1" stopColor="#6eeab8" />
        </linearGradient>
      </defs>
      {GHOSTS.map(g => <path key={g.lag} className="m-ghost" fill="none" stroke={g.color} strokeWidth="2.5" opacity=".7" transform={`scale(${g.scale})`} />)}
      <g className="m-front">
        <path className="m-shape" fill="url(#morph-fill)" />
        {Array.from({ length: N }, (_, i) => <circle key={i} className="m-dot" fill="#0d0e14" stroke="#d4ff3a" strokeWidth="2.5" />)}
        <text className="m-num" textAnchor="middle" dominantBaseline="central">100</text>
      </g>
      {GLYPHS.map(g => <text key={g.text} className="m-glyph" fill={g.color} textAnchor="middle" dominantBaseline="central">{g.text}</text>)}
    </svg>
  );
}

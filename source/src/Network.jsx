import { useEffect, useRef } from 'react';

// Hero background: a small network topology with packets travelling between nodes.
export default function Network() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, nodes, edges, packets, frame;
    const mouse = { x: -999, y: -999 };
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const build = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.width; h = box.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 7;
      const cols = Math.ceil(w / 150), rows = Math.ceil(h / 140);
      nodes = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          nodes.push({ x: (c + 0.15 + rand() * 0.7) * (w / cols), y: (r + 0.15 + rand() * 0.7) * (h / rows) });
      edges = [];
      nodes.forEach((a, i) => nodes.forEach((b, j) => {
        if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 190 && rand() > 0.35) edges.push([a, b]);
      }));
      packets = Array.from({ length: Math.min(14, edges.length) }, () => ({ e: Math.floor(rand() * edges.length), t: rand() }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      edges.forEach(([a, b]) => {
        const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 150;
        ctx.strokeStyle = near ? 'rgba(111,211,200,.65)' : 'rgba(150,180,235,.16)';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      ctx.fillStyle = 'rgba(170,195,245,.45)';
      nodes.forEach((n) => ctx.fillRect(n.x - 2.5, n.y - 2.5, 5, 5));
      ctx.fillStyle = '#6fd3c8';
      packets.forEach((p) => {
        const [a, b] = edges[p.e];
        ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2.4, 0, 7); ctx.fill();
        p.t += 0.004;
        if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const move = (e) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; };
    const resize = () => { cancelAnimationFrame(frame); build(); draw(); };
    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="network" aria-hidden="true" />;
}

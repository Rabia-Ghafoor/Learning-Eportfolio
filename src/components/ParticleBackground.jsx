import { useEffect, useRef } from 'react';

// Lightweight canvas constellation, no additional dependencies.
export default function ParticleBackground({ theme, motion }) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const gold = theme === 'dark' ? '164,134,100' : '135,105,62';
    let width, height, dots = [], frame = 0, last = 0;
    const pointer = { x: -1000, y: -1000 };
    const move = e => { if (e.pointerType === 'mouse') { pointer.x = e.clientX; pointer.y = e.clientY; } };
    const clear = () => { pointer.x = pointer.y = -1000; };
    function draw(time = 0) {
      const animated = motion === 'on' && !reduced.matches;
      const dt = last ? Math.min(2, (time - last) / 16.67) : 1;
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (const p of dots) {
        if (animated) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const force = distance > 0 && distance < 110 ? (1 - distance / 110) * .65 : 0;
          p.x += (p.vx + (force ? dx / distance * force : 0)) * dt;
          p.y += (p.vy + (force ? dy / distance * force : 0)) * dt;
          if (p.x < 0 || p.x > width) { p.vx *= -1; p.x = Math.max(0, Math.min(width, p.x)); }
          if (p.y < 0 || p.y > height) { p.vy *= -1; p.y = Math.max(0, Math.min(height, p.y)); }
        }
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j], distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > 115) continue;
          ctx.strokeStyle = `rgba(${gold},${(1 - distance / 115) * (theme === 'dark' ? .19 : .25)})`;
          ctx.lineWidth = .7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${gold},${a.opacity * (theme === 'dark' ? .8 : 1)})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2); ctx.fill();
      }
      if (animated && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); last = 0; draw(); }
    function resize() {
      width = innerWidth; height = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr); el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(22, Math.min(80, Math.round(width * height / 23000)));
      dots = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * .46, vy: (Math.random() - .5) * .46, radius: .8 + Math.random() * 1.2, opacity: .25 + Math.random() * .48 }));
      restart();
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', clear);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', restart);
    reduced.addEventListener('change', restart);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', clear);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', restart);
      reduced.removeEventListener('change', restart);
    };
  }, [theme, motion]);
  return <canvas ref={canvas} className="particle-background" aria-hidden="true"/>;
}

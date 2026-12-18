import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  kind: 'dot' | 'heart';
  wobble: number;
  wobbleSpeed: number;
  hue: string;
}

const COLORS = [
  '232, 201, 173', // warm champagne gold
  '244, 178, 196', // dusty rose blush
  '255, 232, 220', // soft ivory candlelight
  '189, 76, 112',  // velvet garnet rose
];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 14, size / 14);
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(0, -1, -7, -2, -7, 3);
  ctx.bezierCurveTo(-7, 8, 0, 11.5, 0, 14);
  ctx.bezierCurveTo(0, 11.5, 7, 8, 7, 3);
  ctx.bezierCurveTo(7, -2, 0, -1, 0, 4);
  ctx.closePath();
  ctx.fillStyle = `rgba(${color}, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(48, Math.max(22, Math.floor(width / 32)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const isHeart = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: isHeart ? 6 + Math.random() * 10 : 1.1 + Math.random() * 2.4,
        speedY: isHeart ? 0.22 + Math.random() * 0.42 : 0.1 + Math.random() * 0.26,
        speedX: (Math.random() - 0.5) * 0.18,
        opacity: isHeart ? 0.12 + Math.random() * 0.22 : 0.22 + Math.random() * 0.48,
        kind: isHeart ? 'heart' : 'dot',
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
        hue: COLORS[i % COLORS.length],
      };
    });

    let rafId = 0;
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.22;

        if (p.y < -30) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 24;
        if (p.x > width + 30) p.x = -24;

        const twinkle = 0.72 + Math.sin(p.wobble * 1.4) * 0.28;
        const alpha = p.opacity * twinkle;

        if (p.kind === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.hue, alpha);
        } else {
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
          gradient.addColorStop(0, `rgba(${p.hue}, ${alpha})`);
          gradient.addColorStop(1, `rgba(${p.hue}, 0)`);
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

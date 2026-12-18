import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

interface ExplosionParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  vRot: number;
  kind: 'heart' | 'sparkle';
}

const EXPLOSION_COLORS = [
  '#f6dfc9',
  '#e8c9ad',
  '#f4b2c4',
  '#d94877',
  '#a8204f',
  '#fff6f1',
];

function drawMiniHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size / 14, size / 14);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(0, -1, -7, -2, -7, 3);
  ctx.bezierCurveTo(-7, 8, 0, 11.5, 0, 14);
  ctx.bezierCurveTo(0, 11.5, 7, 8, 7, 3);
  ctx.bezierCurveTo(7, -2, 0, -1, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function FinalSurprise() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ExplosionParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const autoFiredRef = useRef(false);

  const runLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const remaining: ExplosionParticle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha > 0.01) {
          if (p.kind === 'heart') {
            drawMiniHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
          } else {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          remaining.push(p);
        }
      }

      particlesRef.current = remaining;
      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tick);
    }
  }, []);

  const triggerExplosion = useCallback(
    (originX?: number, originY?: number, amount = 78) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      const cx = originX ?? rect.width / 2;
      const cy = originY ?? rect.height * 0.48;

      for (let i = 0; i < amount; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.4 + Math.random() * 8.4;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6,
          size: 8 + Math.random() * 14,
          alpha: 1,
          decay: 0.008 + Math.random() * 0.01,
          color: EXPLOSION_COLORS[Math.floor(Math.random() * EXPLOSION_COLORS.length)],
          rotation: (Math.random() - 0.5) * 0.9,
          vRot: (Math.random() - 0.5) * 0.06,
          kind: i % 4 === 0 ? 'sparkle' : 'heart',
        });
      }

      runLoop();
    },
    [runLoop]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !autoFiredRef.current) {
          autoFiredRef.current = true;
          window.setTimeout(() => triggerExplosion(undefined, undefined, 90), 350);
        }
      },
      { threshold: 0.42 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerExplosion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleStageClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    triggerExplosion(e.clientX - rect.left, e.clientY - rect.top, 42);
  };

  return (
    <section
      id="surprise"
      ref={sectionRef}
      onClick={handleStageClick}
      className="relative flex min-h-[92dvh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      <div
        aria-hidden="true"
        className="animate-slow-breath pointer-events-none absolute top-1/2 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,201,173,0.16)_0%,rgba(145,28,68,0.26)_42%,transparent_72%)] blur-3xl sm:h-[46rem] sm:w-[46rem]"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="editorial-card gold-double-border relative z-10 mx-auto flex max-w-3xl flex-col items-center px-7 py-16 sm:px-14 sm:py-20"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#e8c9ad]/50 bg-[#4b0e24]/70 shadow-[0_0_40px_rgba(232,201,173,0.3)]"
        >
          <Heart className="h-7 w-7 fill-[#f4b2c4] text-[#fff6f1]" />
        </motion.div>

        <p className="mb-5 text-[11px] font-medium tracking-[0.34em] text-[#e8c9ad]/80 uppercase">
          {SITE_CONFIG.finalSurprise.eyebrow}
        </p>

        <h2 className="text-candle-glow font-serif text-3xl leading-[1.24] font-light text-[#fff6f1] italic sm:text-5xl">
          “{SITE_CONFIG.finalSurprise.message}”
        </h2>

        <div className="my-7 h-px w-24 bg-[#e8c9ad]/35" />

        <p className="max-w-lg font-serif text-lg text-[#e8d5cc]/80 sm:text-xl">
          {SITE_CONFIG.finalSurprise.subtext}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={(e) => {
            e.stopPropagation();
            triggerExplosion(undefined, undefined, 95);
          }}
          className="btn-shimmer relative mt-10 inline-flex cursor-pointer items-center gap-3 overflow-hidden border border-[#e8c9ad]/60 bg-gradient-to-r from-[#5a102b] via-[#7c1739] to-[#4d0d24] px-9 py-4 text-xs font-medium tracking-[0.2em] text-[#fff6f1] uppercase shadow-[0_20px_50px_-14px_rgba(232,201,173,0.42)] transition sm:text-sm"
        >
          <span className="relative z-10">{SITE_CONFIG.finalSurprise.buttonLabel}</span>
        </motion.button>

        <p className="mt-4 text-[10px] tracking-[0.24em] text-[#e8c9ad]/45 uppercase">
          Tap anywhere for more hearts
        </p>
      </motion.div>

      <footer className="relative z-10 mt-16 flex flex-col items-center gap-4 text-xs text-[#e8c9ad]/55">
        <p className="font-script text-3xl text-[#e8c9ad]/90">
          Always for {SITE_CONFIG.herName} — {SITE_CONFIG.yourName}
        </p>
        <a
          href="#welcome"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 border border-[#e8c9ad]/22 px-4 py-1.5 text-[10px] tracking-[0.24em] text-[#e8c9ad]/75 uppercase transition hover:border-[#e8c9ad]/60 hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Return to Cover
        </a>
      </footer>
    </section>
  );
}

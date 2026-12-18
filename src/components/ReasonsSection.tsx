import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_REASONS } from '../data/content';
import { SectionHeading } from './SectionHeading';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

interface BurstHeart {
  id: number;
  dx: number;
  dy: number;
  scale: number;
  rotate: number;
}

export function ReasonsSection() {
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [bursts, setBursts] = useState<Record<number, BurstHeart[]>>({});

  const toggleCard = (id: number) => {
    if (revealedIds.includes(id)) {
      setRevealedIds((prev) => prev.filter((item) => item !== id));
      return;
    }

    setRevealedIds((prev) => [...prev, id]);

    const newHearts: BurstHeart[] = Array.from({ length: 7 }, (_, i) => {
      const angle = ((Math.PI * 2) / 7) * i + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 38;
      return {
        id: Date.now() + i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 22,
        scale: 0.7 + Math.random() * 0.65,
        rotate: (Math.random() - 0.5) * 50,
      };
    });

    setBursts((prev) => ({ ...prev, [id]: newHearts }));
    window.setTimeout(() => {
      setBursts((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 950);
  };

  const allRevealed = revealedIds.length === LOVE_REASONS.length;

  return (
    <section
      id="reasons"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="-mb-14 md:-mb-20">
          <SectionHeading
            eyebrow="Secret Notes"
            title="Reasons Why I"
            italicAccent="Love You"
            subtitle="Eight sealed notes kept just for you. Turn any card to read what is inside."
          />
        </div>

        <div className="relative z-10 flex items-center gap-4 text-[11px] font-medium tracking-[0.22em] text-[#e8c9ad]/80 uppercase">
          <span className="inline-flex items-center gap-2">
            <Heart className="h-3.5 w-3.5 fill-[#f4b2c4]/70 text-[#f4b2c4]" />
            {revealedIds.length} / {LOVE_REASONS.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setRevealedIds(allRevealed ? [] : LOVE_REASONS.map((r) => r.id))
            }
            className="cursor-pointer border border-[#e8c9ad]/30 px-4 py-1.5 text-[#f6e3d3] transition hover:border-[#e8c9ad] hover:bg-[#e8c9ad]/10"
          >
            {allRevealed ? 'Close All' : 'Turn All'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {LOVE_REASONS.map((reason, idx) => {
          const isOpen = revealedIds.includes(reason.id);
          const cardBursts = bursts[reason.id] ?? [];

          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="perspective-1200 relative h-60"
            >
              <AnimatePresence>
                {cardBursts.map((h) => (
                  <motion.span
                    key={h.id}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                    animate={{
                      opacity: 0,
                      x: h.dx,
                      y: h.dy,
                      scale: h.scale,
                      rotate: h.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                  >
                    <Heart className="h-4 w-4 fill-[#f4b2c4] text-[#e8c9ad] drop-shadow-[0_0_8px_rgba(244,178,196,0.9)]" />
                  </motion.span>
                ))}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => toggleCard(reason.id)}
                aria-pressed={isOpen}
                className="preserve-3d relative h-full w-full cursor-pointer text-center transition-transform duration-700 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c9ad]"
                style={{
                  transform: isOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front Face — Tarot / Keepsake Card */}
                <div className="backface-hidden editorial-card gold-double-border absolute inset-0 flex flex-col items-center justify-between p-7 transition hover:border-[#e8c9ad]/50">
                  <span className="text-[10px] tracking-[0.3em] text-[#e8c9ad]/60 uppercase">
                    Note {String(reason.id).padStart(2, '0')}
                  </span>

                  <div className="flex flex-col items-center">
                    <span className="font-serif text-5xl font-light text-[#e8c9ad] italic">
                      {ROMAN[idx] ?? reason.id}
                    </span>
                    <div className="my-3 h-px w-10 bg-[#e8c9ad]/35" />
                    <span className="font-serif text-lg text-[#f2ded6]/80 italic">
                      {reason.hint}
                    </span>
                  </div>

                  <Heart className="h-4 w-4 fill-[#f4b2c4]/25 text-[#f4b2c4]/70" />
                </div>

                {/* Back Face — Revealed Love Note */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center border border-[#e8c9ad]/55 bg-gradient-to-br from-[#4d0f27] via-[#2f0817] to-[#16050c] p-6 shadow-[0_22px_50px_-15px_rgba(232,201,173,0.3)]">
                  <Sparkles className="mb-3 h-4 w-4 text-[#e8c9ad]" />
                  <p className="font-serif text-[1.22rem] leading-snug font-light text-[#fff6f1] italic">
                    “{reason.message}”
                  </p>
                  <div className="mt-4 h-px w-8 bg-[#e8c9ad]/40" />
                  <span className="mt-2.5 text-[10px] tracking-[0.26em] text-[#e8c9ad]/70 uppercase">
                    {reason.tag}
                  </span>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

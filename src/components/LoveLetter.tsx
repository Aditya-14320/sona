import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { SectionHeading } from './SectionHeading';

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [skipTyping, setSkipTyping] = useState(false);

  const fullText = useMemo(() => {
    const { salutation, paragraphs, closing, signature } = SITE_CONFIG.letter;
    return [salutation, '', ...paragraphs.flatMap((p) => [p, '']), closing, signature].join('\n');
  }, []);

  const isFinished = skipTyping || revealedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen || skipTyping || revealedCount >= fullText.length) return;

    const currentChar = fullText[revealedCount];
    const delay =
      currentChar === '\n'
        ? 185
        : currentChar === '.' || currentChar === ',' || currentChar === '—'
          ? 68
          : 21;

    const timer = window.setTimeout(() => {
      setRevealedCount((c) => Math.min(c + 1, fullText.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isOpen, skipTyping, revealedCount, fullText]);

  const handleOpen = () => {
    setIsOpen(true);
    setRevealedCount(0);
    setSkipTyping(false);
  };

  const handleReplay = () => {
    setRevealedCount(0);
    setSkipTyping(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setRevealedCount(0);
    setSkipTyping(false);
  };

  const visibleText = skipTyping ? fullText : fullText.slice(0, revealedCount);

  return (
    <section
      id="letter"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Margin Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <SectionHeading
            eyebrow="Private Correspondence"
            title="A Letter For"
            italicAccent={SITE_CONFIG.herName}
            subtitle="Written quietly with everything I want you to remember whenever we are apart."
          />

          <div className="-mt-6 space-y-3 text-xs tracking-[0.2em] text-[#e8c9ad]/65 uppercase">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#e8c9ad]/40" />
              <span>{SITE_CONFIG.letter.date}</span>
            </div>
            <p className="font-serif text-base tracking-normal text-[#f2ded6]/70 normal-case italic">
              {isOpen
                ? 'Unsealed — take your time reading every line.'
                : 'Tap the crimson wax seal to unfold the letter.'}
            </p>
          </div>
        </div>

        {/* Right Interactive Stationery Stage */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope-closed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55 }}
                className="flex justify-center lg:justify-end"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open love letter envelope"
                  className="group perspective-1200 relative block aspect-[1.52/1] w-full max-w-xl cursor-pointer focus:outline-none"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 bg-[radial-gradient(circle,rgba(232,201,173,0.18),transparent_68%)] blur-2xl transition duration-500 group-hover:opacity-100"
                  />

                  <div className="relative h-full w-full overflow-hidden border border-[#e8c9ad]/30 bg-gradient-to-br from-[#4b0e24] via-[#310817] to-[#1a040c] shadow-[0_36px_80px_-24px_rgba(0,0,0,0.92)]">
                    {/* Inner delicate gold outline */}
                    <div className="pointer-events-none absolute inset-3 border border-[#e8c9ad]/14" />

                    {/* Top Envelope Flap */}
                    <div
                      style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0)' }}
                      className="preserve-3d absolute inset-x-0 top-0 z-20 h-full origin-top bg-gradient-to-b from-[#691533] to-[#430c20] transition-transform duration-700 ease-out group-hover:-rotate-x-25"
                    />

                    <svg
                      viewBox="0 0 300 200"
                      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 0 L150 112 L300 0"
                        fill="none"
                        stroke="rgba(232,201,173,0.38)"
                        strokeWidth="1"
                      />
                      <path
                        d="M0 200 L122 104"
                        fill="none"
                        stroke="rgba(232,201,173,0.15)"
                        strokeWidth="0.9"
                      />
                      <path
                        d="M300 200 L178 104"
                        fill="none"
                        stroke="rgba(232,201,173,0.15)"
                        strokeWidth="0.9"
                      />
                    </svg>

                    <div className="absolute inset-x-0 bottom-6 z-10 text-center">
                      <p className="font-script text-4xl text-[#fff6f1]">
                        {SITE_CONFIG.letter.envelopeLabel}
                      </p>
                      <p className="mt-1 text-[10px] font-medium tracking-[0.28em] text-[#e8c9ad]/70 uppercase">
                        {SITE_CONFIG.letter.envelopeSublabel}
                      </p>
                    </div>

                    {/* Champagne-rimmed Crimson Wax Seal */}
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="absolute top-[51%] left-1/2 z-30 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#e8c9ad]/60 bg-gradient-to-br from-[#a82350] via-[#7b1538] to-[#46091f] shadow-[0_12px_30px_rgba(0,0,0,0.7),0_0_26px_rgba(232,201,173,0.32)]"
                    >
                      <span className="font-serif text-2xl font-light text-[#fff6f1] italic">
                        {SITE_CONFIG.herName.charAt(0)}
                      </span>
                    </motion.div>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="envelope-opened"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.97 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="stationery-paper relative overflow-hidden p-7 text-[#3b1521] sm:p-11 md:p-14">
                  {/* Thin antique gold inner border */}
                  <div className="pointer-events-none absolute inset-3 border border-[#a87968]/25" />

                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between border-b border-[#9e6e62]/25 pb-4">
                      <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-[#7c454e] uppercase">
                        <MailOpen className="h-3.5 w-3.5 text-[#8c1d43]" />
                        <span>Unsealed • {SITE_CONFIG.letter.date}</span>
                      </div>
                      <Heart className="h-4 w-4 fill-[#9e224d]/75 text-[#8c1d43]" />
                    </div>

                    <div className="letter-ruled-lines min-h-[20rem] whitespace-pre-line font-hand text-[1.6rem] leading-[36px] font-medium text-[#3b1521] sm:text-[1.85rem]">
                      {visibleText}
                      {!isFinished && (
                        <span
                          aria-hidden="true"
                          className="typing-cursor ml-0.5 inline-block h-6 w-[2px] translate-y-1 bg-[#8c1d43]"
                        />
                      )}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#9e6e62]/25 pt-5 text-xs">
                      {!isFinished ? (
                        <button
                          type="button"
                          onClick={() => setSkipTyping(true)}
                          className="cursor-pointer border border-[#8c1d43]/35 bg-[#8c1d43]/8 px-4 py-1.5 font-medium tracking-wide text-[#5e122d] uppercase transition hover:bg-[#8c1d43]/15"
                        >
                          Read Full Letter
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleReplay}
                          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#8c1d43]/35 bg-[#8c1d43]/8 px-4 py-1.5 font-medium tracking-wide text-[#5e122d] uppercase transition hover:bg-[#8c1d43]/15"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Replay Typing
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleClose}
                        className="cursor-pointer px-3 py-1.5 font-medium tracking-wide text-[#7c454e] uppercase transition hover:text-[#3b1521]"
                      >
                        Seal Envelope
                      </button>
                    </div>
                  </div>
                </article>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

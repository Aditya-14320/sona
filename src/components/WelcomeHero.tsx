import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { SmartPhoto } from './SmartPhoto';

interface WelcomeHeroProps {
  hasOpened: boolean;
  onOpenSurprise: () => void;
}

export function WelcomeHero({ hasOpened, onOpenSurprise }: WelcomeHeroProps) {
  return (
    <section
      id="welcome"
      className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden px-6 pt-24 pb-16 sm:px-10 lg:px-14"
    >
      {/* Warm candlelight & merlot ambient glow */}
      <div
        aria-hidden="true"
        className="animate-slow-breath pointer-events-none absolute top-1/2 right-[12%] h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,201,173,0.16)_0%,rgba(130,24,60,0.22)_42%,transparent_72%)] blur-3xl sm:h-[42rem] sm:w-[42rem]"
      />

      {/* Fine top corner editorial registration line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-6 hidden items-center gap-3 text-[10px] tracking-[0.34em] text-[#e8c9ad]/50 uppercase sm:left-10 lg:flex"
      >
        <span>Edition 01</span>
        <span className="h-px w-10 bg-[#e8c9ad]/30" />
        <span>Private Archive</span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN — Editorial Typography & CTA */}
        <div className="flex flex-col items-start text-left lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-[#e8c9ad]/85 uppercase"
          >
            <span className="h-px w-8 bg-[#e8c9ad]/55" />
            <span>{SITE_CONFIG.welcomeEyebrow}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="font-serif text-xl tracking-[0.2em] text-[#f2ded6]/70 uppercase sm:text-2xl"
          >
            A story dedicated to
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="text-candle-glow mt-1 font-serif text-[5.2rem] leading-[0.9] font-light text-[#fff6f1] italic sm:text-[7rem] xl:text-[8.2rem]"
          >
            {SITE_CONFIG.herName}
            <span className="ml-2 inline-block align-baseline font-script text-5xl text-[#e8c9ad] not-italic sm:text-6xl">
              .
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-7 max-w-md border-l border-[#e8c9ad]/35 pl-5 font-serif text-lg leading-relaxed text-[#f2ded6]/82 italic sm:text-xl"
          >
            {SITE_CONFIG.welcomeSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={onOpenSurprise}
              className="btn-shimmer relative inline-flex cursor-pointer items-center gap-3 overflow-hidden border border-[#e8c9ad]/60 bg-gradient-to-r from-[#5a102b] via-[#7c1739] to-[#4d0d24] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#fff6f1] uppercase shadow-[0_22px_50px_-16px_rgba(232,201,173,0.42)] transition duration-300 hover:-translate-y-0.5 hover:border-[#f6dfc9] hover:shadow-[0_26px_60px_-14px_rgba(244,178,196,0.52)] sm:px-9 sm:text-sm"
            >
              <span className="relative z-10">{SITE_CONFIG.welcomeButton}</span>
            </button>

            {hasOpened && (
              <a
                href="#story"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.22em] text-[#e8c9ad]/80 uppercase transition hover:text-white"
              >
                <span>Scroll</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="mt-10 flex items-center gap-6 text-[10px] tracking-[0.26em] text-[#e8c9ad]/50 uppercase"
          >
            <span>03 Oct</span>
            <span className="h-1 w-1 rounded-full bg-[#e8c9ad]/45" />
            <span>23 Nov</span>
            <span className="h-1 w-1 rounded-full bg-[#e8c9ad]/45" />
            <span>04 Photos</span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Overlapping Editorial Photo Diptych */}
        <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
          {/* Subtle peeking portrait frame behind */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 6 }}
            animate={{ opacity: 0.92, x: 0, rotate: 5 }}
            transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="polaroid-paper absolute -top-6 -right-3 hidden w-44 rounded-[2px] p-2 pb-7 sm:block md:w-48"
          >
            <SmartPhoto
              src="/media/photos/sona-portrait.jpg"
              alt="Sona smiling"
              aspectClass="aspect-[3/4]"
              backdrop="polaroid"
              loading="eager"
            />
            <p className="mt-2 text-center font-hand text-lg text-[#451d28]">
              Always her smile
            </p>
          </motion.div>

          {/* Main featured landscape frame */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: -2.2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.6 }}
            transition={{ duration: 1.15, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-card gold-double-border relative z-10 overflow-hidden p-3 sm:mr-14 sm:p-4"
          >
            <SmartPhoto
              src="/media/photos/first-kiss.jpg"
              alt="Sona and me on 23 Nov"
              aspectClass="aspect-[16/10]"
              loading="eager"
            />
            <div className="mt-4 flex items-end justify-between gap-4 border-t border-[#e8c9ad]/15 pt-3">
              <div>
                <p className="text-[10px] tracking-[0.26em] text-[#e8c9ad]/70 uppercase">
                  Featured Frame
                </p>
                <p className="font-hand text-2xl text-[#fff6f1] sm:text-3xl">
                  First kiss — 23 Nov
                </p>
              </div>
              <span className="font-serif text-xs tracking-[0.22em] text-[#f4b2c4] uppercase">
                No. 01
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom hairline index */}
      <div className="relative z-10 mx-auto mt-16 flex w-full max-w-6xl items-center justify-between border-t border-[#e8c9ad]/14 pt-4 text-[10px] tracking-[0.28em] text-[#e8c9ad]/45 uppercase">
        <span>Made only for {SITE_CONFIG.herName}</span>
        <span className="hidden sm:inline">Scroll through our chapters</span>
        <span>2026</span>
      </div>
    </section>
  );
}

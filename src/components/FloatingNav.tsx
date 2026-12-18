import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Lock, Pause, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

interface FloatingNavProps {
  showNav: boolean;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onLock: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'story', label: 'Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reasons', label: 'Notes' },
  { id: 'letter', label: 'Letter' },
  { id: 'memories', label: 'Timeline' },
];

export function FloatingNav({
  showNav,
  isPlaying,
  onToggleMusic,
  onLock,
  activeSection,
}: FloatingNavProps) {
  return (
    <>
      {/* Sleek Full-Width Editorial Masthead (after opening surprise) */}
      <AnimatePresence>
        {showNav && (
          <motion.header
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-40 border-b border-[#e8c9ad]/14 bg-[#090407]/78 backdrop-blur-xl"
          >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
              <a
                href="#welcome"
                className="flex items-center gap-3 text-[#fff6f1] transition hover:text-[#e8c9ad]"
              >
                <span className="font-serif text-lg tracking-[0.22em] uppercase">
                  For {SITE_CONFIG.herName}
                </span>
              </a>

              <nav className="hidden items-center gap-6 md:flex" aria-label="Sections">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={`relative py-1 text-[11px] font-medium tracking-[0.24em] uppercase transition ${
                        isActive
                          ? 'text-[#f4b2c4]'
                          : 'text-[#e8d5cc]/60 hover:text-[#fff6f1]'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="masthead-underline"
                          className="absolute right-0 -bottom-[21px] left-0 h-[1.5px] bg-gradient-to-r from-[#e8c9ad] to-[#f4b2c4]"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e8c9ad]/30 bg-[#2b0b18]/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#f6e3d3] uppercase transition hover:border-[#e8c9ad]/60 hover:bg-[#421024]"
                >
                  <Disc3
                    className={`h-4 w-4 text-[#f4b2c4] ${
                      isPlaying ? 'animate-vinyl' : 'opacity-70'
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {isPlaying ? 'Playing' : 'Play'}
                  </span>
                  {isPlaying ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onLock}
                  title="Lock site"
                  aria-label="Lock site"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e8c9ad]/22 text-[#e8c9ad]/70 transition hover:border-[#e8c9ad]/55 hover:text-[#fff6f1]"
                >
                  <Lock className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Discreet Spinning Vinyl Music Toggle on Welcome Screen */}
      {!showNav && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          onClick={onToggleMusic}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="editorial-pill fixed top-6 right-6 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.2em] text-[#f6e3d3] uppercase transition hover:border-[#e8c9ad]/55"
        >
          <Disc3
            className={`h-4 w-4 text-[#f4b2c4] ${
              isPlaying ? 'animate-vinyl' : 'opacity-80'
            }`}
          />
          <span>{isPlaying ? SITE_CONFIG.music.title : 'Sound On'}</span>
          {isPlaying ? (
            <Pause className="h-3 w-3 opacity-75" />
          ) : (
            <Play className="h-3 w-3 fill-current" />
          )}
        </motion.button>
      )}
    </>
  );
}

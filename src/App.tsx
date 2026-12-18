import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AmbientParticles } from './components/AmbientParticles';
import { FinalSurprise } from './components/FinalSurprise';
import { FloatingNav } from './components/FloatingNav';
import { LoveLetter } from './components/LoveLetter';
import { LoveStory } from './components/LoveStory';
import { PasswordGate } from './components/PasswordGate';
import { PhotoGallery } from './components/PhotoGallery';
import { ReasonsSection } from './components/ReasonsSection';
import { SpecialMemories } from './components/SpecialMemories';
import { WelcomeHero } from './components/WelcomeHero';
import { SITE_CONFIG } from './data/content';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

const UNLOCK_KEY = 'for-sona-unlocked';

const SECTION_IDS = [
  'welcome',
  'story',
  'gallery',
  'reasons',
  'letter',
  'memories',
  'surprise',
];

export function App() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (!SITE_CONFIG.security.enabled) return true;
    try {
      return window.sessionStorage.getItem(UNLOCK_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasOpened, setHasOpened] = useState(false);
  const [activeSection, setActiveSection] = useState('welcome');
  const music = useBackgroundMusic();

  const handleUnlock = () => {
    setIsUnlocked(true);
    try {
      window.sessionStorage.setItem(UNLOCK_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  };

  const handleLock = () => {
    music.pause();
    setHasOpened(false);
    setIsUnlocked(false);
    try {
      window.sessionStorage.removeItem(UNLOCK_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  // Track active section while scrolling for the glass nav indicator
  useEffect(() => {
    if (!isUnlocked || !hasOpened) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isUnlocked, hasOpened]);

  const handleOpenSurprise = () => {
    setHasOpened(true);
    void music.play();

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    });
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-transparent text-[#fff3f6]">
      {/* Global floating hearts & glowing particles */}
      <AmbientParticles />
      {/* Subtle cinematic film grain */}
      <div className="film-grain" aria-hidden="true" />

      {!isUnlocked ? (
        <PasswordGate onUnlock={handleUnlock} />
      ) : (
        <>
          {/* Minimal Floating Glass Navigation & Music Controls */}
          <FloatingNav
            showNav={hasOpened}
            isPlaying={music.isPlaying}
            onToggleMusic={music.toggle}
            onLock={handleLock}
            activeSection={activeSection}
          />

          <main className="relative z-10">
            {/* 1. Welcome Screen */}
            <WelcomeHero hasOpened={hasOpened} onOpenSurprise={handleOpenSurprise} />

            {/* Revealed Story Experience */}
            <AnimatePresence>
              {hasOpened && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Soft transition divider */}
                  <div
                    aria-hidden="true"
                    className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-rose-200/20 to-transparent"
                  />

                  {/* 2. Our Love Story */}
                  <LoveStory />

                  {/* 3. Our Photo Gallery */}
                  <PhotoGallery />

                  {/* 4. Reasons Why I Love You */}
                  <ReasonsSection />

                  {/* 5. Personal Love Letter */}
                  <LoveLetter />

                  {/* 6. Special Memories & Live Counter */}
                  <SpecialMemories />

                  {/* 7. Final Surprise */}
                  <FinalSurprise />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </>
      )}
    </div>
  );
}

export default App;

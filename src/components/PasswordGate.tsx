import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Heart, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

interface PasswordGateProps {
  onUnlock: () => void;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [input, setInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim().toLowerCase();
    if (!cleaned) {
      setError('Enter the secret password first.');
      setShakeKey((k) => k + 1);
      return;
    }

    setChecking(true);
    try {
      const digest = await sha256Hex(cleaned);
      if (digest === SITE_CONFIG.security.passwordHash) {
        setError('');
        onUnlock();
      } else {
        setError('Not quite, try again ❤️');
        setShakeKey((k) => k + 1);
        setInput('');
      }
    } catch {
      setError('Please open this page over HTTPS or localhost.');
      setShakeKey((k) => k + 1);
    } finally {
      setChecking(false);
    }
  };

  return (
    <section
      aria-label="Private Password Lock"
      className="relative z-20 flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-6 py-16"
    >
      {/* Warm candlelight aura behind the locked card */}
      <div
        aria-hidden="true"
        className="animate-slow-breath pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,201,173,0.16)_0%,rgba(128,22,58,0.28)_45%,transparent_72%)] blur-3xl sm:h-[40rem] sm:w-[40rem]"
      />

      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={
          error
            ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -7, 7, -3, 3, 0] }
            : { opacity: 1, y: 0, scale: 1, x: 0 }
        }
        transition={
          error
            ? { x: { duration: 0.45 }, opacity: { duration: 0.25 } }
            : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
        className="editorial-card gold-double-border relative z-10 w-full max-w-md px-7 py-12 text-center sm:px-10 sm:py-14"
      >
        {/* Crest Emblem */}
        <motion.div
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#e8c9ad]/45 bg-[#3e0a1d]/80 shadow-[0_0_36px_rgba(232,201,173,0.25)]"
        >
          <Lock className="h-6 w-6 text-[#e8c9ad]" />
        </motion.div>

        <p className="text-[10px] font-medium tracking-[0.34em] text-[#e8c9ad]/75 uppercase">
          Private Space • For {SITE_CONFIG.herName}
        </p>

        <h1 className="text-candle-glow mt-3 font-serif text-4xl font-light text-[#fff6f1] italic sm:text-[2.7rem]">
          A Secret For Us
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#f2ded6]/70">
          This little world is locked so only you can open it.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter password..."
              autoFocus
              autoComplete="current-password"
              aria-label="Password"
              className="w-full border border-[#e8c9ad]/30 bg-[#0d0408]/90 px-4 py-3.5 pr-12 text-center text-sm tracking-[0.18em] text-[#fff6f1] placeholder:tracking-[0.14em] placeholder:text-[#e8c9ad]/35 transition focus:border-[#e8c9ad] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-[#e8c9ad]/60 transition hover:text-[#fff6f1]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {error && (
            <p role="alert" className="text-xs tracking-wide text-[#f4b2c4]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={checking}
            className="btn-shimmer relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden border border-[#e8c9ad]/60 bg-gradient-to-r from-[#5a102b] via-[#7c1739] to-[#4d0d24] px-8 py-3.5 text-xs font-medium tracking-[0.24em] text-[#fff6f1] uppercase shadow-[0_18px_40px_-14px_rgba(232,201,173,0.4)] transition hover:-translate-y-0.5 hover:border-[#f6dfc9] disabled:opacity-60"
          >
            <Heart className="relative z-10 h-3.5 w-3.5 fill-[#f4b2c4] text-[#f4b2c4]" />
            <span className="relative z-10">{checking ? 'Opening...' : 'Unlock'}</span>
          </button>
        </form>

        <p className="mt-7 text-[10px] tracking-[0.26em] text-[#e8c9ad]/40 uppercase">
          Made with love by {SITE_CONFIG.yourName}
        </p>
      </motion.div>
    </section>
  );
}

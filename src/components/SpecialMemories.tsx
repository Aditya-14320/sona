import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Camera, Heart, Sparkles } from 'lucide-react';
import { SITE_CONFIG, SPECIAL_MEMORIES, type SpecialMemoryItem } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { SmartPhoto } from './SmartPhoto';

interface DurationParts {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateDuration(startIso: string): DurationParts {
  const start = new Date(startIso);
  const now = new Date();
  if (Number.isNaN(start.getTime()) || now <= start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffMs = now.getTime() - start.getTime();
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { years, months, days, hours, minutes, seconds };
}

function MemoryIcon({ kind }: { kind: SpecialMemoryItem['icon'] }) {
  const cls = 'h-4 w-4 text-[#e8c9ad]';
  if (kind === 'sparkle') return <Sparkles className={cls} />;
  if (kind === 'camera') return <Camera className={cls} />;
  if (kind === 'calendar') return <CalendarDays className={cls} />;
  return <Heart className={`${cls} fill-[#f4b2c4]/60 text-[#f4b2c4]`} />;
}

export function SpecialMemories() {
  const [duration, setDuration] = useState<DurationParts>(() =>
    calculateDuration(SITE_CONFIG.relationshipStartDate)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setDuration(calculateDuration(SITE_CONFIG.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Years', value: duration.years },
    { label: 'Months', value: duration.months },
    { label: 'Days', value: duration.days },
    { label: 'Hours', value: duration.hours },
    { label: 'Minutes', value: duration.minutes },
    { label: 'Seconds', value: duration.seconds },
  ];

  const formattedStart = new Date(SITE_CONFIG.relationshipStartDate).toLocaleDateString(
    undefined,
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <section
      id="memories"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 md:py-32"
    >
      <SectionHeading
        eyebrow="Counting Time Together"
        title="Special"
        italicAccent="Memories"
        subtitle="Every passing second beside you is my favorite measure of time."
      />

      {/* Minimalist Hairline Live Counter Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mb-20 border-y border-[#e8c9ad]/22 py-10 sm:py-14"
      >
        <div className="mb-8 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.28em] text-[#e8c9ad]/85 uppercase">
            <Heart className="h-3.5 w-3.5 animate-pulse fill-[#f4b2c4] text-[#f4b2c4]" />
            <span>{SITE_CONFIG.counterLabel}</span>
          </div>
          <span className="font-serif text-xl text-[#f2ded6]/85 italic">
            {formattedStart}
          </span>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#e8c9ad]/14 sm:grid-cols-6">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center px-2 py-4"
            >
              <span className="font-serif text-4xl font-light text-[#fff6f1] tabular-nums sm:text-5xl md:text-6xl">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="mt-2 text-[10px] font-medium tracking-[0.26em] text-[#e8c9ad]/65 uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] tracking-[0.12em] text-[#e8c9ad]/40">
          {SITE_CONFIG.counterDateNote}
        </p>
      </motion.div>

      {/* Balanced 2x2 Editorial Milestone Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {SPECIAL_MEMORIES.map((memory, idx) => (
          <motion.article
            key={memory.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            className="editorial-card group flex flex-col overflow-hidden transition duration-500 hover:border-[#e8c9ad]/40"
          >
            {memory.image ? (
              <SmartPhoto
                src={memory.image}
                alt={memory.title}
                aspectClass="aspect-[16/9]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#350919] via-[#17060d] to-[#0e0408]"
              >
                <div className="h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(232,201,173,0.18),transparent_70%)] blur-xl" />
                <div className="absolute flex flex-col items-center gap-2 text-[#e8c9ad]/65">
                  <Heart className="h-8 w-8 fill-[#f4b2c4]/20 text-[#e8c9ad]/60" />
                  <span className="font-serif text-sm tracking-[0.28em] uppercase">
                    To Be Written
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.26em] text-[#e8c9ad]/80 uppercase">
                    <MemoryIcon kind={memory.icon} />
                    {memory.subtitle}
                  </span>
                  <span className="font-serif text-xs tracking-[0.18em] text-[#f4b2c4]/85 uppercase">
                    {memory.date}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-light text-[#fff6f1] sm:text-3xl">
                  {memory.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#f2ded6]/70">
                  {memory.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

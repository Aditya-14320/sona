import { motion } from 'framer-motion';
import { CalendarHeart, MapPin } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { SmartPhoto } from './SmartPhoto';

export function LoveStory() {
  return (
    <section
      id="story"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 md:py-32"
    >
      <SectionHeading
        eyebrow="Chapters 01 — 04"
        title="Our Love"
        italicAccent="Story"
        subtitle="An editorial archive of how an ordinary hello turned into my favorite person in the world."
      />

      <div className="space-y-20 md:space-y-28">
        {TIMELINE_ITEMS.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          const chapterNum = String(idx + 1).padStart(2, '0');

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={`relative grid grid-cols-1 items-center gap-8 border-t border-[#e8c9ad]/14 pt-12 md:gap-12 ${
                item.photo ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
              }`}
            >
              {/* Huge watermark numeral */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-4 font-serif text-[6rem] leading-none font-light text-[#e8c9ad]/[0.06] select-none sm:text-[9rem] ${
                  isReversed ? 'right-0' : 'left-0'
                }`}
              >
                {chapterNum}
              </span>

              {/* Text Column */}
              <div
                className={`relative z-10 ${
                  item.photo
                    ? isReversed
                      ? 'lg:order-2 lg:col-span-5'
                      : 'lg:order-1 lg:col-span-5'
                    : 'mx-auto max-w-2xl text-center'
                }`}
              >
                <div
                  className={`mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium tracking-[0.26em] text-[#e8c9ad]/80 uppercase ${
                    !item.photo ? 'justify-center' : ''
                  }`}
                >
                  <span className="text-[#f4b2c4]">{item.chapter}</span>
                  <span className="h-px w-5 bg-[#e8c9ad]/35" />
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarHeart className="h-3.5 w-3.5 text-[#e8c9ad]" />
                    {item.date}
                  </span>
                </div>

                <h3 className="font-serif text-4xl leading-tight font-light text-[#fff6f1] sm:text-5xl">
                  {item.title}
                </h3>

                <div
                  className={`mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.12em] text-[#e8d5cc]/55 uppercase ${
                    !item.photo ? 'justify-center' : ''
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 text-[#f4b2c4]/75" />
                  <span>{item.location}</span>
                </div>

                <p className="mt-6 text-sm leading-[1.9] text-[#f2ded6]/78 sm:text-[15px]">
                  {item.description}
                </p>

                <div
                  className={`mt-7 flex items-center gap-3 text-[10px] tracking-[0.28em] text-[#e8c9ad]/45 uppercase ${
                    !item.photo ? 'justify-center' : ''
                  }`}
                >
                  <span>Archive {chapterNum}</span>
                  <span className="h-px w-12 bg-[#e8c9ad]/25" />
                </div>
              </div>

              {/* Photo Spread Column */}
              {item.photo && (
                <div
                  className={`relative z-10 ${
                    isReversed
                      ? 'lg:order-1 lg:col-span-7'
                      : 'lg:order-2 lg:col-span-7'
                  }`}
                >
                  <div className="editorial-card group p-2.5 sm:p-3.5">
                    <SmartPhoto
                      src={item.photo}
                      alt={item.photoAlt ?? item.title}
                      aspectClass="aspect-[16/9]"
                    />
                  </div>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

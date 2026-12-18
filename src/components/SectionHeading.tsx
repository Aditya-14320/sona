import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicAccent?: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 md:mb-20 ${
        isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl text-left'
      }`}
    >
      <div
        className={`mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-[#e8c9ad]/80 uppercase ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-px w-8 bg-[#e8c9ad]/45" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-4xl leading-[1.06] font-light tracking-tight text-[#fff6f1] sm:text-6xl md:text-[4.25rem]">
        {title}{' '}
        {italicAccent && (
          <span className="text-candle-glow font-normal text-[#f4b2c4] italic">
            {italicAccent}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 max-w-xl text-sm leading-relaxed text-[#f2ded6]/70 sm:text-base ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}

      {!isCenter && (
        <div className="mt-7 h-px w-full max-w-md bg-gradient-to-r from-[#e8c9ad]/40 via-[#f4b2c4]/25 to-transparent" />
      )}
    </motion.div>
  );
}

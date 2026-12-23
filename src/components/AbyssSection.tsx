import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface AbyssSectionProps {
  portfolio: PortfolioData;
}

export const AbyssSection: React.FC<AbyssSectionProps> = ({ portfolio }) => {
  return (
    <section
      id="abyss"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-28 overflow-hidden"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-950/45 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-violet-200 backdrop-blur-md">
          <span>Layer 05 · Abyssal Zone · 10,000–13,500 ft</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
          Glowing Abyssal Relics
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300/80">
          In the near-total darkness of the abyss, only what truly matters emits light.
        </p>
      </motion.div>

      {/* Luminous Quote */}
      <motion.blockquote
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mt-12 max-w-3xl text-center font-display italic text-xl sm:text-3xl text-cyan-50/95 leading-snug drop-shadow-[0_0_26px_rgba(192,132,252,0.28)]"
      >
        {portfolio.philosophyQuote}
      </motion.blockquote>

      {/* Glowing Pearl / Orb cards */}
      <div className="relative z-10 mt-14 grid w-full max-w-5xl grid-cols-1 md:grid-cols-3 gap-6">
        {portfolio.achievements.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className="deep-glass group relative flex flex-col items-center text-center rounded-3xl p-7 hover:border-violet-300/45 transition"
          >
            {/* Glowing orb icon */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-300/30 via-cyan-300/20 to-slate-950 border border-violet-200/45 shadow-[0_0_32px_rgba(192,132,252,0.38)] transition group-hover:shadow-[0_0_46px_rgba(56,189,248,0.6)]">
              <Award className="h-7 w-7 text-violet-100" />
            </div>

            {item.metric && (
              <span className="mt-4 rounded-full border border-violet-300/30 bg-violet-500/15 px-3 py-0.5 font-mono-tech text-[10.5px] font-semibold text-violet-100">
                {item.metric}
              </span>
            )}

            <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {item.issuer} · {item.year}
            </p>
            <p className="mt-3 text-sm text-slate-300/85 leading-relaxed">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

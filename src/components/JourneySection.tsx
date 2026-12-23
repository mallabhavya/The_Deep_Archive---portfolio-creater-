import React from 'react';
import { motion } from 'framer-motion';
import { Anchor } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface JourneySectionProps {
  portfolio: PortfolioData;
}

export const JourneySection: React.FC<JourneySectionProps> = ({ portfolio }) => {
  return (
    <section
      id="journey"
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
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-950/50 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-sky-200 backdrop-blur-md">
          <span>Layer 04 · Midnight Zone · 3,300–10,000 ft</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
          The Deep Cable
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-200/85">
          Sunlight fades into midnight navy — your red starfish cursor casts a warm glow over each milestone along the deep-sea cable.
        </p>
      </motion.div>

      {/* Luminous vertical timeline cable */}
      <div className="relative z-10 mt-16 w-full max-w-3xl">
        <div
          aria-hidden="true"
          className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-300/60 via-sky-500/40 to-transparent"
        />

        <div className="space-y-12">
          {portfolio.journey.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: isLeft ? -26 : 26 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className={`relative flex flex-col sm:flex-row ${
                  isLeft ? 'sm:flex-row-reverse' : ''
                } items-start sm:items-center gap-6`}
              >
                {/* Glowing node on the cable */}
                <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/70 bg-slate-950 shadow-[0_0_22px_rgba(56,189,248,0.75)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                </div>

                {/* Spacer for alternating desktop layout */}
                <div className="hidden sm:block sm:w-1/2" />

                {/* Card */}
                <div className="ml-12 sm:ml-0 sm:w-1/2 deep-glass rounded-3xl p-6 hover:border-sky-300/40 transition">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-sky-300">
                    <span>{item.period}</span>
                    <Anchor className="h-3.5 w-3.5 opacity-75" />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">{item.role}</h3>
                  <div className="mt-0.5 text-xs font-medium text-cyan-200/90">
                    {item.organization} · {item.location}
                  </div>
                  <p className="mt-3 text-sm text-slate-300/85 leading-relaxed">{item.summary}</p>
                  <div className="mt-4 inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono-tech text-[10px] text-sky-100">
                    {item.highlight}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

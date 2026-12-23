import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { PortfolioData, SkillCategory, SkillItem } from '../types/portfolio';
import { audioEngine } from '../utils/audioEngine';

interface SkillsBubblesSectionProps {
  portfolio: PortfolioData;
}

const CATEGORIES: ('All' | SkillCategory)[] = ['All', 'Frontend', '3D & Motion', 'Design', 'Backend', 'Tools'];

export const SkillsBubblesSection: React.FC<SkillsBubblesSectionProps> = ({ portfolio }) => {
  const [filter, setFilter] = useState<'All' | SkillCategory>('All');
  const [selected, setSelected] = useState<SkillItem | null>(null);
  const [poppedIds, setPoppedIds] = useState<Record<string, number>>({});

  const visibleSkills = useMemo(() => {
    if (filter === 'All') return portfolio.skills;
    return portfolio.skills.filter((s) => s.category === filter);
  }, [portfolio.skills, filter]);

  const handleBubbleClick = (skill: SkillItem) => {
    audioEngine.playBubblePop(skill.level / 120);
    setSelected(skill);
    // Momentary playful pop + graceful respawn shimmer
    setPoppedIds((prev) => ({ ...prev, [skill.id]: (prev[skill.id] || 0) + 1 }));
  };

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-28 overflow-hidden"
    >
      {/* Ambient swimming fish silhouettes drifting behind the skill bubbles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-28">
        {[
          { top: '18%', duration: '24s', delay: '0s', dir: 'swimAcrossRight', size: 62 },
          { top: '42%', duration: '30s', delay: '-8s', dir: 'swimAcrossLeft', size: 84 },
          { top: '68%', duration: '26s', delay: '-14s', dir: 'swimAcrossRight', size: 54 },
          { top: '82%', duration: '34s', delay: '-4s', dir: 'swimAcrossLeft', size: 46 },
        ].map((f, i) => (
          <svg
            key={i}
            width={f.size}
            height={f.size * 0.52}
            viewBox="0 0 80 42"
            className="absolute left-0"
            style={{
              top: f.top,
              animation: `${f.dir} ${f.duration} linear ${f.delay} infinite`,
            }}
          >
            <path
              d="M16,21 C26,6 52,4 72,21 C52,38 26,36 16,21 Z M18,21 L2,10 L6,21 L2,32 Z"
              fill={i % 2 === 0 ? '#67e8f9' : '#2dd4bf'}
            />
          </svg>
        ))}
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/35 bg-teal-950/35 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-teal-100 backdrop-blur-md">
          <span>Layer 02 · Upper Twilight · 650–1,300 ft</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
          Skills in Floating Bubbles
        </h2>
        <p className="mt-3 text-sm sm:text-base text-cyan-50/80">
          Capabilities drifting alongside manta rays & reef fish. Tap any bubble to pop it and inspect details.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  audioEngine.playBubblePop(0.3);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition backdrop-blur-md border ${
                  active
                    ? 'border-cyan-200/75 bg-cyan-300/25 text-white shadow-[0_0_16px_rgba(45,212,191,0.3)]'
                    : 'border-white/15 bg-slate-950/30 text-slate-200/80 hover:border-white/35 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Organic floating bubble constellation */}
      <div className="relative z-10 mt-12 w-full max-w-5xl flex flex-wrap items-center justify-center gap-5 sm:gap-7 px-2">
        {visibleSkills.map((skill, idx) => {
          const size = Math.round(108 + (skill.level - 70) * 1.45);
          const popCount = poppedIds[skill.id] || 0;
          const isSelected = selected?.id === skill.id;

          return (
            <motion.button
              key={`${skill.id}-${popCount}`}
              type="button"
              onClick={() => handleBubbleClick(skill)}
              initial={{ opacity: 0, scale: 0.45 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ scale: 1.12, y: -8 }}
              whileTap={{ scale: 0.86 }}
              animate={{
                y: [0, idx % 2 === 0 ? -12 : 10, 0],
                x: [0, idx % 3 === 0 ? 6 : -5, 0],
              }}
              transition={{
                scale: { type: 'spring', stiffness: 320, damping: 18 },
                y: { duration: 4.8 + (idx % 4) * 0.8, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 6.2 + (idx % 3) * 0.9, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                width: `clamp(96px, ${size}px, 148px)`,
                height: `clamp(96px, ${size}px, 148px)`,
              }}
              className={`ocean-bubble flex flex-col items-center justify-center text-center p-3 focus:outline-none ${
                isSelected ? 'ring-2 ring-cyan-200/80 ring-offset-2 ring-offset-transparent' : ''
              }`}
              aria-label={`${skill.name} skill bubble (${skill.level}%)`}
            >
              <span className="font-sans text-xs sm:text-[13px] font-semibold leading-tight text-white drop-shadow-[0_2px_8px_rgba(2,18,38,0.85)]">
                {skill.name}
              </span>
              <span className="mt-1 font-mono-tech text-[10px] text-cyan-100/90 tabular-nums">
                {skill.level}%
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected skill glass readout */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="deep-glass relative z-10 mt-12 w-full max-w-xl rounded-3xl p-5 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close skill detail"
              className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-teal-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{selected.category}</span>
            </div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">{selected.name}</h3>
            <p className="mt-2 text-sm text-cyan-50/80 leading-relaxed">{selected.note}</p>
            <div className="mt-4">
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-cyan-200 mb-1.5">
                <span>Mastery Current</span>
                <span>{selected.level}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selected.level}%` }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-200"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

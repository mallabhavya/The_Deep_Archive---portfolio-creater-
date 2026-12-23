import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, ArrowUpRight } from 'lucide-react';
import { PortfolioData, ProjectItem } from '../types/portfolio';
import { audioEngine } from '../utils/audioEngine';

interface ProjectsSectionProps {
  portfolio: PortfolioData;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ portfolio }) => {
  const [active, setActive] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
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
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/35 bg-indigo-950/40 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-indigo-100 backdrop-blur-md">
          <span>Layer 03 · Twilight Zone · 1,300–3,300 ft</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
          Sunken Glass Capsules
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-200/80">
          Selected builds preserved in pressure glass where sunlight fades and jellyfish begin to glow.
        </p>
      </motion.div>

      {/* Project capsules grid */}
      <div className="relative z-10 mt-14 grid w-full max-w-6xl grid-cols-1 md:grid-cols-2 gap-6">
        {portfolio.projects.map((proj, idx) => (
          <motion.article
            key={proj.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            onClick={() => {
              audioEngine.playSonarPing();
              setActive(proj);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(proj);
              }
            }}
            className="deep-glass group relative overflow-hidden rounded-3xl p-6 sm:p-7 cursor-pointer transition-all hover:border-cyan-200/40"
          >
            {/* Accent radial wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
              style={{ backgroundColor: proj.accent }}
            />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-300/80">
                  Capsule 0{idx + 1} · {proj.year} · {proj.role}
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-semibold text-white group-hover:text-cyan-100 transition-colors">
                  {proj.title}
                </h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition group-hover:border-cyan-300/50 group-hover:bg-cyan-400/20 group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className="relative z-10 mt-2 text-sm font-medium text-cyan-100/90">{proj.subtitle}</p>
            <p className="relative z-10 mt-3 text-sm text-slate-300/85 leading-relaxed line-clamp-3">
              {proj.description}
            </p>

            <div className="relative z-10 mt-5 flex flex-wrap gap-2">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/12 bg-white/6 px-2.5 py-1 font-mono-tech text-[10px] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-slate-300">
              <span className="font-mono-tech text-[10.5px] text-cyan-200/90">{proj.impact}</span>
              <span className="text-[11px] text-slate-400 group-hover:text-white transition">Inspect →</span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Detailed Capsule Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="deep-glass relative w-full max-w-2xl rounded-3xl p-7 sm:p-9 border border-cyan-200/30"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project detail"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyan-300">
                {active.year} · {active.role}
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">{active.title}</h3>
              <p className="mt-2 text-sm font-medium text-cyan-100/90">{active.subtitle}</p>
              <p className="mt-5 text-sm sm:text-base text-slate-200/90 leading-relaxed">{active.description}</p>
              <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-950/30 p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-cyan-200">
                  Impact & Craft Highlights
                </div>
                <p className="mt-1 text-sm font-medium text-white">{active.impact}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono-tech text-xs text-slate-100">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-cyan-50 transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Preview
                  </a>
                )}
                {active.repoUrl && (
                  <a
                    href={active.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/18 transition"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

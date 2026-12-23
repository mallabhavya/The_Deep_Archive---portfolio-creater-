import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Sparkles } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface TornPaperModalProps {
  open: boolean;
  onClose: () => void;
  portfolio: PortfolioData;
}

export const TornPaperModal: React.FC<TornPaperModalProps> = ({ open, onClose, portfolio }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Message in a bottle introduction letter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 36, rotate: -3.5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -0.8 }}
            exit={{ opacity: 0, scale: 0.78, y: 28, rotate: 2.5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto torn-paper px-7 py-9 sm:px-12 sm:py-12"
          >
            {/* Small crisp cross button to close the letter and go back */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close letter"
              title="Close letter"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-amber-900/30 bg-amber-950/12 text-amber-950 transition hover:bg-amber-950/24 hover:rotate-90"
            >
              <X className="h-4 w-4 stroke-[2.5]" />
            </button>

            {/* Water-stain patina accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-10 h-36 w-36 rounded-full bg-amber-800/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-amber-900/12 blur-2xl"
            />

            {/* Header stamp */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/20 pb-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-amber-900/75">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Recovered · 340 ft · Sunlight Zone</span>
              </div>
              <div className="flex items-center gap-1 font-mono-tech text-[10px] text-amber-900/70">
                <MapPin className="h-3 w-3" />
                <span>{portfolio.location}</span>
              </div>
            </div>

            {/* Handwritten salutation */}
            <div className="relative z-10 mt-6">
              <p className="font-hand text-2xl sm:text-3xl font-semibold text-amber-950">
                Dear explorer,
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-stone-900">
                {portfolio.introHeading}
              </h3>

              <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-stone-800 font-normal">
                {portfolio.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Quick facts strip */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-amber-900/18 py-4">
                {portfolio.quickFacts.map((fact, idx) => (
                  <div key={idx}>
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-amber-900/65">
                      {fact.label}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-[13px] font-semibold text-stone-900">
                      {fact.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Signoff + wax seal */}
              <div className="mt-7 flex items-end justify-between gap-4">
                <div>
                  <p className="font-hand text-xl text-amber-950/90">{portfolio.letterSignoff}</p>
                  <p className="font-hand text-4xl font-bold text-stone-900 leading-none mt-1">
                    {portfolio.name}
                  </p>
                  <p className="mt-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-amber-900/70">
                    {portfolio.availability}
                  </p>
                </div>

                {/* Tactile crimson wax seal */}
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-700 via-red-800 to-rose-950 text-amber-100 shadow-lg shadow-amber-950/40 border-2 border-red-950/50"
                >
                  <span className="font-display text-lg font-bold">
                    {portfolio.displayFirstName.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

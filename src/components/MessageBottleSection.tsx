import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { TornPaperModal } from './TornPaperModal';
import { audioEngine } from '../utils/audioEngine';

interface MessageBottleSectionProps {
  portfolio: PortfolioData;
}

export const MessageBottleSection: React.FC<MessageBottleSectionProps> = ({ portfolio }) => {
  const [open, setOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpenBottle = () => {
    setBurstKey((n) => n + 1);
    audioEngine.playBottleOpen();
    setHasOpened(true);
    window.setTimeout(() => setOpen(true), 220);
  };

  return (
    <section
      id="intro"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-28 overflow-hidden"
    >
      {/* Subtle golden-yellow sunlight rays fading down seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 65% 0%, rgba(254, 240, 138, 0.48) 0%, rgba(186, 230, 253, 0.14) 34%, transparent 64%)',
        }}
      />
      {/* Subtle sunlit caustic band masked smoothly top & bottom so zero edge shows */}
      <div
        aria-hidden="true"
        className="caustic-band absolute inset-0 pointer-events-none opacity-38"
        style={{
          maskImage: 'linear-gradient(180deg, transparent 0%, black 22%, black 72%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 22%, black 72%, transparent 100%)',
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 text-center max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-200/60 bg-sky-950/35 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-yellow-100 backdrop-blur-md">
          <span>Layer 01 · Sunlight Zone · 10–650 ft</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
          Message in a Bottle
        </h2>
        <p className="mt-3 text-sm sm:text-base text-cyan-50/85">
          Click the drifting glass bottle to pop the cork, burst its bubbles, and read my introduction on torn parchment.
        </p>
      </motion.div>

      {/* Interactive bobbing Glass Bottle */}
      <div className="relative z-10 mt-12 sm:mt-16 flex flex-col items-center">
        {/* Expanding bubble burst when clicked */}
        {burstKey > 0 && (
          <div key={burstKey} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
            {[...Array(14)].map((_, i) => {
              const angle = (i / 14) * Math.PI * 2;
              const dist = 95 + (i % 3) * 42;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 45,
                    scale: 1.15,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-cyan-100/45 shadow-[0_0_12px_rgba(165,243,252,0.8)]"
                />
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={handleOpenBottle}
          aria-label="Open message in a bottle"
          className="group relative flex flex-col items-center focus:outline-none"
        >
          {/* Ambient pulsing halo */}
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full border border-cyan-200/45 pointer-events-none"
          />

          {/* Floating Glass Bottle SVG */}
          <motion.div
            whileHover={{ scale: 1.09, rotate: 6 }}
            whileTap={{ scale: 0.94 }}
            className="animate-bob-slow relative drop-shadow-[0_24px_42px_rgba(2,20,38,0.58)]"
          >
            <svg width="160" height="260" viewBox="0 0 160 260" className="overflow-visible">
              <defs>
                <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(224,242,254,0.72)" />
                  <stop offset="40%" stopColor="rgba(103,232,249,0.28)" />
                  <stop offset="78%" stopColor="rgba(14,116,144,0.34)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.62)" />
                </linearGradient>
                <linearGradient id="scrollGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d8b982" />
                  <stop offset="50%" stopColor="#f8edd2" />
                  <stop offset="100%" stopColor="#c7a065" />
                </linearGradient>
              </defs>

              {/* Cork stopper */}
              <rect x="64" y="18" width="32" height="26" rx="5" fill="#b47b45" stroke="#7c4a1d" strokeWidth="1.5" />
              <line x1="69" y1="26" x2="91" y2="26" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />

              {/* Glass lip & neck */}
              <rect x="59" y="40" width="42" height="10" rx="5" fill="rgba(224,242,254,0.6)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
              <path
                d="M62,50 L98,50 L102,92 C118,108 128,128 128,154 L128,218 C128,236 112,246 80,246 C48,246 32,236 32,218 L32,154 C32,128 42,108 58,92 Z"
                fill="url(#glassGrad)"
                stroke="rgba(255,255,255,0.78)"
                strokeWidth="2.2"
              />

              {/* Rolled parchment scroll inside bottle */}
              <g transform="rotate(-11 80 180)">
                <rect x="61" y="128" width="38" height="96" rx="8" fill="url(#scrollGrad)" stroke="#9a6f3a" strokeWidth="1.2" />
                <ellipse cx="80" cy="130" rx="19" ry="5" fill="#e6cf9f" stroke="#9a6f3a" strokeWidth="1" />
                {/* Red ribbon tied around scroll */}
                <rect x="60" y="170" width="40" height="7" rx="2" fill="#be123c" />
                <path d="M80,174 L70,192 M80,174 L91,191" stroke="#be123c" strokeWidth="3.5" strokeLinecap="round" />
              </g>

              {/* Specular glass reflection highlights */}
              <path
                d="M46,142 C44,172 44,196 47,222"
                fill="none"
                stroke="rgba(255,255,255,0.68)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M113,152 C114,174 114,192 112,208"
                fill="none"
                stroke="rgba(165,243,252,0.45)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Bottom water line meniscus */}
              <ellipse cx="80" cy="224" rx="40" ry="7" fill="rgba(224,242,254,0.22)" />
            </svg>
          </motion.div>

          {/* Interactive label pill */}
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-slate-950/42 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-xl shadow-lg transition group-hover:bg-cyan-400/25 group-hover:border-cyan-200">
            <MailOpen className="h-4 w-4 text-cyan-200" />
            <span>{hasOpened ? 'Open Torn-Paper Letter Again' : 'Click Bottle to Unroll Intro'}</span>
            <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          </span>
        </button>
      </div>

      {/* Torn paper modal */}
      <TornPaperModal open={open} onClose={() => setOpen(false)} portfolio={portfolio} />
    </section>
  );
};

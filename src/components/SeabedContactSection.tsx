import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Instagram, Mail, Check, Copy, ArrowUp, Sparkles, Share2 } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { encodePortfolioToUrl } from '../utils/shareCodec';
import { audioEngine } from '../utils/audioEngine';

interface SeabedContactSectionProps {
  portfolio: PortfolioData;
  isSharedPortfolio: boolean;
  onOpenBuilder: () => void;
  onAscend: () => void;
}

export const SeabedContactSection: React.FC<SeabedContactSectionProps> = ({
  portfolio,
  isSharedPortfolio,
  onOpenBuilder,
  onAscend,
}) => {
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.socials.email);
      setCopied(true);
      audioEngine.playBubblePop(0.7);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${portfolio.socials.email}`;
    }
  };

  const handleSharePortfolio = async () => {
    const shareUrl = isSharedPortfolio
      ? encodePortfolioToUrl(portfolio)
      : (() => {
          const clean = new URL(window.location.href);
          clean.searchParams.delete('ocean');
          clean.hash = '';
          return clean.toString();
        })();

    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      audioEngine.playBubblePop(0.9);
      window.setTimeout(() => setLinkCopied(false), 2600);
    } catch {
      window.prompt(`Share ${portfolio.displayFirstName}'s ocean portfolio:`, shareUrl);
    }
  };

  const beacons = [
    {
      label: 'LinkedIn',
      href: portfolio.socials.linkedin,
      icon: Linkedin,
      color: '#38bdf8',
      hint: 'Connect professionally',
    },
    {
      label: 'GitHub',
      href: portfolio.socials.github,
      icon: Github,
      color: '#e2e8f0',
      hint: 'Inspect source & repos',
    },
    {
      label: 'Instagram',
      href: portfolio.socials.instagram,
      icon: Instagram,
      color: '#f472b6',
      hint: 'Visual notes & life',
    },
    {
      label: 'Email',
      href: `mailto:${portfolio.socials.email}`,
      icon: Mail,
      color: '#fbbf24',
      hint: portfolio.socials.email,
      isEmail: true,
    },
  ];

  return (
    <section
      id="seabed"
      className="relative min-h-screen w-full flex flex-col items-center justify-end px-5 pt-28 pb-16 overflow-hidden"
    >
      {/* Warm hydrothermal seabed horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] h-80"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(251, 191, 36, 0.22) 0%, rgba(14, 165, 233, 0.14) 38%, transparent 72%)',
        }}
      />

      {/* Sculpted sandy seabed silhouette & swaying deep-sea flora */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-44 sm:h-52"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0,120 C210,88 420,148 690,114 C960,80 1190,142 1440,104 L1440,220 L0,220 Z"
          fill="#071533"
        />
        <path
          d="M0,152 C260,128 520,178 820,146 C1090,118 1280,164 1440,142 L1440,220 L0,220 Z"
          fill="#040d24"
        />
      </svg>

      {/* Main Content Resting on the Seabed */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-950/35 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-amber-200 backdrop-blur-md">
            <span>Layer 06 · The Seabed · 16,500 ft</span>
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            You’ve Reached the Floor
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/85 max-w-xl mx-auto">
            Four glowing beacons anchored in the sand — send a signal across any channel to connect or build something unforgettable.
          </p>
        </motion.div>

        {/* Grounded Social Beacon Stones: LinkedIn, GitHub, Instagram, Email */}
        <div className="mt-12 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {beacons.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="deep-glass group relative rounded-3xl p-6 flex flex-col items-center text-center hover:border-amber-200/40 transition"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 bottom-0 h-1 rounded-full opacity-55 blur-sm transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: b.color }}
                />

                <a
                  href={b.href}
                  target={b.isEmail ? undefined : '_blank'}
                  rel={b.isEmail ? undefined : 'noreferrer'}
                  className="flex flex-col items-center w-full"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/60 shadow-lg transition group-hover:scale-110"
                    style={{ boxShadow: `0 0 24px ${b.color}33` }}
                  >
                    <Icon className="h-6 w-6" style={{ color: b.color }} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{b.label}</h3>
                  <p className="mt-1 text-xs text-slate-300/80 break-all">{b.hint}</p>
                </a>

                {b.isEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono-tech text-[10px] text-amber-100 hover:bg-amber-400/20 transition"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied!' : 'Copy email'}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Version 2 CTA Card right on the seabed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="deep-glass mt-12 w-full rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-left border border-cyan-300/25"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Version 2 · Interactive Studio
            </span>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
              Want your own deep-dive ocean portfolio?
            </h3>
            <p className="mt-1 text-sm text-slate-300/85">
              Enter your name, story, skills, projects, and socials — get a live shareable link instantly. No login required.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center sm:justify-end gap-3">
            <button
              type="button"
              onClick={onOpenBuilder}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/40 transition hover:scale-[1.03]"
            >
              <Sparkles className="h-4 w-4" />
              Build Yours Now
            </button>
            <button
              type="button"
              onClick={handleSharePortfolio}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-4 py-3 text-xs font-semibold text-cyan-50 hover:bg-cyan-400/28 hover:border-cyan-200 transition"
            >
              {linkCopied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Share2 className="h-3.5 w-3.5" />}
              {linkCopied ? 'Link Copied!' : 'Share Portfolio'}
            </button>
            <button
              type="button"
              onClick={onAscend}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/6 px-4 py-3 text-xs font-semibold text-white hover:bg-white/15 transition"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Surface
            </button>
          </div>
        </motion.div>

        {/* Footer attribution */}
        <footer className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400/80">
          <span>© {new Date().getFullYear()} {portfolio.name}</span>
          <span>·</span>
          <span>Mahi Global Innovations · Challenge 01</span>
          <span>·</span>
          <span>16,500 ft Below Sea Level</span>
        </footer>
      </div>
    </section>
  );
};

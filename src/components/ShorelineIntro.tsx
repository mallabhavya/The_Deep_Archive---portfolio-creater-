import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, FastForward, RotateCcw } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { audioEngine } from '../utils/audioEngine';

type IntroPhase = 'approach' | 'leap' | 'splash' | 'revealed';

interface ShorelineIntroProps {
  portfolio: PortfolioData;
  replayKey: number;
  onStoneLanded: () => void;
  onDiveStart: () => void;
  onReplay: () => void;
}

const DOLPHIN_PALETTES = {
  coral: { back: '#1d4ed8', mid: '#3b82f6', belly: '#e0f2fe', fin: '#1e40af', highlight: '#93c5fd' },
  teal: { back: '#0e7490', mid: '#06b6d4', belly: '#ecfeff', fin: '#155e75', highlight: '#a5f3fc' },
  sunset: { back: '#334155', mid: '#64748b', belly: '#f1f5f9', fin: '#1e293b', highlight: '#bae6fd' },
  indigo: { back: '#3730a3', mid: '#6366f1', belly: '#eef2ff', fin: '#312e81', highlight: '#c7d2fe' },
};

export const ShorelineIntro: React.FC<ShorelineIntroProps> = ({
  portfolio,
  replayKey,
  onStoneLanded,
  onDiveStart,
  onReplay,
}) => {
  const [phase, setPhase] = useState<IntroPhase>('approach');
  const [splashBurst, setSplashBurst] = useState(0);
  const dolphin = DOLPHIN_PALETTES[portfolio.characterPreset] || DOLPHIN_PALETTES.coral;

  useEffect(() => {
    setPhase('approach');
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setPhase('leap'), 950));
    timers.push(
      window.setTimeout(() => {
        setPhase('splash');
        setSplashBurst((n) => n + 1);
        audioEngine.playSplash();
        onStoneLanded();
      }, 3150)
    );
    timers.push(window.setTimeout(() => setPhase('revealed'), 4050));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [replayKey, onStoneLanded]);

  const handleSkip = () => {
    setPhase('revealed');
    setSplashBurst((n) => n + 1);
    onStoneLanded();
  };

  return (
    <section
      id="surface"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-end select-none"
      aria-label="Sunlit Coastal Dolphin Leap"
    >
      {/* Bright light-blue sky with warm golden-yellow sunlight dissolving seamlessly into the continuous page ocean gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, #bae6fd 0%, #7dd3fc 24%, #e0f2fe 44%, #fef08a 58%, #fde68a 63%, rgba(135, 220, 255, 0.72) 66%, rgba(88, 201, 250, 0.16) 85%, rgba(88, 201, 250, 0) 100%)',
        }}
      />

      {/* Diagonal golden-yellow sunlight shafts from the upper-right sun */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden -z-5">
        {[
          { left: '46%', width: '110px', opacity: 0.22, rotate: -22 },
          { left: '58%', width: '150px', opacity: 0.3, rotate: -14 },
          { left: '70%', width: '95px', opacity: 0.24, rotate: -6 },
          { left: '79%', width: '130px', opacity: 0.2, rotate: 6 },
        ].map((ray, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [ray.opacity * 0.6, ray.opacity * 1.25, ray.opacity * 0.6] }}
            transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-12 h-[115%] origin-top"
            style={{
              left: ray.left,
              width: ray.width,
              transform: `rotate(${ray.rotate}deg)`,
              background: 'linear-gradient(180deg, rgba(254, 240, 138, 0.72) 0%, rgba(254, 249, 195, 0.24) 55%, transparent 92%)',
              filter: 'blur(14px)',
            }}
          />
        ))}
      </div>

      {/* Radiant Golden Sun */}
      <div
        aria-hidden="true"
        className="absolute top-[22%] left-[68%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-56 w-56 sm:h-80 sm:w-80 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 253, 224, 0.98) 0%, rgba(253, 224, 71, 0.78) 28%, rgba(251, 191, 36, 0.28) 58%, transparent 76%)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-yellow-100 shadow-[0_0_80px_rgba(253,224,71,0.95)]"
        />
      </div>

      {/* Soft sunlit fluffy coastal clouds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [-18, 22, -18] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[11%] left-[8%] flex items-end"
        >
          <div className="h-9 w-24 rounded-full bg-white/75 blur-[2px]" />
          <div className="h-14 w-28 -ml-10 rounded-full bg-white/85 blur-[1px]" />
          <div className="h-10 w-24 -ml-10 rounded-full bg-amber-50/75 blur-[2px]" />
        </motion.div>

        <motion.div
          animate={{ x: [20, -24, 20] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] right-[12%] flex items-end"
        >
          <div className="h-8 w-20 rounded-full bg-yellow-50/70 blur-[2px]" />
          <div className="h-12 w-24 -ml-8 rounded-full bg-white/80 blur-[1px]" />
          <div className="h-7 w-18 -ml-8 rounded-full bg-amber-100/65 blur-[2px]" />
        </motion.div>

        <motion.div
          animate={{ x: [-12, 16, -12] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[29%] left-[30%] h-7 w-44 rounded-full bg-white/55 blur-md"
        />
      </div>

      {/* Distant soaring seagulls */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '24%', top: '26%', scale: 1, delay: 0 },
          { left: '29%', top: '22%', scale: 0.78, delay: 0.6 },
          { left: '44%', top: '18%', scale: 0.62, delay: 1.1 },
          { left: '82%', top: '28%', scale: 0.85, delay: 0.3 },
        ].map((bird, idx) => (
          <motion.svg
            key={idx}
            width={34 * bird.scale}
            height={16 * bird.scale}
            viewBox="0 0 36 16"
            className="absolute text-sky-900/55"
            style={{ left: bird.left, top: bird.top }}
            animate={{ y: [0, -8, 0], x: [0, 12, 0] }}
            transition={{ duration: 4.2 + idx * 0.6, delay: bird.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M2,12 Q10,2 18,10 Q26,2 34,12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </motion.svg>
        ))}
      </div>

      {/* Rich Layered Tropical Coastal Scenery (distant misty peaks, cliffs, lighthouse & palms) */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[34.5%] left-0 right-0 h-56 overflow-hidden">
        {/* Far hazy azure mountain range */}
        <svg className="absolute bottom-0 left-0 w-full h-44 opacity-50" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path
            d="M0,180 L0,118 C130,68 250,132 410,82 C540,40 650,126 790,94 C940,58 1060,128 1220,76 C1330,42 1390,96 1440,86 L1440,180 Z"
            fill="#60a5fa"
          />
        </svg>

        {/* Mid-ground sunlit coastal island on the left with palm silhouettes */}
        <svg className="absolute bottom-0 left-0 w-[56%] h-40 opacity-85" viewBox="0 0 800 160" preserveAspectRatio="none">
          <path
            d="M0,160 L0,88 C95,62 205,74 300,104 C395,134 475,146 585,152 L640,160 Z"
            fill="#0e7490"
          />
          <path
            d="M0,160 L0,104 C85,84 185,96 275,122 C355,144 435,154 530,160 Z"
            fill="#0f766e"
            opacity="0.7"
          />
          {/* Subtle palm silhouettes */}
          <path d="M96,76 Q104,48 118,28" stroke="#083344" strokeWidth="4" fill="none" />
          <path d="M118,28 Q102,16 86,24 M118,28 Q128,12 146,20 M118,28 Q138,24 148,40 M118,28 Q100,26 92,42" stroke="#083344" strokeWidth="3.2" fill="none" strokeLinecap="round" />

          <path d="M148,79 Q142,56 130,38" stroke="#083344" strokeWidth="3.5" fill="none" />
          <path d="M130,38 Q114,28 102,36 M130,38 Q136,22 152,28 M130,38 Q144,36 150,50" stroke="#083344" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>

        {/* Right-side rocky headland + distant warm coastal lighthouse */}
        <svg className="absolute bottom-0 right-0 w-[40%] h-36 opacity-82" viewBox="0 0 600 150" preserveAspectRatio="none">
          <path
            d="M120,150 C220,136 300,108 400,82 C480,62 540,72 600,66 L600,150 Z"
            fill="#0369a1"
          />
          {/* Minimal lighthouse silhouette */}
          <rect x="448" y="38" width="12" height="36" fill="#f8fafc" />
          <rect x="446" y="34" width="16" height="5" fill="#dc2626" />
          <circle cx="454" cy="30" r="4" fill="#fef08a" />
          <path d="M446,34 L454,23 L462,34 Z" fill="#dc2626" />
        </svg>
      </div>

      {/* Sunlit Light-Blue Ocean Surface feathering smoothly into the continuous ocean gradient */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[35.5%] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(186, 230, 253, 0.85) 0%, rgba(135, 220, 255, 0.65) 26%, rgba(88, 201, 250, 0.25) 68%, rgba(88, 201, 250, 0) 100%)',
        }}
      >
        {/* Golden sun reflection path shimmering on the waves */}
        <div className="absolute top-1.5 left-[68%] -translate-x-1/2 w-56 sm:w-80 h-full opacity-75">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="mx-auto my-2.5 rounded-full bg-yellow-100/85"
              style={{ height: 3.5 - i * 0.15, width: `${92 - i * 8}%` }}
              animate={{
                opacity: [0.45, 0.95, 0.45],
                x: [i % 2 ? -8 : 8, i % 2 ? 8 : -8, i % 2 ? -8 : 8],
              }}
              transition={{ duration: 2.6 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        {/* Gentle layered surface waves */}
        <motion.svg
          animate={{ x: [0, -45, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-[-6%] w-[112%] h-11 -translate-y-4 opacity-70"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,30 Q90,10 180,30 T360,30 T540,30 T720,30 T900,30 T1080,30 T1260,30 T1440,30 L1440,60 L0,60 Z"
            fill="#bae6fd"
          />
        </motion.svg>
        <motion.svg
          animate={{ x: [-30, 20, -30] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-5 left-[-6%] w-[112%] h-10 opacity-45"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,30 Q120,14 240,30 T480,30 T720,30 T960,30 T1200,30 T1440,30 L1440,60 L0,60 Z"
            fill="#e0f2fe"
          />
        </motion.svg>

        {/* Sparkling water crest highlights */}
        <div className="pointer-events-none absolute inset-0">
          {[...Array(14)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-yellow-100"
              style={{
                left: `${8 + (i * 6.8) % 86}%`,
                top: `${12 + (i * 19) % 70}%`,
              }}
              animate={{ opacity: [0.1, 0.9, 0.1], scale: [0.6, 1.4, 0.6] }}
              transition={{ duration: 2.2 + (i % 4) * 0.5, delay: i * 0.18, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      {/* Classic Sunlit Sailboat bobbing calmly on the left surface — well clear of the dolphin leap (22% → 74%) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] sm:left-[9%] bottom-[34.2%] z-[15] origin-bottom"
        animate={{
          y: [0, -7, 0, -4, 0],
          rotate: [-2.2, 2.4, -1.8, 1.6, -2.2],
          x: [0, 8, 0],
        }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width="148"
          height="136"
          viewBox="0 0 160 148"
          className="w-[104px] sm:w-[148px] h-auto drop-shadow-[0_14px_22px_rgba(3,53,105,0.34)] overflow-visible"
        >
          <defs>
            <linearGradient id="sailMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="hullWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="48%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>

          {/* Fluttering red pennant flag at mast top */}
          <motion.path
            d="M78,10 Q90,7 100,13 Q90,19 78,18 Z"
            fill="#ef4444"
            animate={{ d: ['M78,10 Q90,7 100,13 Q90,19 78,18 Z', 'M78,10 Q89,14 102,11 Q90,17 78,18 Z', 'M78,10 Q90,7 100,13 Q90,19 78,18 Z'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Main wooden mast & horizontal boom */}
          <line x1="78" y1="10" x2="78" y2="108" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />
          <line x1="34" y1="96" x2="122" y2="96" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />

          {/* Main billowed sail (warm sunlit cream) */}
          <path
            d="M76,18 C52,44 38,70 36,94 L76,94 Z"
            fill="url(#sailMain)"
            stroke="rgba(180,83,9,0.22)"
            strokeWidth="1"
          />

          {/* Forward jib sail (bright white) */}
          <path
            d="M82,24 C106,48 122,74 134,94 L82,94 Z"
            fill="#f8fafc"
            stroke="rgba(148,163,184,0.3)"
            strokeWidth="1"
          />

          {/* Hull cabin & red accent stripe */}
          <rect x="44" y="96" width="54" height="12" rx="3" fill="#fef3c7" stroke="#92400e" strokeWidth="1.2" />
          <circle cx="58" cy="102" r="2.6" fill="#0ea5e9" stroke="#78350f" strokeWidth="0.9" />
          <circle cx="72" cy="102" r="2.6" fill="#0ea5e9" stroke="#78350f" strokeWidth="0.9" />
          <circle cx="86" cy="102" r="2.6" fill="#0ea5e9" stroke="#78350f" strokeWidth="0.9" />

          {/* Curved wooden boat hull */}
          <path
            d="M18,108 L144,108 C138,124 122,134 102,134 L48,134 C30,134 21,123 18,108 Z"
            fill="url(#hullWood)"
          />
          <path
            d="M21,114 L141,114"
            stroke="#ef4444"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Soft water reflection & gentle bow wake ripples */}
          <ellipse cx="80" cy="136" rx="64" ry="4.5" fill="rgba(224,242,254,0.58)" />
          <motion.ellipse
            cx="80"
            cy="137"
            rx="72"
            ry="5.5"
            fill="none"
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="1.8"
            animate={{ rx: [64, 82, 64], opacity: [0.65, 0.15, 0.65] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>

      {/* Two joyful children swimming & playing with colorful tubes near the lighthouse headland */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2.5%] sm:right-[5.5%] bottom-[30.5%] sm:bottom-[31.2%] z-[15] flex items-end gap-2 sm:gap-4"
      >
        {/* Child 1 — sunny yellow swim tube, waving happily */}
        <motion.div
          animate={{ y: [0, -5, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <svg
            width="58"
            height="58"
            viewBox="0 0 64 64"
            className="w-[42px] sm:w-[58px] h-auto overflow-visible drop-shadow-[0_6px_12px_rgba(3,53,105,0.28)]"
          >
            {/* Water ripple ring */}
            <motion.ellipse
              cx="32"
              cy="47"
              rx="24"
              ry="5"
              fill="none"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="1.6"
              animate={{ rx: [20, 28, 20], opacity: [0.72, 0.18, 0.72] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Back half of yellow swim tube */}
            <ellipse cx="32" cy="40" rx="19" ry="8.5" fill="#eab308" />
            {/* Arms waving & splashing */}
            <motion.path
              d="M21,31 Q12,24 10,17"
              fill="none"
              stroke="#f5c9a6"
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={{ rotate: [-12, 16, -12] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '21px 31px' }}
            />
            <path d="M43,32 Q50,27 52,21" fill="none" stroke="#f5c9a6" strokeWidth="4.5" strokeLinecap="round" />
            {/* Torso */}
            <rect x="24" y="28" width="16" height="15" rx="6" fill="#0ea5e9" />
            {/* Head + hair + happy smile */}
            <circle cx="32" cy="20" r="9.5" fill="#f5c9a6" />
            <path d="M22.5,19 C23,10.5 41,10.5 41.5,19 C38,14 27,14 22.5,19 Z" fill="#292524" />
            <circle cx="28.8" cy="20.5" r="1.2" fill="#1e293b" />
            <circle cx="35.2" cy="20.5" r="1.2" fill="#1e293b" />
            <path d="M28.8,24 Q32,27 35.2,24" fill="none" stroke="#7c2d12" strokeWidth="1.3" strokeLinecap="round" />
            {/* Front glossy half of yellow swim tube with white stripes */}
            <path
              d="M13,40 C13,48.5 51,48.5 51,40 C48,43 16,43 13,40 Z"
              fill="#facc15"
            />
            <ellipse cx="32" cy="40" rx="19" ry="8.5" fill="none" stroke="#fde047" strokeWidth="4.5" />
            <ellipse cx="32" cy="40" rx="11" ry="4" fill="#0284c7" opacity="0.45" />
            <path d="M22,33 L24,47 M41,33 L39,47" stroke="#ffffff" strokeWidth="2.8" opacity="0.82" />
            {/* Little play splash droplet */}
            <motion.circle
              cx="11"
              cy="14"
              r="2.1"
              fill="#e0f2fe"
              animate={{ y: [0, -6, 2], opacity: [0, 0.95, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </svg>
        </motion.div>

        {/* Child 2 — coral-red striped swim tube, gently bobbing nearby */}
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [3, -4, 3] }}
          transition={{ duration: 3.6, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mb-2 sm:mb-3"
        >
          <svg
            width="52"
            height="52"
            viewBox="0 0 64 64"
            className="w-[36px] sm:w-[50px] h-auto overflow-visible drop-shadow-[0_6px_12px_rgba(3,53,105,0.28)]"
          >
            {/* Water ripple ring */}
            <motion.ellipse
              cx="32"
              cy="47"
              rx="22"
              ry="4.5"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.5"
              animate={{ rx: [18, 26, 18], opacity: [0.68, 0.16, 0.68] }}
              transition={{ duration: 2.9, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Back half of coral swim tube */}
            <ellipse cx="32" cy="40" rx="18" ry="8" fill="#e11d48" />
            {/* Arms reaching forward */}
            <path d="M21,32 Q14,29 12,24" fill="none" stroke="#e9b892" strokeWidth="4.2" strokeLinecap="round" />
            <motion.path
              d="M43,31 Q51,25 53,18"
              fill="none"
              stroke="#e9b892"
              strokeWidth="4.2"
              strokeLinecap="round"
              animate={{ rotate: [10, -14, 10] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '43px 31px' }}
            />
            {/* Torso */}
            <rect x="24.5" y="28.5" width="15" height="14" rx="5.5" fill="#14b8a6" />
            {/* Head + ponytail + joyful grin */}
            <circle cx="42.5" cy="18" r="4.2" fill="#451a03" />
            <circle cx="32" cy="20.5" r="9" fill="#e9b892" />
            <path d="M23,19.5 C23.5,11 40.5,11 41,19.5 C37.5,14.5 27.5,14.5 23,19.5 Z" fill="#451a03" />
            <circle cx="29" cy="21" r="1.2" fill="#1e293b" />
            <circle cx="35" cy="21" r="1.2" fill="#1e293b" />
            <path d="M29,24.5 Q32,27.2 35,24.5" fill="none" stroke="#7c2d12" strokeWidth="1.3" strokeLinecap="round" />
            {/* Coral-pink striped swim tube front */}
            <ellipse cx="32" cy="40" rx="18" ry="8" fill="none" stroke="#fb7185" strokeWidth="4.5" />
            <ellipse cx="32" cy="40" rx="10.5" ry="3.8" fill="#0284c7" opacity="0.42" />
            <path d="M22,33 L24,47 M41,33 L39,47" stroke="#fef08a" strokeWidth="2.8" opacity="0.88" />
            {/* Tiny floating water ball bouncing beside them */}
            <motion.circle
              cx="4"
              cy="44"
              r="5.2"
              fill="#f97316"
              stroke="#fef08a"
              strokeWidth="1.6"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Greeting Bubble floating above the water before & during the leap */}
      <AnimatePresence>
        {(phase === 'approach' || phase === 'leap') && (
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="absolute top-[28%] left-1/2 -translate-x-1/2 z-30 rounded-full border border-white/75 bg-white/88 px-5 py-2.5 text-sky-950 shadow-xl shadow-sky-900/20 backdrop-blur-md"
          >
            <p className="font-sans text-xs sm:text-sm font-semibold whitespace-nowrap">
              {portfolio.greetingBubble}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Jumping Dolphin arcing gracefully across the sunlit horizon */}
      <motion.div
        className="pointer-events-none absolute z-20 -translate-x-1/2 translate-y-1/2"
        key={`dolphin-${replayKey}`}
        initial={{ left: '14%', bottom: '20%', rotate: -38, scale: 0.92, opacity: 0 }}
        animate={
          phase === 'approach'
            ? { left: '22%', bottom: '26%', rotate: -42, scale: 0.95, opacity: 1 }
            : phase === 'leap'
            ? {
                left: ['22%', '36%', '50%', '64%', '74%'],
                bottom: ['26%', '54%', '66%', '54%', '28%'],
                rotate: [-42, -26, 0, 32, 54],
                scale: [0.95, 1.12, 1.2, 1.1, 0.94],
                opacity: [1, 1, 1, 1, 0.9],
              }
            : {
                left: '76%',
                bottom: '16%',
                rotate: 60,
                scale: 0.78,
                opacity: 0,
              }
        }
        transition={{
          duration: phase === 'leap' ? 2.18 : 0.75,
          ease: phase === 'leap' ? [0.28, 0.08, 0.42, 1] : 'easeOut',
        }}
        style={{ width: 220, height: 112 }}
      >
        <svg viewBox="0 0 240 120" className="w-full h-full drop-shadow-[0_18px_28px_rgba(3,53,105,0.45)] overflow-visible">
          <defs>
            <linearGradient id="dolphinBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={dolphin.back} />
              <stop offset="56%" stopColor={dolphin.mid} />
              <stop offset="100%" stopColor={dolphin.belly} />
            </linearGradient>
          </defs>

          {/* Dorsal fin */}
          <path
            d="M116,40 C108,16 90,8 84,12 C94,26 95,38 92,46 Z"
            fill={dolphin.fin}
          />
          {/* Tail fluke (animated wag) */}
          <motion.g
            animate={{ rotate: [-12, 12, -12] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '34px 72px' }}
          >
            <path
              d="M36,70 C18,54 8,48 4,58 C10,66 18,72 24,74 C16,78 8,86 6,96 C16,96 28,86 38,76 Z"
              fill={dolphin.fin}
            />
          </motion.g>

          {/* Sleek arched body + curved rostrum (beak) */}
          <path
            d="M32,74 C52,50 88,36 132,38 C166,40 192,50 208,66 C220,70 232,72 234,76 C235,80 220,83 206,80 C188,92 152,96 112,88 C78,82 52,80 32,74 Z"
            fill="url(#dolphinBody)"
          />

          {/* Soft light belly curve */}
          <path
            d="M66,77 C96,86 146,94 196,80 C200,77 196,73 190,74 C150,82 104,80 66,77 Z"
            fill={dolphin.belly}
            opacity="0.92"
          />

          {/* Sunlight sheen along upper back */}
          <path
            d="M72,50 C108,38 148,40 184,52"
            fill="none"
            stroke={dolphin.highlight}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Pectoral fin */}
          <path
            d="M150,74 C142,92 128,104 116,104 C122,92 128,82 134,74 Z"
            fill={dolphin.fin}
          />

          {/* Friendly eye & smile */}
          <circle cx="194" cy="64" r="3" fill="#0f172a" />
          <circle cx="195" cy="63" r="1" fill="#ffffff" />
          <path d="M204,76 Q216,78 228,76" fill="none" stroke="#1e3a8a" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </svg>

        {/* Subtle golden water droplets trailing off the leap */}
        {phase === 'leap' &&
          [...Array(6)].map((_, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.9, 0], y: [0, 18 + i * 6], x: [-i * 8, -i * 18] }}
              transition={{ duration: 0.7, delay: i * 0.1, repeat: Infinity }}
              className="absolute left-6 top-16 h-2 w-2 rounded-full bg-white/85 shadow-[0_0_8px_#fef08a]"
            />
          ))}
      </motion.div>

      {/* Ambient looping background dolphins peeking gently after intro reveal */}
      {phase === 'revealed' && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-[24%] bottom-[31%] z-10 opacity-45"
          animate={{ x: [0, 180, 0], y: [0, -28, 0], rotate: [-14, 14, -14] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="86" height="44" viewBox="0 0 240 120">
            <path d="M116,40 C108,16 90,8 84,12 C94,26 95,38 92,46 Z" fill="#0369a1" />
            <path d="M32,74 C52,50 88,36 132,38 C166,40 192,50 208,66 C220,70 232,72 234,76 C235,80 220,83 206,80 C188,92 152,96 112,88 C78,82 52,80 32,74 Z" fill="#0c4a6e" />
          </svg>
        </motion.div>
      )}

      {/* Dramatic Dolphin Splash Crown, Ripples & Rising Bubbles */}
      {(phase === 'splash' || phase === 'revealed') && (
        <div
          key={splashBurst}
          className="absolute left-[74%] bottom-[29%] -translate-x-1/2 translate-y-1/2 z-30 pointer-events-none"
        >
          {/* Expanding sunlit ripples */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.18, opacity: 0.95 }}
              animate={{ scale: 3.1 + i * 0.95, opacity: 0 }}
              transition={{ duration: 2.0, delay: i * 0.22, ease: 'easeOut' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-yellow-100/85"
              style={{ width: 110, height: 32 }}
            />
          ))}
          {/* Splash spray droplets */}
          {[...Array(14)].map((_, i) => (
            <motion.span
              key={i}
              initial={{ x: (i - 6.5) * 9, y: 0, opacity: 0.95, scale: 0.7 }}
              animate={{
                x: (i - 6.5) * 24,
                y: -72 - (i % 4) * 32,
                opacity: 0,
                scale: 1.25,
              }}
              transition={{ duration: 1.45, delay: i * 0.04, ease: 'easeOut' }}
              className="absolute h-3 w-3 rounded-full border border-white/85 bg-sky-100/75 shadow-[0_0_8px_rgba(254,240,138,0.85)]"
            />
          ))}
        </div>
      )}

      {/* Foreground Intro Title revealed on sunlit water horizon */}
      <div className="relative z-40 mx-auto w-full max-w-4xl px-5 pb-14 sm:pb-20 pt-24 flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {phase === 'revealed' ? (
            <motion.div
              key="intro-revealed"
              initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-200/70 bg-sky-950/35 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-yellow-100 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
                Sunlit Surface · 0 ft
              </span>
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white drop-shadow-[0_6px_26px_rgba(2,44,86,0.58)]">
                {portfolio.name}
              </h1>
              <p className="mt-3 text-base sm:text-xl font-medium text-yellow-50 max-w-2xl drop-shadow-[0_2px_12px_rgba(2,44,86,0.58)]">
                {portfolio.role}
              </p>
              <p className="mt-3 text-sm sm:text-base text-sky-50/95 max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(2,44,86,0.45)]">
                {portfolio.tagline}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onDiveStart}
                  className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-950 shadow-xl shadow-sky-950/35 transition hover:scale-[1.03] hover:bg-yellow-50"
                >
                  <span>Dive beneath the waves</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </button>
                <button
                  type="button"
                  onClick={onReplay}
                  className="flex items-center gap-1.5 rounded-full border border-white/45 bg-sky-950/30 px-4 py-3 text-xs font-medium text-white backdrop-blur-md transition hover:border-white/75 hover:bg-sky-950/50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay leap</span>
                </button>
              </div>
              <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-yellow-100/90 drop-shadow">
                Your cursor is now the red starfish — scroll from sunlit blue to dark navy
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="intro-playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="rounded-full border border-white/35 bg-sky-950/35 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-yellow-100 backdrop-blur-md">
                {phase === 'approach' && 'Sunlight warms the cove…'}
                {phase === 'leap' && 'Watch the dolphin leap…'}
                {phase === 'splash' && 'Breaking into the blue…'}
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-sky-950/40 px-3.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition hover:bg-sky-950/65"
              >
                <FastForward className="h-3 w-3" />
                Skip intro
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

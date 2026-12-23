import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { DEPTH_LAYERS, MAX_DEPTH_FT } from './data/layers';
import { PortfolioData } from './types/portfolio';
import { decodePortfolioFromUrl } from './utils/shareCodec';
import { audioEngine } from './utils/audioEngine';
import { OceanCanvas } from './components/OceanCanvas';
import { StarfishCursor } from './components/StarfishCursor';
import { DepthHUD } from './components/DepthHUD';
import { ShorelineIntro } from './components/ShorelineIntro';
import { MessageBottleSection } from './components/MessageBottleSection';
import { SkillsBubblesSection } from './components/SkillsBubblesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { AbyssSection } from './components/AbyssSection';
import { SeabedContactSection } from './components/SeabedContactSection';
import { BuilderStudio } from './components/BuilderStudio';

type AppMode = 'showcase' | 'builder';

export function App() {
  const [mode, setMode] = useState<AppMode>('showcase');
  const [portfolio, setPortfolio] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [isSharedPortfolio, setIsSharedPortfolio] = useState(false);
  const [starfishActive, setStarfishActive] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [depthFt, setDepthFt] = useState(0);
  const [depthRatio, setDepthRatio] = useState(0);
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const depthRef = useRef(0);
  const cursorRef = useRef({ x: 0, y: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  // Hydrate shared V2 portfolio from ?ocean=... query param on first load
  useEffect(() => {
    const decoded = decodePortfolioFromUrl();
    if (decoded.data) {
      setPortfolio(decoded.data);
      setIsSharedPortfolio(decoded.isShared);
    }
    if (window.location.hash === '#/create') {
      setMode('builder');
    }
  }, []);

  // Track pointer for 3D camera parallax & abyssal cursor lantern
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      cursorRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      cursorRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Smooth scrolling via Lenis + continuous depth telemetry
  useEffect(() => {
    if (mode !== 'showcase') return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const updateDepthFromScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      depthRef.current = ratio;
      setDepthRatio(ratio);
      setDepthFt(ratio * MAX_DEPTH_FT);
      audioEngine.setDepth(ratio);

      const idx = Math.min(
        DEPTH_LAYERS.length - 1,
        Math.floor(ratio * DEPTH_LAYERS.length + 0.15)
      );
      setActiveLayerIndex(idx);
    };

    lenis.on('scroll', updateDepthFromScroll);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    updateDepthFromScroll();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [mode]);

  const handleJumpToLayer = useCallback((layerId: string) => {
    const el = document.getElementById(layerId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleToggleAudio = useCallback(() => {
    const next = audioEngine.toggle();
    setAudioEnabled(next);
    if (next) audioEngine.playSonarPing();
  }, []);

  const handleReplayIntro = useCallback(() => {
    setStarfishActive(false);
    setReplayKey((k) => k + 1);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.7 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenBuilder = useCallback(() => {
    setMode('builder');
    setStarfishActive(false);
    window.location.hash = '#/create';
    window.scrollTo({ top: 0 });
  }, []);

  const handleReturnToOriginal = useCallback(() => {
    setPortfolio(DEFAULT_PORTFOLIO);
    setIsSharedPortfolio(false);
    try {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('ocean');
      cleanUrl.hash = '';
      window.history.replaceState({}, '', cleanUrl.toString());
    } catch {
      // ignore if restricted
    }
    setMode('showcase');
    setStarfishActive(false);
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0 });
  }, []);

  const handleApplyFromBuilder = useCallback((data: PortfolioData, shareUrl: string) => {
    setPortfolio(data);
    setIsSharedPortfolio(true);
    try {
      window.history.replaceState({}, '', shareUrl);
    } catch {
      // ignore if restricted
    }
    setMode('showcase');
    setReplayKey((k) => k + 1);
    setStarfishActive(false);
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="relative isolate min-h-screen w-full overflow-x-hidden">
      {/* SINGLE continuous full-page vertical ocean gradient — ZERO horizontal seams, unmistakable lighter -> darker shade on every layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            mode === 'builder'
              ? 'linear-gradient(180deg, #0ea5e9 0%, #0369a1 38%, #082b5c 74%, #030a1e 100%)'
              : 'linear-gradient(180deg, #87dcff 0%, #58c9fa 14%, #24a5e8 28%, #0c7ec7 42%, #0b579b 56%, #0a3873 69%, #07224f 81%, #041332 91%, #02081a 100%)',
        }}
      />

      {/* Transparent 3D WebGL Ocean World (god rays, marine snow, fish, turtles, mantas, jellyfish, anglerfish, squids, corals) */}
      <OceanCanvas depthRef={depthRef} cursorRef={cursorRef} subtle={mode === 'builder'} />

      {mode === 'builder' ? (
        <div className="relative z-10">
          <BuilderStudio
            initialData={portfolio}
            onApplyAndPreview={handleApplyFromBuilder}
            onResetToOriginal={handleReturnToOriginal}
            isViewingCustom={isSharedPortfolio}
            defaultOwnerName={DEFAULT_PORTFOLIO.displayFirstName}
            onBack={() => {
              window.location.hash = '';
              setMode('showcase');
            }}
          />
        </div>
      ) : (
        <>
          <StarfishCursor active={starfishActive} depthRatio={depthRatio} />

          <DepthHUD
            depthFt={depthFt}
            activeLayerIndex={activeLayerIndex}
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            onJumpToLayer={handleJumpToLayer}
            onOpenBuilder={handleOpenBuilder}
            onReplayIntro={handleReplayIntro}
            onReturnToOriginal={handleReturnToOriginal}
            isSharedPortfolio={isSharedPortfolio}
            ownerName={portfolio.displayFirstName}
            defaultOwnerName={DEFAULT_PORTFOLIO.displayFirstName}
          />

          <main className="relative z-20">
            {/* 0 ft: Sunlit cove intro — dolphin leaps across golden scenery, splash reveals intro */}
            <ShorelineIntro
              portfolio={portfolio}
              replayKey={replayKey}
              onStoneLanded={() => setStarfishActive(true)}
              onDiveStart={() => handleJumpToLayer('intro')}
              onReplay={handleReplayIntro}
            />

            {/* Layer 1 (0–650 ft): Sunlight Zone — Message in a Bottle + Torn Paper Modal */}
            <MessageBottleSection portfolio={portfolio} />

            {/* Layer 2 (650–1,300 ft): Upper Twilight — Floating Skill Bubbles & Fish */}
            <SkillsBubblesSection portfolio={portfolio} />

            {/* Layer 3 (1,300–3,300 ft): Twilight Zone — Sunken Project Capsules */}
            <ProjectsSection portfolio={portfolio} />

            {/* Layer 4 (3,300–10,000 ft): Midnight Zone — Experience Deep Cable */}
            <JourneySection portfolio={portfolio} />

            {/* Layer 5 (10,000–13,500 ft): Abyssal Zone — Philosophy & Glowing Relics */}
            <AbyssSection portfolio={portfolio} />

            {/* Layer 6 (13,500–16,500 ft): The Seabed — LinkedIn, GitHub, Instagram, Email + V2 Builder CTA */}
            <SeabedContactSection
              portfolio={portfolio}
              isSharedPortfolio={isSharedPortfolio}
              onOpenBuilder={handleOpenBuilder}
              onAscend={() => handleJumpToLayer('surface')}
            />
          </main>
        </>
      )}
    </div>
  );
}

export default App;

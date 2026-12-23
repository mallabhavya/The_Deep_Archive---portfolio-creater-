import React from 'react';
import { Volume2, VolumeX, Sparkles, RotateCcw, ArrowLeft, ArrowUp } from 'lucide-react';
import { DEPTH_LAYERS } from '../data/layers';

interface DepthHUDProps {
  depthFt: number;
  activeLayerIndex: number;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onJumpToLayer: (layerId: string) => void;
  onOpenBuilder: () => void;
  onReplayIntro: () => void;
  onReturnToOriginal: () => void;
  isSharedPortfolio: boolean;
  ownerName: string;
  defaultOwnerName: string;
}

export const DepthHUD: React.FC<DepthHUDProps> = ({
  depthFt,
  activeLayerIndex,
  audioEnabled,
  onToggleAudio,
  onJumpToLayer,
  onOpenBuilder,
  onReplayIntro,
  onReturnToOriginal,
  isSharedPortfolio,
  ownerName,
  defaultOwnerName,
}) => {
  const layer = DEPTH_LAYERS[activeLayerIndex] || DEPTH_LAYERS[0];
  const depthMeters = Math.round(depthFt * 0.3048);
  const formattedFt = Math.round(depthFt).toLocaleString();
  const formattedM = depthMeters.toLocaleString();

  return (
    <>
      {/* Top navigation bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3.5 sm:px-7 pointer-events-none">
        {/* Brand + Depth readout pill */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/15 bg-slate-950/45 px-3.5 py-2 backdrop-blur-xl shadow-lg shadow-black/25">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-500"
            style={{ backgroundColor: layer.accentHex, boxShadow: `0 0 10px ${layer.accentHex}` }}
          />
          <button
            type="button"
            onClick={() => onJumpToLayer('surface')}
            className="font-display text-sm font-semibold tracking-tight text-white hover:text-cyan-200 transition-colors"
          >
            {ownerName}
          </button>
          <span className="h-3.5 w-px bg-white/15" />
          <div className="font-mono-tech flex items-baseline gap-1.5 text-[11px] sm:text-xs">
            <span className="font-semibold text-cyan-200 tabular-nums">{formattedFt} ft</span>
            <span className="hidden sm:inline text-slate-400">({formattedM} m)</span>
          </div>
          <span className="hidden md:inline-block rounded-full bg-white/8 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-200">
            {layer.zoneName}
          </span>
        </div>

        {/* Right controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {isSharedPortfolio && (
            <button
              type="button"
              onClick={onReturnToOriginal}
              title={`Return to ${defaultOwnerName}'s original portfolio`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/45 bg-amber-400/18 px-3 py-1.5 text-[11px] font-semibold text-amber-50 backdrop-blur-md shadow-lg transition hover:bg-amber-400/30 hover:border-amber-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{defaultOwnerName}&apos;s Portfolio</span>
              <span className="sm:hidden">Original</span>
            </button>
          )}
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay shoreline intro"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/45 text-slate-200 backdrop-blur-xl transition hover:border-cyan-300/50 hover:text-white"
            aria-label="Replay intro animation"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onToggleAudio}
            title={audioEnabled ? 'Mute ocean ambience' : 'Enable ocean ambience'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/45 text-slate-200 backdrop-blur-xl transition hover:border-cyan-300/50 hover:text-white"
            aria-label={audioEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {audioEnabled ? <Volume2 className="h-4 w-4 text-cyan-300" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenBuilder}
            className="group flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3.5 py-2 text-xs font-semibold text-cyan-50 backdrop-blur-xl shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-400/28 hover:border-cyan-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300 transition-transform group-hover:rotate-12" />
            <span>Create Yours</span>
          </button>
        </div>
      </header>

      {/* Left-bottom live sonar & telemetry card (desktop) */}
      <aside className="fixed bottom-5 left-5 z-40 hidden md:flex flex-col gap-1.5 rounded-2xl border border-white/12 bg-slate-950/42 px-4 py-3 backdrop-blur-xl pointer-events-none max-w-[230px]">
        <div className="flex items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-cyan-200/80">
          <span>Layer 0{layer.index}</span>
          <span>{layer.pressureAtm}</span>
        </div>
        <div className="font-display text-sm font-medium text-white">{layer.zoneName}</div>
        <div className="font-mono-tech text-[10px] text-slate-300/85">
          {layer.tempF} · {layer.species.slice(0, 2).join(' · ')}
        </div>
      </aside>

      {/* Right-side vertical depth rail */}
      <nav
        aria-label="Ocean depth layers"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-2.5"
      >
        {DEPTH_LAYERS.map((l, idx) => {
          const isActive = idx === activeLayerIndex;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => onJumpToLayer(l.id)}
              className="group flex items-center gap-2.5 py-0.5 text-right focus:outline-none"
              aria-label={`Jump to ${l.zoneName} (${l.depthStartFt} ft)`}
            >
              <span
                className={`hidden sm:inline-block rounded-full px-2 py-0.5 font-mono-tech text-[10px] tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-slate-950/65 text-cyan-100 border border-cyan-300/35 backdrop-blur-md'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-slate-200/85 bg-slate-950/45'
                }`}
              >
                {l.zoneName}
              </span>
              <span
                className={`relative block rounded-full transition-all duration-300 ${
                  isActive ? 'h-3 w-3' : 'h-2 w-2 bg-white/35 group-hover:bg-white/80'
                }`}
                style={
                  isActive
                    ? { backgroundColor: l.accentHex, boxShadow: `0 0 12px ${l.accentHex}` }
                    : undefined
                }
              />
            </button>
          );
        })}

        {activeLayerIndex >= 2 && (
          <button
            type="button"
            onClick={() => onJumpToLayer('surface')}
            title="Ascend to surface"
            className="mt-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-slate-950/45 text-cyan-200 backdrop-blur-md transition hover:border-cyan-300/60 hover:-translate-y-0.5"
            aria-label="Scroll back to top surface"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        )}
      </nav>
    </>
  );
};

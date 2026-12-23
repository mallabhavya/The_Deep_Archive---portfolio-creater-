import React, { useEffect, useRef, useState } from 'react';

interface StarfishCursorProps {
  active: boolean;
  depthRatio: number;
}

export const StarfishCursor: React.FC<StarfishCursorProps> = ({ active, depthRatio }) => {
  const starRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);
  const lanternRef = useRef<HTMLDivElement | null>(null);
  const depthRef = useRef(depthRatio);
  const [isTouch, setIsTouch] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    depthRef.current = depthRatio;
  }, [depthRatio]);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  // Single persistent rAF loop — ZERO restarts, ZERO resets, ZERO React re-renders on mousemove
  useEffect(() => {
    if (!active || isTouch) {
      document.body.classList.remove('starfish-cursor-active');
      return;
    }
    document.body.classList.add('starfish-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let initialized = false;
    let hover = false;
    let pressed = false;
    let angle = 0;
    let frameId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!initialized) {
        x = targetX;
        y = targetY;
        tx = targetX;
        ty = targetY;
        initialized = true;
      }
      const el = e.target as HTMLElement | null;
      hover = Boolean(el && el.closest('a, button, [role="button"], input, textarea, select, [data-magnetic]'));
    };

    const onDown = (e: PointerEvent) => {
      pressed = true;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 850);
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      hover = false;
      pressed = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      if (!initialized) return;

      // Instant, silky tracking for starfish; gentle wake lag for outer halo
      const dx = targetX - x;
      const dy = targetY - y;
      x += dx * 0.68;
      y += dy * 0.68;
      tx += (targetX - tx) * 0.18;
      ty += (targetY - ty) * 0.18;

      const speed = Math.min(18, Math.hypot(dx, dy));
      angle += 0.35 + speed * 0.18;

      const scale = pressed ? 0.8 : hover ? 1.26 : 1;
      const d = depthRef.current;

      if (starRef.current) {
        starRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${scale})`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${hover ? 1.4 : 1})`;
        trailRef.current.style.borderColor = hover
          ? 'rgba(253, 224, 71, 0.85)'
          : 'rgba(251, 113, 133, 0.42)';
      }
      if (lanternRef.current) {
        lanternRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%)`;
        lanternRef.current.style.opacity = d > 0.35 ? String(Math.min(1, (d - 0.35) * 1.6)) : '0';
      }
    };
    tick();

    return () => {
      document.body.classList.remove('starfish-cursor-active');
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [active, isTouch]);

  if (!active || isTouch) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[90] pointer-events-none overflow-hidden">
      {/* GPU-composited warm abyssal lantern following cursor — zero root style recalcs */}
      <div
        ref={lanternRef}
        className="fixed left-0 top-0 h-[520px] w-[520px] rounded-full will-change-transform"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(248, 113, 113, 0.14) 0%, rgba(251, 191, 36, 0.07) 32%, rgba(56, 189, 248, 0.04) 55%, transparent 72%)',
        }}
      />

      {/* Click water ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="animate-ripple absolute rounded-full border border-rose-300/70"
          style={{
            left: r.x,
            top: r.y,
            width: 34,
            height: 34,
            boxShadow: '0 0 14px rgba(244, 63, 94, 0.45)',
          }}
        />
      ))}

      {/* Soft wake halo trailing behind the red starfish */}
      <div
        ref={trailRef}
        className="fixed left-0 top-0 h-11 w-11 rounded-full border will-change-transform"
        style={{
          borderColor: 'rgba(251, 113, 133, 0.42)',
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.16) 0%, transparent 72%)',
        }}
      />

      {/* Tactile Red Starfish Cursor */}
      <div
        ref={starRef}
        className="fixed left-0 top-0 flex items-center justify-center will-change-transform"
        style={{
          width: 34,
          height: 34,
          filter: 'drop-shadow(0 3px 8px rgba(2, 18, 42, 0.48))',
        }}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full overflow-visible">
          <defs>
            <radialGradient id="starfishRed" cx="46%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="48%" stopColor="#ef4444" />
              <stop offset="86%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </radialGradient>
          </defs>
          <path
            d="M32 3.5 C35.5 3.5 37.8 14.5 40.4 20.8 C46.8 20.2 58.6 19.6 60.4 22.8 C62.2 26 52.8 32.8 48.2 37.6 C50.8 43.8 54.4 55 51.4 57.6 C48.4 60.2 38.6 52.6 32 49.4 C25.4 52.6 15.6 60.2 12.6 57.6 C9.6 55 13.2 43.8 15.8 37.6 C11.2 32.8 1.8 26 3.6 22.8 C5.4 19.6 17.2 20.2 23.6 20.8 C26.2 14.5 28.5 3.5 32 3.5 Z"
            fill="url(#starfishRed)"
            stroke="#fecaca"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="31" r="3" fill="#fde047" opacity="0.92" />
          <circle cx="32" cy="14" r="1.8" fill="#fed7aa" />
          <circle cx="32" cy="21" r="2.1" fill="#fde68a" />
          <circle cx="49" cy="25" r="1.8" fill="#fed7aa" />
          <circle cx="42" cy="28" r="2.1" fill="#fde68a" />
          <circle cx="45" cy="48" r="1.8" fill="#fed7aa" />
          <circle cx="39" cy="41" r="2.1" fill="#fde68a" />
          <circle cx="19" cy="48" r="1.8" fill="#fed7aa" />
          <circle cx="25" cy="41" r="2.1" fill="#fde68a" />
          <circle cx="15" cy="25" r="1.8" fill="#fed7aa" />
          <circle cx="22" cy="28" r="2.1" fill="#fde68a" />
        </svg>
      </div>
    </div>
  );
};

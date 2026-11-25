import React, { useEffect, useState, useCallback, useRef } from 'react';
import { MASCOT_PRESENTER_IMAGE } from '../data/valenceData';

type IntroPhase = 'intro' | 'look' | 'press' | 'reveal' | 'exit' | 'done';

export const WebsiteEntryIntro: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'intro';
  });
  const [imageReady, setImageReady] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);
  const sequenceStartedRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleSkip = useCallback(() => {
    clearAllTimers();
    setPhase('exit');
    const exitTimer = window.setTimeout(() => {
      setPhase('done');
    }, 340);
    timersRef.current.push(exitTimer);
  }, [clearAllTimers]);

  // Fallback so timeline always starts promptly even if image cache callback is delayed
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fallbackId = window.setTimeout(() => {
      setImageReady(true);
    }, 280);
    return () => window.clearTimeout(fallbackId);
  }, []);

  useEffect(() => {
    if (!imageReady || sequenceStartedRef.current || typeof window === 'undefined') {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      setPhase('done');
      return;
    }

    sequenceStartedRef.current = true;

    // 01 — INTRO (0ms - 540ms): Cat enters smoothly on #FAF9F8 canvas
    // 02 — INTERACTION (540ms - 1320ms): Switch appears, cat looks & presses switch with paw
    const tLook = window.setTimeout(() => setPhase('look'), 540);
    const tPress = window.setTimeout(() => setPhase('press'), 940);
    // 03 — BRAND REVEAL (1320ms - 2240ms): Electric-blue light spreads, VALENCE LAB logo & thin blue line draw
    const tReveal = window.setTimeout(() => setPhase('reveal'), 1320);
    // 04 — HOMEPAGE TRANSITION (2240ms - 2780ms): Smoothly dissolves into homepage
    const tExit = window.setTimeout(() => setPhase('exit'), 2240);
    const tDone = window.setTimeout(() => setPhase('done'), 2780);

    timersRef.current = [tLook, tPress, tReveal, tExit, tDone];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      sequenceStartedRef.current = false;
      clearAllTimers();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageReady, clearAllTimers, handleSkip]);

  if (phase === 'done') {
    return null;
  }

  const isSwitchVisible =
    phase === 'look' || phase === 'press' || phase === 'reveal' || phase === 'exit';
  const isSwitchPressed =
    phase === 'press' || phase === 'reveal' || phase === 'exit';
  const isBrandRevealed = phase === 'reveal' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <div
      role="dialog"
      aria-label="VALENCE LAB Brand Introduction"
      data-testid="valence-entry-intro"
      data-phase={phase}
      className={`vl-entry-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      {/* Subtle Ambient Electric-Blue Light Spread on Brand Reveal */}
      <div
        className={`vl-entry-light-spread ${isSwitchPressed ? 'is-active' : ''} ${
          isBrandRevealed ? 'is-expanded' : ''
        }`}
        aria-hidden="true"
      />

      {/* Skip Intro Button (Always Accessible, Never Blocks User) */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="skip-entry-intro-btn"
        aria-label="Skip introduction animation"
        className="vl-entry-skip-btn"
      >
        <span>Skip</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="w-3.5 h-3.5"
          aria-hidden="true"
        >
          <path
            d="M4 3.5L9.5 8L4 12.5M11.5 4V12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Center Stage: Existing Orange Cat Mascot + Minimal Electric-Blue Switch + Brand Reveal */}
      <div className="vl-entry-stage">
        {/* 3D Character & Interactive Switch Rig */}
        <div
          className={`vl-entry-character-rig phase-${phase}`}
          aria-hidden="true"
        >
          {/* Studio Floor Shadow + Subtle Electric-Blue Rim Glow */}
          <div
            className={`vl-entry-floor-shadow ${isSwitchPressed ? 'is-lit' : ''}`}
          />

          {/* Existing VALENCE LAB Orange Cat Mascot (Unmodified Appearance) */}
          <div className={`vl-entry-cat-actor phase-${phase}`}>
            <img
              src={MASCOT_PRESENTER_IMAGE}
              alt="VALENCE LAB orange cat mascot"
              onLoad={() => setImageReady(true)}
              className="vl-entry-cat-img"
              draggable={false}
            />
          </div>

          {/* 02 — Minimal Electric-Blue Switch Positioned Beneath the Cat's Extended Right Paw */}
          <div
            className={`vl-entry-switch-wrap ${isSwitchVisible ? 'is-visible' : ''} ${
              isSwitchPressed ? 'is-pressed' : ''
            }`}
          >
            {/* Expanding Electric-Blue Contact Pulse Ring */}
            <span className="vl-entry-switch-pulse-ring" />
            <span className="vl-entry-switch-pulse-ring-outer" />

            {/* Tactile Minimal Electric-Blue Switch */}
            <div className="vl-entry-switch-housing">
              <div className="vl-entry-switch-cap">
                <span className="vl-entry-switch-led" />
              </div>
            </div>
          </div>
        </div>

        {/* 03 — Brand Reveal: VALENCE LAB Logo + Wordmark + Thin Drawing Blue Line */}
        <div
          className={`vl-entry-brand-lockup ${isBrandRevealed ? 'is-revealed' : ''}`}
        >
          <div className="vl-entry-logo-row">
            <img
              src="/assets/aistudio/image_b1fd9c43.png"
              alt="VALENCE LAB Logo"
              className="vl-entry-logo-mark"
              draggable={false}
            />
            <span className="vl-entry-logo-wordmark">VALENCE LAB</span>
          </div>

          {/* Thin Electric-Blue Line Drawing Underneath Logo */}
          <div className="vl-entry-underline-track" aria-hidden="true">
            <div
              className={`vl-entry-underline-fill ${
                isBrandRevealed ? 'is-drawn' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

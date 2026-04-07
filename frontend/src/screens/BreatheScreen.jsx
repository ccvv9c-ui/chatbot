import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Wind } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import clsx from 'clsx';

const PHASES = [
  { key: 'inhale', durationMs: 4000, scale: 1.4, color: '#0A84FF' },
  { key: 'hold', durationMs: 2000, scale: 1.4, color: '#34C759' },
  { key: 'exhale', durationMs: 6000, scale: 0.65, color: '#5E5CE6' },
];

export default function BreatheScreen() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = (translations[lang] || translations.en).breathe;

  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [circleScale, setCircleScale] = useState(1.0);
  const timerRef = useRef(null);
  const roundsRef = useRef(0);

  const clearTimer = () => { if (timerRef.current) clearTimeout(timerRef.current); };

  const runPhase = useCallback((idx) => {
    const phase = PHASES[idx];
    setPhaseIndex(idx);
    setCircleScale(phase.scale);
    if (navigator.vibrate) navigator.vibrate(50);

    timerRef.current = setTimeout(() => {
      const nextIdx = (idx + 1) % PHASES.length;
      if (nextIdx === 0) {
        roundsRef.current += 1;
        setRounds(roundsRef.current);
      }
      runPhase(nextIdx);
    }, phase.durationMs);
  }, []);

  const start = useCallback(() => {
    setRunning(true);
    roundsRef.current = 0;
    setRounds(0);
    runPhase(0);
  }, [runPhase]);

  const stop = useCallback(() => {
    setRunning(false);
    clearTimer();
    setPhaseIndex(0);
    setCircleScale(1.0);
  }, []);

  useEffect(() => () => clearTimer(), []);

  const currentPhase = PHASES[phaseIndex];
  const activeColor = running ? currentPhase.color : 'var(--border)';
  const transitionMs = running ? currentPhase.durationMs : 400;

  return (
    <div data-testid="breathe-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-4 border-b border-[var(--border)]">
        <button
          data-testid="breathe-back-btn"
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active"
        >
          <ArrowLeft size={18} className="rtl-flip" />
        </button>
        <div>
          <h1 className="text-lg font-black text-[var(--text-primary)]">{t.title}</h1>
          <p className="text-xs text-[var(--text-secondary)]">{t.subtitle}</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 py-6">

        {/* Animated Circle */}
        <div className="relative flex items-center justify-center" style={{ width: 280, height: 280 }}>
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-full opacity-15"
            style={{
              backgroundColor: activeColor,
              transform: `scale(${running ? circleScale + 0.2 : 1})`,
              transition: `transform ${transitionMs}ms ease-in-out, background-color 500ms`,
            }}
          />
          {/* Middle ring */}
          <div
            className="absolute rounded-full opacity-25"
            style={{
              width: 200,
              height: 200,
              backgroundColor: activeColor,
              transform: `scale(${running ? circleScale + 0.05 : 1})`,
              transition: `transform ${transitionMs}ms ease-in-out, background-color 500ms`,
            }}
          />
          {/* Main circle */}
          <div
            data-testid="breathe-circle"
            className="rounded-full flex items-center justify-center relative z-10"
            style={{
              width: 148,
              height: 148,
              backgroundColor: running ? activeColor : 'var(--surface)',
              border: `4px solid ${activeColor}`,
              transform: `scale(${running ? circleScale : 1})`,
              transition: `transform ${transitionMs}ms ease-in-out, background-color 500ms, border-color 500ms`,
            }}
          >
            <Wind size={36} color={running ? '#fff' : 'var(--text-secondary)'} />
          </div>
        </div>

        {/* Phase Label */}
        <div className="text-center min-h-[64px] flex flex-col items-center justify-center">
          {running ? (
            <>
              <p
                data-testid="breathe-phase-label"
                className="text-4xl font-black tracking-tight transition-all duration-500"
                style={{ color: currentPhase.color }}
              >
                {t[currentPhase.key]}
              </p>
              <p className="text-xs font-medium text-[var(--text-secondary)] mt-1">{t.guide_note}</p>
            </>
          ) : (
            <>
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {rounds > 0 ? t.ready : t.subtitle}
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">{t.guide_note}</p>
            </>
          )}
        </div>

        {/* Rounds Counter */}
        {(running || rounds > 0) && (
          <div className="flex items-center gap-3 bg-[var(--surface)] rounded-2xl px-6 py-3 border border-[var(--border)]">
            <span className="text-3xl font-black text-[var(--text-primary)]">{rounds}</span>
            <span className="text-sm font-semibold text-[var(--text-secondary)]">{t.rounds}</span>
          </div>
        )}

        {/* Controls */}
        <div className="w-full flex flex-col gap-3">
          <button
            data-testid="breathe-start-stop"
            onClick={running ? stop : start}
            className="w-full min-h-[56px] rounded-xl font-bold text-lg text-white flex items-center justify-center gap-2 touch-active transition-all duration-300"
            style={{ backgroundColor: running ? '#636366' : '#0A84FF' }}
          >
            {running ? t.stop : t.start}
          </button>
          {!running && (
            <button
              data-testid="breathe-skip"
              onClick={() => navigate(-1)}
              className="w-full py-3 text-sm font-semibold text-[var(--text-secondary)] touch-active"
            >
              {t.skip}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

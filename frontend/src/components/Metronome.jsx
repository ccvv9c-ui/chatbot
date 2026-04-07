import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import clsx from 'clsx';

const BPM = 100;
const INTERVAL_MS = (60 / BPM) * 1000; // 600ms

export default function Metronome() {
  const { lang } = useLang();
  const t = translations[lang] || translations.en;
  const cpr = t.cpr;

  const [isRunning, setIsRunning] = useState(false);
  const [beat, setBeat] = useState(false);
  const [beatCount, setBeatCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [cycle, setCycle] = useState(1);

  const intervalRef = useRef(null);
  const timerRef = useRef(null);
  const beatCountRef = useRef(0);

  const triggerBeat = useCallback(() => {
    setBeat(true);
    setBeatCount(prev => {
      beatCountRef.current = prev + 1;
      if ((prev + 1) % 30 === 0) {
        setCycle(c => c + 1);
      }
      return prev + 1;
    });
    if (navigator.vibrate) {
      navigator.vibrate(80);
    }
    setTimeout(() => setBeat(false), 200);
  }, []);

  const start = () => {
    setIsRunning(true);
    setBeat(false);
    triggerBeat();
    intervalRef.current = setInterval(triggerBeat, INTERVAL_MS);
    timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
  };

  const stop = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    clearInterval(timerRef.current);
    setBeat(false);
  };

  const reset = () => {
    stop();
    setBeatCount(0);
    setSeconds(0);
    setCycle(1);
    beatCountRef.current = 0;
  };

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const compressionsInCycle = beatCount % 30 || (beatCount > 0 ? 30 : 0);
  const isBreathPhase = beatCount > 0 && beatCount % 30 === 0;

  return (
    <div data-testid="cpr-metronome" className="flex flex-col items-center gap-4">
      {/* Main Beat Display */}
      <div
        data-testid="cpr-beat-display"
        className={clsx(
          'w-44 h-44 rounded-full flex items-center justify-center flex-col transition-all duration-75 border-4',
          isRunning && beat
            ? 'bg-white border-[var(--primary)] scale-110'
            : isRunning
            ? 'bg-[var(--primary)] border-[var(--primary)] scale-100'
            : 'bg-[var(--surface)] border-[var(--border)]'
        )}
        aria-live="assertive"
        aria-label={`Beat ${beatCount}`}
      >
        <span className={clsx(
          'text-5xl font-black tracking-tighter transition-colors duration-75',
          isRunning ? (beat ? 'text-[var(--primary)]' : 'text-white') : 'text-[var(--text-secondary)]'
        )}>
          {beatCount > 0 ? beatCount : '100'}
        </span>
        <span className={clsx(
          'text-sm font-bold uppercase tracking-widest mt-1',
          isRunning ? (beat ? 'text-[var(--primary)]' : 'text-white opacity-80') : 'text-[var(--text-secondary)]'
        )}>
          {isRunning ? cpr.bpm : 'BPM'}
        </span>
      </div>

      {/* Phase Indicator */}
      {isRunning && (
        <div data-testid="cpr-phase" className={clsx(
          'px-4 py-2 rounded-xl font-bold text-sm uppercase tracking-wide text-white animate-fade-in',
          isBreathPhase ? 'bg-blue-500' : 'bg-[var(--primary)]'
        )}>
          {isBreathPhase ? cpr.breaths : `${compressionsInCycle}/30 ${cpr.compressions.replace('30 ', '')}`}
        </div>
      )}

      {/* Stats Row */}
      <div className="flex gap-4 w-full">
        <div className="flex-1 bg-[var(--surface)] rounded-xl p-3 text-center">
          <div className="text-xl font-black text-[var(--text-primary)]">{formatTime(seconds)}</div>
          <div className="text-xs text-[var(--text-secondary)] font-semibold uppercase">{cpr.timer}</div>
        </div>
        <div className="flex-1 bg-[var(--surface)] rounded-xl p-3 text-center">
          <div className="text-xl font-black text-[var(--text-primary)]">{cycle}</div>
          <div className="text-xs text-[var(--text-secondary)] font-semibold uppercase">{cpr.cycle}</div>
        </div>
        <div className="flex-1 bg-[var(--surface)] rounded-xl p-3 text-center">
          <div className="text-xl font-black text-[var(--primary)]">{BPM}</div>
          <div className="text-xs text-[var(--text-secondary)] font-semibold uppercase">{cpr.bpm}</div>
        </div>
      </div>

      {/* Instruction */}
      <div className="w-full bg-[var(--primary)] bg-opacity-10 border border-[var(--primary)] border-opacity-30 rounded-xl p-3 text-center">
        <p className="text-sm font-bold text-[var(--primary)]">{cpr.instruction}</p>
        <p className="text-xs text-[var(--text-secondary)] mt-1">{cpr.depth}</p>
      </div>

      {/* Controls */}
      <div className="flex gap-3 w-full">
        <button
          data-testid="cpr-start-stop"
          onClick={isRunning ? stop : start}
          className={clsx(
            'flex-1 flex items-center justify-center gap-2 min-h-[56px] rounded-xl font-bold text-lg text-white transition-all duration-150 touch-active',
            isRunning ? 'bg-[var(--text-secondary)]' : 'bg-[var(--primary)] hover:brightness-110'
          )}
        >
          {isRunning ? <Square size={20} fill="white" /> : <Play size={20} fill="white" />}
          {isRunning ? cpr.stop : cpr.start}
        </button>
        {(beatCount > 0 || seconds > 0) && (
          <button
            data-testid="cpr-reset"
            onClick={reset}
            className="w-14 flex items-center justify-center rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] transition-all touch-active"
          >
            <RotateCcw size={20} />
          </button>
        )}
      </div>

      {isRunning && (
        <p className="text-xs text-center text-[var(--text-secondary)]">{cpr.haptic_note}</p>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import clsx from 'clsx';

let audioCtx = null;
let currentNodes = [];

function getAudioCtx() {
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function stopAllNodes() {
  currentNodes.forEach(n => {
    try { n.stop(); } catch {}
    try { n.disconnect(); } catch {}
  });
  currentNodes = [];
}

function playSiren(ctx) {
  stopAllNodes();
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.8, ctx.currentTime);
  gainNode.connect(ctx.destination);

  let t = ctx.currentTime;
  const duration = 60;
  while (t < ctx.currentTime + duration) {
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(600, t);
    osc1.frequency.linearRampToValueAtTime(1200, t + 0.5);
    osc1.connect(gainNode);
    osc1.start(t);
    osc1.stop(t + 0.5);
    currentNodes.push(osc1);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(1200, t + 0.5);
    osc2.frequency.linearRampToValueAtTime(600, t + 1.0);
    osc2.connect(gainNode);
    osc2.start(t + 0.5);
    osc2.stop(t + 1.0);
    currentNodes.push(osc2);

    t += 1.0;
  }
  currentNodes.push(gainNode);
}

function playWhistle(ctx) {
  stopAllNodes();
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.9, ctx.currentTime);
  gainNode.connect(ctx.destination);

  let t = ctx.currentTime;
  for (let i = 0; i < 60; i++) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2800, t);
    osc.frequency.linearRampToValueAtTime(3200, t + 0.3);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.9, t);
    g.gain.linearRampToValueAtTime(0, t + 0.3);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
    currentNodes.push(osc, g);
    t += 0.5;
  }
  currentNodes.push(gainNode);
}

function playSOS(ctx) {
  stopAllNodes();
  const FREQ = 900;
  const DOT = 0.15;
  const DASH = 0.45;
  const SPACE = 0.15;
  const LETTER_SPACE = 0.4;

  const beep = (start, duration) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = FREQ;
    g.gain.setValueAtTime(0.8, start);
    g.gain.linearRampToValueAtTime(0, start + duration - 0.01);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
    currentNodes.push(osc, g);
    return start + duration + SPACE;
  };

  let t = ctx.currentTime;
  for (let loop = 0; loop < 20; loop++) {
    // S: ...
    t = beep(t, DOT); t = beep(t, DOT); t = beep(t, DOT);
    t += LETTER_SPACE;
    // O: ---
    t = beep(t, DASH); t = beep(t, DASH); t = beep(t, DASH);
    t += LETTER_SPACE;
    // S: ...
    t = beep(t, DOT); t = beep(t, DOT); t = beep(t, DOT);
    t += 1.0; // pause between SOS
  }
}

const SOUND_TYPES = [
  { id: 'siren', labelKey: 'siren', icon: Radio, play: playSiren },
  { id: 'whistle', labelKey: 'whistle', icon: Volume2, play: playWhistle },
  { id: 'sos', labelKey: 'sos', icon: Radio, play: playSOS },
];

export default function EmergencySound() {
  const { lang } = useLang();
  const t = translations[lang] || translations.en;
  const st = t.sound;

  const [active, setActive] = useState(false);
  const [selectedType, setSelectedType] = useState('siren');
  const [error, setError] = useState(null);

  const stopSound = () => {
    stopAllNodes();
    if (audioCtx && audioCtx.state !== 'closed') {
      try { audioCtx.suspend(); } catch {}
    }
    setActive(false);
    if (navigator.vibrate) navigator.vibrate(0);
  };

  const startSound = async () => {
    setError(null);
    try {
      const ctx = getAudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const soundType = SOUND_TYPES.find(s => s.id === selectedType);
      soundType.play(ctx);
      setActive(true);
      if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
    } catch (err) {
      setError('Audio not supported in this browser');
    }
  };

  const toggleSound = () => {
    if (active) stopSound();
    else startSound();
  };

  useEffect(() => () => stopSound(), []);

  const selectedLabel = SOUND_TYPES.find(s => s.id === selectedType);

  return (
    <div data-testid="emergency-sound" className="flex flex-col items-center gap-4">
      {/* Main Alert Button */}
      <button
        data-testid="sound-toggle-btn"
        onClick={toggleSound}
        className={clsx(
          'w-48 h-48 rounded-full flex items-center justify-center flex-col gap-2 text-white font-black text-lg uppercase tracking-wide transition-all duration-150 touch-active shadow-lg',
          active
            ? 'bg-[var(--warning)] animate-pulse scale-105 border-4 border-white'
            : 'bg-[var(--primary)] hover:brightness-110 border-4 border-transparent'
        )}
      >
        {active ? <VolumeX size={48} strokeWidth={2.5} /> : <Volume2 size={48} strokeWidth={2.5} />}
        <span className="text-base">{active ? st.stop : st.start}</span>
      </button>

      {/* Sound Type Selector */}
      <div className="flex gap-2 w-full">
        {SOUND_TYPES.map(({ id, labelKey, icon: Icon }) => (
          <button
            key={id}
            data-testid={`sound-type-${id}`}
            onClick={() => {
              if (active) stopSound();
              setSelectedType(id);
            }}
            className={clsx(
              'flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-xs font-bold transition-all touch-active border',
              selectedType === id
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)]'
            )}
          >
            <Icon size={18} />
            {st.types[labelKey]}
          </button>
        ))}
      </div>

      {/* Warning */}
      <div className="w-full bg-[var(--warning)] bg-opacity-10 border border-[var(--warning)] border-opacity-40 rounded-xl p-3 text-center">
        <p className="text-xs font-semibold text-[var(--text-secondary)]">{st.warning}</p>
      </div>

      {error && (
        <p className="text-sm text-[var(--primary)] text-center">{error}</p>
      )}
    </div>
  );
}

import React, { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import Metronome from '../components/Metronome';

export default function CPRScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;

  const [beatFlash, setBeatFlash] = useState(false);

  const handleBeat = useCallback(() => {
    setBeatFlash(true);
    setTimeout(() => setBeatFlash(false), 120);
  }, []);

  return (
    <div data-testid="cpr-screen" className="relative flex flex-col min-h-full pb-20 screen-enter">
      {/* Full-screen beat flash overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          backgroundColor: 'var(--primary)',
          opacity: beatFlash ? 0.18 : 0,
          transition: beatFlash ? 'none' : 'opacity 200ms ease-out',
        }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-4 border-b border-[var(--border)] relative z-10">
        <button
          data-testid="cpr-back-btn"
          onClick={() => navigate(`/category/${id}/steps`)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active flex-shrink-0"
        >
          <ArrowLeft size={18} className="rtl-flip" />
        </button>
        <div>
          <h1 className="text-lg font-black text-[var(--text-primary)]">{t.cpr.title}</h1>
          <p className="text-xs text-[var(--text-secondary)]">{t.cpr.rate_hint}</p>
        </div>
      </div>

      {/* Metronome */}
      <div className="flex-1 px-5 py-5 flex flex-col items-center justify-center relative z-10">
        <Metronome onBeat={handleBeat} />
      </div>
    </div>
  );
}

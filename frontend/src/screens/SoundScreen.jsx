import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import EmergencySound from '../components/EmergencySound';

export default function SoundScreen() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;

  return (
    <div data-testid="sound-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      <div className="flex items-center gap-3 px-4 pt-4 pb-4 border-b border-[var(--border)]">
        <button
          data-testid="sound-back-btn"
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active"
        >
          <ArrowLeft size={18} className="rtl-flip" />
        </button>
        <div>
          <h1 className="text-lg font-black text-[var(--text-primary)]">{t.sound.title}</h1>
        </div>
      </div>

      <div className="flex-1 px-5 py-6 flex flex-col items-center justify-center">
        <EmergencySound />
      </div>
    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import emergencyData, { CATEGORIES_ORDER } from '../data/emergencyData';
import { getCategoryIcon } from '../components/CategoryIcons';
import { Sun, Moon, ChevronRight, Siren, GitBranch, Wind } from 'lucide-react';
import clsx from 'clsx';

function LanguageFlag({ code }) {
  const flags = { en: '🇬🇧', ar: '🇸🇦', es: '🇪🇸', fr: '🇫🇷' };
  return <span className="text-base">{flags[code] || code.toUpperCase()}</span>;
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, setLang, supportedLangs } = useLang();
  const t = translations[lang] || translations.en;

  const urgencyColor = {
    critical: 'var(--primary)',
    urgent: '#D97706',
    important: '#7C3AED',
  };

  return (
    <div data-testid="home-screen" className="flex flex-col min-h-full pb-20">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 bg-[var(--background)]">
        <div className="flex items-start justify-between mb-1">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)] leading-tight">
              {t.appName}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] font-medium mt-0.5">{t.appTagline}</p>
          </div>
          <button
            data-testid="theme-toggle"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all touch-active"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Language Switcher */}
        <div className="flex gap-1.5 mt-3">
          {supportedLangs.map(code => (
            <button
              key={code}
              data-testid={`lang-${code}`}
              onClick={() => setLang(code)}
              className={clsx(
                'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all touch-active border',
                lang === code
                  ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)]'
              )}
            >
              <LanguageFlag code={code} />
              <span>{code.toUpperCase()}</span>
            </button>
          ))}
        </div>

        {/* Emergency Siren Banner */}
        <button
          data-testid="emergency-sound-quick"
          onClick={() => navigate('/sound')}
          className="mt-4 w-full flex items-center justify-between bg-[var(--primary)] text-white rounded-xl px-4 py-3 min-h-[52px] touch-active hover:brightness-110 transition-all"
        >
          <div className="flex items-center gap-2">
            <Siren size={20} strokeWidth={2.5} />
            <span className="font-bold text-sm">{t.home.emergency_alert}</span>
          </div>
          <ChevronRight size={18} className="opacity-70 rtl-flip" />
        </button>
      </div>

      {/* Smart Decision Tree Card */}
      <div className="px-4 pb-3">
        <button
          data-testid="home-decision-tree-card"
          onClick={() => navigate('/decision')}
          className="w-full flex items-center gap-4 p-4 rounded-2xl text-white touch-active overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #0F2027, #203A43, #2C5364)' }}
        >
          <div className="w-12 h-12 rounded-xl bg-white bg-opacity-15 flex items-center justify-center flex-shrink-0">
            <GitBranch size={24} color="white" />
          </div>
          <div className="flex-1 text-start">
            <p className="font-black text-base leading-tight">{t.home.decision_card_title}</p>
            <p className="text-xs opacity-70 mt-0.5 leading-snug">{t.home.decision_card_subtitle}</p>
          </div>
          <ChevronRight size={20} className="opacity-60 rtl-flip flex-shrink-0" />
        </button>
      </div>

      {/* Breathe Button */}
      <div className="px-4 pb-4">
        <button
          data-testid="home-breathe-btn"
          onClick={() => navigate('/breathe')}
          className="w-full flex items-center gap-3 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] touch-active hover:border-[#0A84FF] transition-all"
        >
          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#0A84FF20' }}>
            <Wind size={18} color="#0A84FF" />
          </div>
          <div className="flex-1 text-start">
            <p className="font-bold text-sm text-[var(--text-primary)]">{t.home.breathe_btn}</p>
          </div>
          <ChevronRight size={14} className="opacity-30 rtl-flip" />
        </button>
      </div>

      {/* Section Title */}
      <div className="px-5 pb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
          {t.home.subtitle}
        </h2>
      </div>

      {/* Category Grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {CATEGORIES_ORDER.map(catId => {
          const cat = emergencyData[catId];
          const catTranslation = t.categories[catId];
          const color = cat.color;
          const urgency = cat.urgency;

          return (
            <button
              key={catId}
              data-testid={`category-${catId}`}
              onClick={() => navigate(`/category/${catId}`)}
              className="relative flex flex-col items-start p-4 rounded-2xl min-h-[120px] bg-[var(--surface)] border hover:border-current transition-all duration-150 touch-active overflow-hidden text-start"
              style={{ borderColor: `${color}30` }}
            >
              <div className="absolute inset-0 opacity-5 rounded-2xl" style={{ backgroundColor: color }} />
              <div className="mb-3 relative z-10">
                {getCategoryIcon(catId, 44, color)}
              </div>
              <div
                className="absolute top-3 end-3 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: urgencyColor[urgency] || color }}
              >
                {catTranslation?.badge || urgency}
              </div>
              <div className="relative z-10 w-full">
                <h3 className="font-black text-sm text-[var(--text-primary)] leading-tight">
                  {catTranslation?.title || cat.title.en}
                </h3>
                <p className="text-[11px] text-[var(--text-secondary)] font-medium mt-0.5 leading-tight">
                  {catTranslation?.subtitle || cat.subtitle.en}
                </p>
              </div>
              <ChevronRight size={16} className="absolute bottom-3 end-3 opacity-30 rtl-flip" style={{ color }} />
            </button>
          );
        })}
      </div>

      {/* Developer Credit */}
      <div className="px-5 mt-4 pb-2">
        <p className="text-center text-[10px] text-[var(--text-secondary)] opacity-60 font-medium">
          Jafar Electronic Office · مكتب جعفر الإلكتروني · Offline Ready
        </p>
      </div>
    </div>
  );
}

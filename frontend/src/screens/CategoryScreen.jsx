import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Activity, ExternalLink } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import emergencyData from '../data/emergencyData';
import { subcategoryData } from '../data/subcategoryData';
import { getCategoryIcon } from '../components/CategoryIcons';
import clsx from 'clsx';

export default function CategoryScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;

  const cat = emergencyData[id];
  if (!cat) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-6">
        <p className="text-[var(--text-secondary)]">Category not found</p>
        <button onClick={() => navigate('/')} className="mt-4 text-[var(--primary)] font-bold">
          Go Home
        </button>
      </div>
    );
  }

  const title = cat.title[lang] || cat.title.en;
  const subtitle = cat.subtitle[lang] || cat.subtitle.en;
  const description = cat.description[lang] || cat.description.en;
  const color = cat.color;

  return (
    <div data-testid="category-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      {/* Hero Header */}
      <div className="relative px-5 pt-12 pb-8" style={{ backgroundColor: `${color}18` }}>
        <button
          data-testid="back-button"
          onClick={() => navigate(-1)}
          className="absolute top-4 start-4 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--background)] bg-opacity-80 text-[var(--text-primary)] touch-active"
        >
          <ArrowLeft size={20} className="rtl-flip" />
        </button>
        <div className="flex flex-col items-center text-center gap-3 mt-2">
          {getCategoryIcon(id, 72, color)}
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">{title}</h1>
            <p className="text-[var(--text-secondary)] font-medium mt-1">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 py-5">
        {/* Description */}
        <div
          className="rounded-xl p-4 mb-5 border"
          style={{ backgroundColor: `${color}0D`, borderColor: `${color}30` }}
        >
          <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">{description}</p>
        </div>

        {/* Step Count */}
        <div className="flex items-center gap-2 mb-4">
          <Activity size={16} style={{ color }} />
          <span className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wide">
            {cat.steps.length} {t.steps.step}s
          </span>
        </div>

        {/* Steps Preview */}
        <div className="flex flex-col gap-2 mb-6">
          {cat.steps.map((step, idx) => {
            const stepTitle = step.title[lang] || step.title.en;
            return (
              <div
                key={step.id}
                className={clsx(
                  'flex items-center gap-3 p-3 rounded-xl border',
                  step.critical
                    ? 'bg-[var(--primary)] bg-opacity-5 border-[var(--primary)] border-opacity-20'
                    : 'bg-[var(--surface)] border-[var(--border)]'
                )}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ backgroundColor: step.critical ? 'var(--primary)' : color }}
                >
                  {idx + 1}
                </div>
                <span className="text-sm font-semibold text-[var(--text-primary)] flex-1">{stepTitle}</span>
                {step.critical && (
                  <span className="text-[9px] font-black uppercase bg-[var(--primary)] text-white px-1.5 py-0.5 rounded-full flex-shrink-0">
                    {t.steps.critical_warning}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Detailed Scenario Guides */}
        {cat.subcategories && cat.subcategories.length > 0 && (
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              {t.steps.detailed_guides}
            </p>
            <div className="flex flex-col gap-2">
              {cat.subcategories.map(sub => {
                const hasGuide = !!subcategoryData[sub.id];
                return hasGuide ? (
                  <button
                    key={sub.id}
                    data-testid={`subcategory-${sub.id}`}
                    onClick={() => navigate(`/subcategory/${sub.id}/steps`)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all touch-active text-start"
                    style={{ borderColor: `${color}40`, backgroundColor: `${color}08` }}
                  >
                    <ExternalLink size={14} style={{ color }} className="flex-shrink-0" />
                    <span className="text-sm font-bold flex-1" style={{ color }}>
                      {sub.title[lang] || sub.title.en}
                    </span>
                    <ChevronRight size={14} className="opacity-40 rtl-flip" style={{ color }} />
                  </button>
                ) : (
                  <span
                    key={sub.id}
                    className="px-3 py-2 rounded-xl text-xs font-bold border inline-block"
                    style={{ borderColor: `${color}30`, color }}
                  >
                    {sub.title[lang] || sub.title.en}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Start Button */}
        <button
          data-testid="start-guide-button"
          onClick={() => navigate(`/category/${id}/steps`)}
          className="w-full min-h-[56px] rounded-xl font-bold text-lg text-white flex items-center justify-center gap-2 hover:brightness-110 transition-all touch-active"
          style={{ backgroundColor: color }}
        >
          {t.steps.start}
          <ChevronRight size={20} className="rtl-flip" />
        </button>
      </div>
    </div>
  );
}

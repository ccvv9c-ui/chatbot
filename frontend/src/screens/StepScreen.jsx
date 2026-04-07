import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ChevronLeft, Lightbulb, AlertTriangle, RotateCcw, CheckCircle, Activity } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import emergencyData from '../data/emergencyData';
import { getCategoryIcon } from '../components/CategoryIcons';
import clsx from 'clsx';

export default function StepScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;

  const [currentStep, setCurrentStep] = useState(0);
  const [showTip, setShowTip] = useState(false);

  const cat = emergencyData[id];
  if (!cat) return null;

  const steps = cat.steps;
  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  const color = cat.color;
  const stepTitle = step.title[lang] || step.title.en;
  const stepDesc = step.description[lang] || step.description.en;
  const stepTip = step.tip?.[lang] || step.tip?.en;

  const goNext = () => {
    setShowTip(false);
    if (!isLast) setCurrentStep(s => s + 1);
  };

  const goPrev = () => {
    setShowTip(false);
    if (!isFirst) setCurrentStep(s => s - 1);
  };

  const restart = () => {
    setCurrentStep(0);
    setShowTip(false);
  };

  if (isLast && currentStep === steps.length - 1 && false) {
    // Completion screen - handled below
  }

  return (
    <div data-testid="step-screen" className="flex flex-col min-h-full pb-24 screen-enter">
      {/* Top Bar */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3 bg-[var(--background)]">
        <button
          data-testid="steps-back-btn"
          onClick={() => navigate(`/category/${id}`)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active flex-shrink-0"
        >
          <ArrowLeft size={18} className="rtl-flip" />
        </button>
        <div className="flex-1">
          <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wide">
            {cat.title[lang] || cat.title.en}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1.5 bg-[var(--surface)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, backgroundColor: color }}
              />
            </div>
            <span className="text-xs font-bold text-[var(--text-secondary)] flex-shrink-0">
              {currentStep + 1}/{steps.length}
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          {getCategoryIcon(id, 32, color)}
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 px-4 py-3">
        {/* Step Number + Critical Badge */}
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-black text-lg text-white flex-shrink-0"
            style={{ backgroundColor: step.critical ? 'var(--primary)' : color }}
          >
            {currentStep + 1}
          </div>
          {step.critical && (
            <div className="flex items-center gap-1 bg-[var(--primary)] bg-opacity-10 border border-[var(--primary)] border-opacity-30 px-2 py-1 rounded-lg">
              <AlertTriangle size={12} className="text-[var(--primary)]" />
              <span className="text-xs font-black uppercase text-[var(--primary)]">{t.steps.critical_warning}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)] mb-4 leading-tight">
          {stepTitle}
        </h2>

        {/* Description Card */}
        <div
          className="rounded-2xl p-5 mb-4 border"
          style={{
            backgroundColor: step.critical ? `rgba(255,59,48,0.06)` : `${color}0A`,
            borderColor: step.critical ? 'rgba(255,59,48,0.2)' : `${color}25`,
          }}
        >
          <p className="text-base font-medium text-[var(--text-primary)] leading-relaxed">{stepDesc}</p>
        </div>

        {/* Tip Toggle */}
        {stepTip && (
          <div className="mb-4">
            <button
              data-testid="show-tip-btn"
              onClick={() => setShowTip(v => !v)}
              className="flex items-center gap-2 text-sm font-bold text-[var(--secondary)] touch-active"
            >
              <Lightbulb size={16} />
              {t.steps.tip}
              <ChevronRight
                size={14}
                className={clsx('transition-transform duration-150', showTip ? 'rotate-90' : '')}
              />
            </button>
            {showTip && (
              <div className="mt-2 bg-[var(--secondary)] bg-opacity-8 border border-[var(--secondary)] border-opacity-20 rounded-xl p-3 animate-fade-in">
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">{stepTip}</p>
              </div>
            )}
          </div>
        )}

        {/* Step Dots - larger tap targets */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {steps.map((s, idx) => (
            <button
              key={idx}
              data-testid={`step-dot-${idx}`}
              onClick={() => { setCurrentStep(idx); setShowTip(false); }}
              className={clsx(
                'rounded-full transition-all duration-200 touch-active p-1.5',
                idx === currentStep
                  ? 'w-8 h-5'
                  : idx < currentStep
                  ? 'w-5 h-5'
                  : 'w-5 h-5 opacity-30'
              )}
            >
              <div className={clsx(
                'rounded-full w-full h-full',
                idx === currentStep ? 'h-2.5' : 'h-2'
              )}
              style={{ backgroundColor: idx <= currentStep ? color : 'var(--border)' }}
              />
            </button>
          ))}
        </div>

        {/* CPR Metronome Quick Access */}
        {cat.hasCPRMetronome && (
          <button
            data-testid="cpr-metronome-quick"
            onClick={() => navigate(`/category/${id}/cpr`)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-bold text-sm mb-2 touch-active hover:bg-[var(--primary)] hover:bg-opacity-10 transition-all"
          >
            <Activity size={18} />
            {t.cpr.title} →
          </button>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-16 start-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pb-2">
        {isLast ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center gap-2 py-3 bg-[var(--success)] bg-opacity-10 border border-[var(--success)] border-opacity-30 rounded-xl">
              <CheckCircle size={18} className="text-[var(--success)]" />
              <span className="font-bold text-[var(--success)]">{t.steps.complete}</span>
            </div>
            <div className="flex gap-2">
              <button
                data-testid="steps-prev-btn"
                onClick={goPrev}
                className="flex-1 min-h-[52px] rounded-xl bg-[var(--surface)] border border-[var(--border)] font-bold text-[var(--text-secondary)] flex items-center justify-center gap-2 touch-active"
              >
                <ChevronLeft size={18} className="rtl-flip" />
                {t.steps.previous}
              </button>
              <button
                data-testid="steps-restart-btn"
                onClick={restart}
                className="flex-1 min-h-[52px] rounded-xl border font-bold flex items-center justify-center gap-2 touch-active"
                style={{ borderColor: color, color }}
              >
                <RotateCcw size={16} />
                {t.steps.restart}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            {!isFirst && (
              <button
                data-testid="steps-prev-btn"
                onClick={goPrev}
                className="w-14 min-h-[56px] rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] touch-active"
              >
                <ChevronLeft size={20} className="rtl-flip" />
              </button>
            )}
            <button
              data-testid="steps-next-btn"
              onClick={goNext}
              className="flex-1 min-h-[56px] rounded-xl font-bold text-base text-white flex items-center justify-center gap-2 hover:brightness-110 transition-all touch-active"
              style={{ backgroundColor: color }}
            >
              {t.steps.next}
              <ChevronRight size={20} className="rtl-flip" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

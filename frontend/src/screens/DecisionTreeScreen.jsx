import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, ChevronRight, CheckCircle, BookOpen } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import decisionTree from '../data/decisionTree';
import clsx from 'clsx';

export default function DecisionTreeScreen() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;
  const dt = t.decision;

  const [history, setHistory] = useState(['start']);
  const [result, setResult] = useState(null);

  const currentNodeId = history[history.length - 1];
  const currentNode = decisionTree[currentNodeId];

  const handleOption = (option) => {
    if (option.action) {
      setResult({ action: option.action, label: option.label });
    } else if (option.result) {
      setResult({ direct: option.result });
    } else if (option.next) {
      setHistory(prev => [...prev, option.next]);
    }
  };

  const goBack = () => {
    if (history.length > 1) {
      setHistory(prev => prev.slice(0, -1));
      setResult(null);
    }
  };

  const restart = () => {
    setHistory(['start']);
    setResult(null);
  };

  if (result) {
    const isAction = !!result.action;
    return (
      <div data-testid="decision-result" className="flex flex-col min-h-full pb-20 screen-enter">
        <div className="flex items-center gap-3 px-4 pt-4 pb-4 border-b border-[var(--border)]">
          <button
            data-testid="decision-back-result"
            onClick={() => setResult(null)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active"
          >
            <ArrowLeft size={18} className="rtl-flip" />
          </button>
          <h1 className="text-lg font-black text-[var(--text-primary)]">{dt.result}</h1>
        </div>

        <div className="flex-1 px-5 py-6 flex flex-col items-center justify-center gap-5">
          <div className="w-20 h-20 rounded-full bg-[var(--success)] bg-opacity-15 flex items-center justify-center">
            <CheckCircle size={40} className="text-[var(--success)]" />
          </div>

          <div className="text-center">
            <h2 className="text-xl font-black text-[var(--text-primary)] mb-2">
              {isAction
                ? (result.label?.[lang] || result.label?.en)
                : (result.direct?.title?.[lang] || result.direct?.title?.en)}
            </h2>
            {!isAction && result.direct?.instructions && (
              <div className="mt-3 p-4 bg-[var(--surface)] rounded-xl text-start border border-[var(--border)]">
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {result.direct.instructions[lang] || result.direct.instructions.en}
                </p>
              </div>
            )}
          </div>

          {isAction && (
            <button
              data-testid="decision-view-guide"
              onClick={() => navigate(`/category/${result.action}`)}
              className="w-full min-h-[56px] rounded-xl bg-[var(--primary)] text-white font-bold text-base flex items-center justify-center gap-2 touch-active hover:brightness-110"
            >
              <BookOpen size={20} />
              {dt.view_guide}
            </button>
          )}

          <button
            data-testid="decision-restart"
            onClick={restart}
            className="w-full min-h-[52px] rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] font-bold flex items-center justify-center gap-2 touch-active"
          >
            <RotateCcw size={18} />
            {dt.start_over}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="decision-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2 mb-1">
          {history.length > 1 && (
            <button
              data-testid="decision-back-btn"
              onClick={goBack}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] touch-active me-1"
            >
              <ArrowLeft size={16} className="rtl-flip" />
            </button>
          )}
          <div>
            <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
              {dt.title}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{dt.subtitle}</p>
          </div>
        </div>

        {/* Breadcrumb */}
        {history.length > 1 && (
          <div className="flex items-center gap-1 mt-2 flex-wrap">
            {history.map((id, idx) => (
              <React.Fragment key={id}>
                {idx > 0 && <ChevronRight size={10} className="text-[var(--border)] rtl-flip" />}
                <span className={clsx(
                  'text-[10px] font-semibold uppercase tracking-wide',
                  idx === history.length - 1 ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]'
                )}>
                  {idx === 0 ? 'Start' : id.replace(/_/g, ' ')}
                </span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      {/* Question + Options */}
      <div className="flex-1 px-4 py-4">
        <h2 className="text-base font-bold text-[var(--text-secondary)] uppercase tracking-wide mb-4">
          {currentNode?.question?.[lang] || currentNode?.question?.en}
        </h2>

        <div className="flex flex-col gap-2">
          {currentNode?.options?.map((option) => {
            const label = option.label[lang] || option.label.en;
            return (
              <button
                key={option.id}
                data-testid={`decision-option-${option.id}`}
                onClick={() => handleOption(option)}
                className="w-full text-start p-4 bg-[var(--surface)] rounded-xl flex items-center justify-between gap-3 border border-[var(--border)] min-h-[64px] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:bg-opacity-5 transition-all duration-150 touch-active"
              >
                <span className="text-sm font-semibold text-[var(--text-primary)] flex-1 leading-snug">
                  {label}
                </span>
                <ChevronRight size={18} className="text-[var(--text-secondary)] flex-shrink-0 rtl-flip" />
              </button>
            );
          })}
        </div>

        {/* Restart */}
        {history.length > 1 && (
          <button
            data-testid="decision-restart-inline"
            onClick={restart}
            className="mt-4 flex items-center gap-1.5 text-sm text-[var(--text-secondary)] touch-active"
          >
            <RotateCcw size={14} />
            {dt.start_over}
          </button>
        )}
      </div>
    </div>
  );
}

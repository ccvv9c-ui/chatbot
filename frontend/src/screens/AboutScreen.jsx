import React from 'react';
import { useLang } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import translations from '../data/translations';
import { Globe, Shield, Wifi, Sun, Moon, Mail } from 'lucide-react';
import clsx from 'clsx';

const AMBULANCE_IMG = 'https://images.unsplash.com/photo-1760783544473-33be6396eb5a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGVtZXJnZW5jeSUyMHJlc2N1ZXxlbnwwfHx8fDE3NzU1ODU1ODN8MA&ixlib=rb-4.1.0&q=85&w=600';

export default function AboutScreen() {
  const { lang, setLang, supportedLangs, langNames } = useLang();
  const { theme, toggle } = useTheme();
  const t = translations[lang] || translations.en;
  const about = t.about;
  const st = t.settings;

  const features = [
    { icon: Shield, label: about.offline_note },
    { icon: Globe, label: about.languages_note },
    { icon: Wifi, label: about.made_with },
  ];

  return (
    <div data-testid="about-screen" className="flex flex-col min-h-full pb-20 screen-enter">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-b-3xl mb-5">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black z-10" />
        <img
          src={AMBULANCE_IMG}
          alt="Emergency Medical"
          className="w-full h-44 object-cover opacity-50"
          loading="eager"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center">
          <h1 className="text-2xl font-black text-white tracking-tight">{about.company}</h1>
          <p className="text-sm font-bold text-[var(--primary)] mt-1">{about.tagline}</p>
          <p className="text-xs text-white opacity-60 mt-1" dir="rtl">{about.developer_name_ar}</p>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-4">
        {/* Developer Info */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{about.title}</h2>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-black text-lg flex-shrink-0">
              J
            </div>
            <div>
              <p className="font-black text-[var(--text-primary)]">{about.developer_name}</p>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5" dir="rtl">{about.developer_name_ar}</p>
              <a
                href={`mailto:${about.email}`}
                className="flex items-center gap-1.5 text-xs text-[var(--secondary)] mt-1.5 font-semibold"
                data-testid="about-email"
              >
                <Mail size={12} />
                {about.email}
              </a>
            </div>
          </div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed mt-3 border-t border-[var(--border)] pt-3">
            {about.description}
          </p>
        </div>

        {/* App Features */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">
            {about.app_version}
          </h2>
          {features.map(({ icon: Icon, label }, idx) => (
            <div key={idx} className="flex items-start gap-3 mb-2 last:mb-0">
              <div className="w-8 h-8 rounded-lg bg-[var(--primary)] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-[var(--primary)]" />
              </div>
              <p className="text-sm text-[var(--text-primary)] font-medium leading-tight pt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Theme Toggle */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{st.theme}</h2>
          <div className="flex gap-2">
            <button
              data-testid="theme-light-btn"
              onClick={() => theme === 'dark' && toggle()}
              className={clsx(
                'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border font-bold text-sm transition-all touch-active',
                theme === 'light'
                  ? 'bg-[var(--warning)] border-[var(--warning)] text-black'
                  : 'bg-[var(--background)] border-[var(--border)] text-[var(--text-secondary)]'
              )}
            >
              <Sun size={16} />
              {st.light_mode}
            </button>
            <button
              data-testid="theme-dark-btn"
              onClick={() => theme === 'light' && toggle()}
              className={clsx(
                'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border font-bold text-sm transition-all touch-active',
                theme === 'dark'
                  ? 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-primary)]'
                  : 'bg-[var(--background)] border-[var(--border)] text-[var(--text-secondary)]'
              )}
            >
              <Moon size={16} />
              {st.dark_mode}
            </button>
          </div>
        </div>

        {/* Language Settings */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{st.language}</h2>
          <div className="flex flex-col gap-2">
            {supportedLangs.map(code => (
              <button
                key={code}
                data-testid={`about-lang-${code}`}
                onClick={() => setLang(code)}
                className={clsx(
                  'flex items-center justify-between p-3 rounded-xl border transition-all touch-active font-bold text-sm',
                  lang === code
                    ? 'border-[var(--primary)] text-white'
                    : 'bg-[var(--background)] border-[var(--border)] text-[var(--text-primary)]'
                )}
                style={lang === code ? { backgroundColor: 'var(--primary)' } : undefined}
              >
                <span>{langNames[code]}</span>
                {lang === code && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-3">
          <p className="text-xs text-[var(--text-secondary)] opacity-50">
            Global Rescue Guide · {about.app_version}
          </p>
          <p className="text-xs text-[var(--text-secondary)] opacity-40 mt-0.5">
            Jafar Electronic Office
          </p>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import {
  Sun, Moon, Mail, Globe, Smartphone, Download, Package,
  Shield, Wifi, WifiOff, ChevronDown, ChevronUp, Contrast
} from 'lucide-react';
import clsx from 'clsx';

export default function AboutScreen() {
  const { theme, toggle: toggleTheme, isHighContrast, toggleContrast } = useTheme();
  const { lang, setLang, supportedLangs } = useLang();
  const t = translations[lang] || translations.en;
  const about = t.about;
  const settings = t.settings;
  const [showIOS, setShowIOS] = useState(false);
  const [showAndroid, setShowAndroid] = useState(false);
  const [showAPK, setShowAPK] = useState(false);

  const langNames = { en: 'English', ar: 'العربية', es: 'Español', fr: 'Français' };

  return (
    <div data-testid="about-screen" className="flex flex-col min-h-full pb-24 screen-enter">
      {/* Jafar Branding Header */}
      <div
        className="px-5 pt-8 pb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0F0C29, #302B63, #24243E)' }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 0%, transparent 50%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 40%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Logo Badge */}
          <div className="w-20 h-20 rounded-3xl bg-white bg-opacity-10 border border-white border-opacity-20 flex items-center justify-center mb-4 backdrop-blur-sm">
            <Shield size={36} color="#FF3B30" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black text-white leading-tight">{t.appName}</h1>
          <p className="text-xs text-white opacity-60 mt-1">{t.appTagline}</p>
          <div className="mt-4 flex items-center gap-2 bg-white bg-opacity-10 px-3 py-1.5 rounded-full border border-white border-opacity-20">
            <WifiOff size={12} color="white" />
            <span className="text-white text-xs font-bold opacity-80">{about.offline_note}</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Developer Info */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{about.title}</h2>
          <div className="flex items-start gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] bg-opacity-15 border border-[var(--primary)] border-opacity-20 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-black text-[var(--primary)]">J</span>
            </div>
            <div>
              <p className="font-black text-[var(--text-primary)] text-base">{about.company}</p>
              <p className="text-sm font-bold text-[var(--primary)]">{about.developer_name_ar}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{about.tagline}</p>
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border)] pt-3">
            {about.description}
          </p>
          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[var(--border)]">
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Mail size={14} className="flex-shrink-0" />
              <span className="font-mono text-xs">{about.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Globe size={14} className="flex-shrink-0" />
              <span className="text-xs">{about.languages_note}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Shield size={14} className="flex-shrink-0 text-[var(--success)]" />
              <span className="text-xs text-[var(--success)] font-bold">{about.app_version}</span>
            </div>
          </div>
        </div>

        {/* Settings — Theme */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{settings.title}</h2>

          {/* Theme Toggle */}
          <button
            data-testid="theme-toggle-about"
            onClick={toggleTheme}
            className="w-full flex items-center justify-between py-3 px-3 rounded-xl border border-[var(--border)] bg-[var(--background)] touch-active mb-2"
          >
            <div className="flex items-center gap-2">
              {theme === 'dark' ? <Moon size={18} className="text-[var(--secondary)]" /> : <Sun size={18} className="text-[#D97706]" />}
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {theme === 'dark' ? settings.dark_mode : settings.light_mode}
              </span>
            </div>
            <div className={clsx('w-12 h-6 rounded-full relative transition-all', theme === 'dark' ? 'bg-[var(--secondary)]' : 'bg-[var(--border)]')}>
              <div className={clsx('absolute w-5 h-5 rounded-full bg-white top-0.5 shadow transition-all', theme === 'dark' ? 'start-6' : 'start-0.5')} />
            </div>
          </button>

          {/* High Contrast Toggle */}
          <button
            data-testid="high-contrast-toggle"
            onClick={toggleContrast}
            className={clsx(
              'w-full flex items-center justify-between py-3 px-3 rounded-xl border transition-all touch-active',
              isHighContrast
                ? 'bg-yellow-400 border-yellow-500 text-black'
                : 'border-[var(--border)] bg-[var(--background)]'
            )}
          >
            <div className="flex items-center gap-2">
              <Contrast size={18} className={isHighContrast ? 'text-black' : 'text-[var(--text-secondary)]'} />
              <div className="text-start">
                <p className={clsx('text-sm font-bold', isHighContrast ? 'text-black' : 'text-[var(--text-primary)]')}>
                  {settings.high_contrast}
                </p>
                <p className={clsx('text-[10px]', isHighContrast ? 'text-black opacity-70' : 'text-[var(--text-secondary)]')}>
                  {isHighContrast ? settings.contrast_on : settings.contrast_off}
                </p>
              </div>
            </div>
            <div className={clsx('w-12 h-6 rounded-full relative transition-all', isHighContrast ? 'bg-yellow-600' : 'bg-[var(--border)]')}>
              <div className={clsx('absolute w-5 h-5 rounded-full bg-white top-0.5 shadow transition-all', isHighContrast ? 'start-6' : 'start-0.5')} />
            </div>
          </button>
        </div>

        {/* Language Settings */}
        <div className="bg-[var(--surface)] rounded-2xl p-4 border border-[var(--border)]">
          <h2 className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] mb-3">{settings.language}</h2>
          <div className="grid grid-cols-2 gap-2">
            {supportedLangs.map(code => (
              <button
                key={code}
                data-testid={`lang-select-${code}`}
                onClick={() => setLang(code)}
                className={clsx(
                  'flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-all touch-active border',
                  lang === code
                    ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                    : 'bg-[var(--background)] text-[var(--text-secondary)] border-[var(--border)]'
                )}
              >
                <span>{code === 'en' ? '🇬🇧' : code === 'ar' ? '🇸🇦' : code === 'es' ? '🇪🇸' : '🇫🇷'}</span>
                {langNames[code]}
              </button>
            ))}
          </div>
        </div>

        {/* PWA Install Guide */}
        <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border)] overflow-hidden">
          <div className="px-4 py-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2 mb-1">
              <Download size={18} className="text-[var(--primary)]" />
              <h2 className="text-sm font-black text-[var(--text-primary)]">{about.install_title}</h2>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{about.install_subtitle}</p>
            <div className="flex items-center gap-1.5 mt-2 bg-[var(--success)] bg-opacity-10 border border-[var(--success)] border-opacity-30 rounded-lg px-2 py-1.5">
              <WifiOff size={12} className="text-[var(--success)]" />
              <span className="text-xs font-bold text-[var(--success)]">{about.install_pwa_badge}</span>
            </div>
          </div>

          {/* iOS Guide */}
          <div className="border-b border-[var(--border)]">
            <button
              data-testid="install-ios-toggle"
              onClick={() => setShowIOS(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 touch-active"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center">
                  <Smartphone size={16} color="white" />
                </div>
                <span className="text-sm font-bold text-[var(--text-primary)]">{about.install_ios_title}</span>
              </div>
              {showIOS ? <ChevronUp size={16} className="text-[var(--text-secondary)]" /> : <ChevronDown size={16} className="text-[var(--text-secondary)]" />}
            </button>
            {showIOS && (
              <div className="px-4 pb-4 animate-fade-in">
                <ol className="flex flex-col gap-1.5">
                  {about.install_ios.split('\n').map((step, i) => (
                    <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-1">
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Android Guide */}
          <div className="border-b border-[var(--border)]">
            <button
              data-testid="install-android-toggle"
              onClick={() => setShowAndroid(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 touch-active"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#34A853' }}>
                  <Smartphone size={16} color="white" />
                </div>
                <span className="text-sm font-bold text-[var(--text-primary)]">{about.install_android_title}</span>
              </div>
              {showAndroid ? <ChevronUp size={16} className="text-[var(--text-secondary)]" /> : <ChevronDown size={16} className="text-[var(--text-secondary)]" />}
            </button>
            {showAndroid && (
              <div className="px-4 pb-4 animate-fade-in">
                <ol className="flex flex-col gap-1.5">
                  {about.install_android.split('\n').map((step, i) => (
                    <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-1">
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* APK Guide */}
          <div>
            <button
              data-testid="install-apk-toggle"
              onClick={() => setShowAPK(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 touch-active"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#0A84FF' }}>
                  <Package size={16} color="white" />
                </div>
                <span className="text-sm font-bold text-[var(--text-primary)]">{about.install_apk_title}</span>
              </div>
              {showAPK ? <ChevronUp size={16} className="text-[var(--text-secondary)]" /> : <ChevronDown size={16} className="text-[var(--text-secondary)]" />}
            </button>
            {showAPK && (
              <div className="px-4 pb-4 animate-fade-in">
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{about.install_apk_note}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-4">
          <p className="text-xs text-[var(--text-secondary)] opacity-60">{about.made_with}</p>
          <p className="text-[10px] text-[var(--text-secondary)] opacity-40 mt-1">{about.app_version}</p>
        </div>
      </div>
    </div>
  );
}

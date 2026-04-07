import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, GitBranch, MapPin, Info, Siren } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import translations from '../data/translations';
import clsx from 'clsx';

const NAV_ITEMS = [
  { path: '/', icon: Home, key: 'home' },
  { path: '/decision', icon: GitBranch, key: 'decision' },
  { path: '/gps', icon: MapPin, key: 'gps' },
  { path: '/sound', icon: Siren, key: 'sound' },
  { path: '/about', icon: Info, key: 'about' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useLang();
  const t = translations[lang] || translations.en;

  const navLabels = {
    home: t.nav.home,
    decision: t.nav.decision,
    gps: t.nav.gps,
    sound: t.sound?.title || 'Alert',
    about: t.nav.about,
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      data-testid="bottom-nav"
      className="fixed bottom-0 start-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 border-t border-[var(--border)] bg-[var(--background)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-stretch justify-around px-1">
        {NAV_ITEMS.map(({ path, icon: Icon, key }) => {
          const active = isActive(path);
          return (
            <button
              key={path}
              data-testid={`nav-${key}`}
              onClick={() => navigate(path)}
              className={clsx(
                'flex flex-col items-center justify-center gap-0.5 py-2 px-3 flex-1 min-h-[56px] transition-all duration-150 touch-active',
                active
                  ? 'text-[var(--primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <Icon
                size={active ? 22 : 20}
                strokeWidth={active ? 2.5 : 1.8}
                className="transition-all duration-150"
              />
              <span className={clsx('text-[10px] font-semibold tracking-wide', active && 'text-[var(--primary)]')}>
                {navLabels[key]}
              </span>
              {active && (
                <span className="absolute bottom-0 w-6 h-0.5 rounded-full bg-[var(--primary)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

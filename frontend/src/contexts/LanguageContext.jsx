import React, { createContext, useContext, useEffect, useState } from 'react';

const SUPPORTED_LANGS = ['en', 'ar', 'es', 'fr'];
const LANG_NAMES = { en: 'English', ar: 'العربية', es: 'Español', fr: 'Français' };
const RTL_LANGS = ['ar'];

const LanguageContext = createContext(null);

function detectDeviceLanguage() {
  const lang = navigator.language?.split('-')[0]?.toLowerCase();
  return SUPPORTED_LANGS.includes(lang) ? lang : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('grg-lang');
      return saved && SUPPORTED_LANGS.includes(saved) ? saved : detectDeviceLanguage();
    } catch {
      return detectDeviceLanguage();
    }
  });

  useEffect(() => {
    const isRTL = RTL_LANGS.includes(lang);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try { localStorage.setItem('grg-lang', lang); } catch {}
  }, [lang]);

  const t = (translations, key) => {
    const keys = key.split('.');
    let val = translations;
    for (const k of keys) {
      val = val?.[k];
    }
    if (typeof val === 'object' && val !== null) {
      return val[lang] || val['en'] || key;
    }
    return val || key;
  };

  return (
    <LanguageContext.Provider value={{
      lang,
      setLang,
      isRTL: RTL_LANGS.includes(lang),
      langNames: LANG_NAMES,
      supportedLangs: SUPPORTED_LANGS,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

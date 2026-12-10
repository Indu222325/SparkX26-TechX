import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext({
  lang: 'EN',
  setLang: () => {},
  t: (key, vars) => key,
});

const HTML_LANG_MAP = {
  EN: 'en',
  SI: 'si',
  TA: 'ta',
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    document.documentElement.lang = HTML_LANG_MAP[lang] || 'en';
  }, [lang]);

  const t = (key, varsOrFallback) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.EN;
    let text = dict[key] ?? TRANSLATIONS.EN[key];

    if (text === undefined) {
      return typeof varsOrFallback === 'string' ? varsOrFallback : key;
    }

    if (varsOrFallback && typeof varsOrFallback === 'object') {
      Object.entries(varsOrFallback).forEach(([k, v]) => {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      });
    }

    return text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

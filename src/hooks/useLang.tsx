'use client';

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  type Lang,
  type Translations,
  translations,
} from '@/lib/i18n';

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'zh' || stored === 'en') return stored;
  } catch {
    // localStorage unavailable
  }
  return DEFAULT_LANG;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage on mount (avoids hydration mismatch)
  useEffect(() => {
    setLangState(getInitialLang());
    setMounted(true);
  }, []);

  // Sync data-lang attribute and localStorage
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute('data-lang', lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // localStorage unavailable
    }
  }, [lang, mounted]);

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
  }, []);

  const t = translations[lang];

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useT(): Translations {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Fallback for SSR / missing provider
    return translations[DEFAULT_LANG];
  }
  return ctx.t;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Fallback for SSR / tests / missing provider
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      t: translations[DEFAULT_LANG],
    };
  }
  return ctx;
}

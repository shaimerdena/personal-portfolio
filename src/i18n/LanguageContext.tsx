import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { dictionaries } from './types';
import type { Dictionary, LanguageCode } from './types';

interface LanguageContextValue {
  lang: LanguageCode;
  t: Dictionary;
  setLang: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'portfolio-lang';

const supportedLangs: readonly LanguageCode[] = ['kk', 'ru', 'en'];

function isSupportedLang(value: unknown): value is LanguageCode {
  return typeof value === 'string' && supportedLangs.includes(value as LanguageCode);
}

function readStoredLang(): LanguageCode | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

function writeStoredLang(lang: LanguageCode): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage may be unavailable (private mode, blocked); switching still works in memory.
  }
}

function detectInitialLang(): LanguageCode {
  if (typeof window !== 'undefined') {
    const stored = readStoredLang();
    if (stored) return stored;
    const nav = window.navigator.language.slice(0, 2).toLowerCase();
    if (isSupportedLang(nav)) return nav;
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(detectInitialLang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === 'kk' ? 'kk' : lang;
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
    writeStoredLang(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: dictionaries[lang], setLang }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

'use client';

import { useCallback } from 'react';

import { useLang, useT } from '@/hooks/useLang';
import type { Lang } from '@/lib/i18n';

export default function LangToggle() {
  const { lang, setLang } = useLang();
  const _t = useT();

  const toggleLang = useCallback(() => {
    setLang(lang === 'zh' ? 'en' : 'zh');
  }, [lang, setLang]);

  const nextLang: Lang = lang === 'zh' ? 'en' : 'zh';

  return (
    <button
      type="button"
      className="theme-toggle lang-toggle"
      onClick={toggleLang}
      aria-label={`Switch to ${nextLang === 'zh' ? '中文' : 'English'}`}
      title={`Switch to ${nextLang === 'zh' ? '中文' : 'English'}`}
    >
      <span className="theme-toggle-icon lang-toggle-text">
        {lang === 'zh' ? '中' : 'EN'}
      </span>
    </button>
  );
}

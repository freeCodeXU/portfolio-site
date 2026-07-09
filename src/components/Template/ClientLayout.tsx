'use client';

import type { ReactNode } from 'react';

import { LangProvider } from '@/hooks/useLang';

import Navigation from './Navigation';
import ScrollToTop from './ScrollToTop';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <ScrollToTop />
      <div className="site-wrapper">
        <Navigation />
        {children}
      </div>
    </LangProvider>
  );
}

'use client';

import Link from 'next/link';

import { useT } from '@/hooks/useLang';

export default function NotFoundContent() {
  const t = useT();
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">{t.notFound.title}</h1>
        <p className="not-found-message">
          {t.notFound.message}
        </p>
        <div className="not-found-actions">
          <Link href="/" className="not-found-button">
            {t.notFound.goHome}
          </Link>
          <Link href="/contact" className="not-found-link">
            {t.notFound.contactMe}
          </Link>
        </div>
      </div>
    </main>
  );
}

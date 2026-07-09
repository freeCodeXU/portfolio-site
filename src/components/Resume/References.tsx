'use client';

import Link from 'next/link';

import { useT } from '@/hooks/useLang';

export default function References() {
  const t = useT();
  return (
    <div className="references">
      <div className="link-to" id="references" />
      <p className="text-sm text-[var(--color-fg-light)] text-center">
        {t.resume.referencesNote}{' '}
        <Link
          href="/contact"
          className="font-medium text-[var(--color-accent)] hover:text-[var(--color-fg-bold)] transition-colors duration-150"
        >
          {t.resume.getInTouch}
        </Link>
      </p>
    </div>
  );
}

'use client';

import type { ReactNode } from 'react';

/**
 * Minimal client wrapper for page content that needs translations.
 * Must be a descendant of a LangProvider.
 */
export default function TranslatedContent({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}

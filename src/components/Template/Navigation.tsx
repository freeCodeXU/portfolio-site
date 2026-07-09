'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import routes from '@/data/routes';
import { useT } from '@/hooks/useLang';

import Hamburger from './Hamburger';
import LangToggle from './LangToggle';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const pathname = usePathname();
  const t = useT();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path);
  };

  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        <span className="logo-text">{t.nav.home}</span>
      </Link>

      <nav className="nav-links">
        {routes
          .filter((l) => !l.index)
          .map((l) => (
            <Link
              key={l.label}
              href={l.path}
              className={`nav-link ${isActive(l.path) ? 'active' : ''}`}
              aria-current={isActive(l.path) ? 'page' : undefined}
            >
              {l.tKey ? t.nav[l.tKey] : l.label}
            </Link>
          ))}
      </nav>

      <div className="nav-actions">
        <LangToggle />
        <ThemeToggle />
        <Hamburger />
      </div>
    </header>
  );
}

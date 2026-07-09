'use client';

import Link from 'next/link';

import ContactIcons from '@/components/Contact/ContactIcons';
import work from '@/data/resume/work';
import { useT } from '@/hooks/useLang';
import { AUTHOR_NAME } from '@/lib/utils';

import ThemePortrait from './ThemePortrait';

export default function Footer() {
  const currentRole = `${work[0].position} at ${work[0].name}`;
  const t = useT();

  return (
    <footer className="site-footer-new">
      <div className="footer-content">
        <div className="footer-identity">
          <Link href="/" className="footer-avatar">
            <ThemePortrait width={80} height={80} />
          </Link>
          <div className="footer-info">
            <h3>{AUTHOR_NAME}</h3>
            <p className="footer-role">{currentRole}</p>
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} ·{' '}
              <a
                href="https://github.com/freeCode/portfolio-site"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.footer.source}
              </a>
            </p>
          </div>
        </div>

        <div className="footer-right">
          <nav className="footer-links" aria-labelledby="footer-links-heading">
            <h4 id="footer-links-heading" className="footer-links-label">
              {t.footer.explore}
            </h4>
            <div className="footer-links-grid">
              <Link href="/about">{t.nav.about}</Link>
              <Link href="/resume">{t.nav.resume}</Link>
              <Link href="/projects">{t.nav.projects}</Link>
              <Link href="/contact">{t.nav.contact}</Link>
            </div>
          </nav>

          <div
            className="footer-social"
            aria-labelledby="footer-social-heading"
          >
            <h4 id="footer-social-heading" className="footer-social-label">
              {t.footer.connect}
            </h4>
            <ContactIcons />
          </div>
        </div>
      </div>
    </footer>
  );
}

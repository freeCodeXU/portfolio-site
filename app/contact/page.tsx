import type { Metadata } from 'next';

import ContactIcons from '@/components/Contact/ContactIcons';
import EmailLink from '@/components/Contact/EmailLink';
import {
  ContactDivider,
  ContactHint,
  ContactTitle,
} from '@/components/Template/PageHeadings';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '联系方式',
  description: '联系我 — 全栈工程师，提供定制开发服务',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <PageWrapper>
      <section className="contact-page">
        <header className="contact-header">
          <ContactTitle />
        </header>

        <div className="contact-content">
          <div className="contact-email-block">
            <EmailLink />
            <ContactHint />
          </div>

          <div className="contact-divider">
            <ContactDivider />
          </div>

          <ContactIcons />
        </div>
      </section>
    </PageWrapper>
  );
}

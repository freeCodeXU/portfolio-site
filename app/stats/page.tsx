import type { Metadata } from 'next';

import Personal from '@/components/Stats/Personal';
import Site from '@/components/Stats/Site';

import {
  StatsAboutMeTitle,
  StatsHeadings,
  StatsThisSiteTitle,
} from '@/components/Template/PageHeadings';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '统计',
  description: '一些统计数据',
  path: '/stats/',
});

export default function StatsPage() {
  return (
    <PageWrapper>
      <section className="stats-page">
        <header className="stats-header">
          <StatsHeadings />
        </header>
        <div className="stats-content">
          <section>
            <StatsAboutMeTitle />
            <Personal />
          </section>
          <section>
            <StatsThisSiteTitle />
            <Site />
          </section>
        </div>
      </section>
    </PageWrapper>
  );
}

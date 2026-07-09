import type { Metadata } from 'next';

import Experience from '@/components/Resume/Experience';
import { ResumeHeadings } from '@/components/Template/PageHeadings';
import PageWrapper from '@/components/Template/PageWrapper';
import work from '@/data/resume/work';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '简历',
  description: '全栈工程师简历 — React/Next.js/Node.js/Spring Boot',
  path: '/resume/',
});

export default function ResumePage() {
  return (
    <PageWrapper>
      <section className="resume-page">
        <header className="resume-header">
          <ResumeHeadings />
        </header>

        <div className="resume-content">
          <section id="experience" className="resume-section">
            <Experience data={work} />
          </section>
        </div>
      </section>
    </PageWrapper>
  );
}

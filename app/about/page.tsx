import type { Metadata } from 'next';

import AboutContent from '@/components/About/Sections';
import { SchemaGraph } from '@/components/Schema';
import { AboutHeadings } from '@/components/Template/PageHeadings';
import PageWrapper from '@/components/Template/PageWrapper';
import { aboutMarkdown } from '@/data/about';
import { createPageMetadata } from '@/lib/metadata';
import {
  breadcrumbNode,
  HOME_URL,
  profilePageNode,
  SITE_URL,
} from '@/lib/schema';

const ABOUT_URL = `${SITE_URL}/about/`;

export const metadata: Metadata = createPageMetadata({
  title: '关于',
  description:
    '关于我 - 全栈工程师，专注于 React/Next.js/Node.js/Spring Boot 技术栈',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <PageWrapper mainClassName="page-main--wide">
      <SchemaGraph
        nodes={[
          profilePageNode({
            url: ABOUT_URL,
            name: '关于',
            description:
              'Learn about a full-stack engineer specializing in React/Next.js/Node.js/Spring Boot.',
            hasBreadcrumb: true,
          }),
          breadcrumbNode(ABOUT_URL, [
            { name: '首页', url: HOME_URL },
            { name: '关于', url: ABOUT_URL },
          ]),
        ]}
      />
      <section className="about-page">
        <header className="about-header">
          <AboutHeadings />
        </header>
        <AboutContent markdown={aboutMarkdown} />
      </section>
    </PageWrapper>
  );
}

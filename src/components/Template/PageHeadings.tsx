'use client';

import { useT } from '@/hooks/useLang';

export function StatsHeadings() {
  const t = useT();
  return (
    <>
      <h1 className="stats-title">{t.stats.title}</h1>
      <p className="stats-subtitle">{t.stats.subtitle}</p>
    </>
  );
}

export function StatsAboutMeTitle() {
  const t = useT();
  return <h2 className="stats-section-title">{t.stats.aboutMe}</h2>;
}

export function StatsThisSiteTitle() {
  const t = useT();
  return <h2 className="stats-section-title">{t.stats.thisSite}</h2>;
}

export function ProjectsHeadings() {
  const t = useT();
  return (
    <>
      <h1 className="page-title">{t.projects.title}</h1>
      <p className="page-subtitle">{t.projects.subtitle}</p>
    </>
  );
}

export function ProjectsFeaturedTitle() {
  const t = useT();
  return <h2 className="projects-section-title">{t.projects.hackathons}</h2>;
}

export function ProjectsOtherTitle() {
  const t = useT();
  return <h2 className="projects-section-title">{t.projects.sideProjects}</h2>;
}

export function ContactTitle() {
  const t = useT();
  return <h1 className="page-title">{t.contact.title}</h1>;
}

export function ContactHint() {
  const t = useT();
  return <p className="contact-hint">{t.contact.hint}</p>;
}

export function ContactDivider() {
  const t = useT();
  return <span>{t.contact.orFindMeOn}</span>;
}

export function ResumeHeadings() {
  const t = useT();
  return (
    <>
      <h1 className="resume-title">{t.nav.resume}</h1>
    </>
  );
}

export function AboutHeadings() {
  const t = useT();
  return <h1 className="page-title">{t.about.title}</h1>;
}

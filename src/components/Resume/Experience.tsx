'use client';

import type { Position } from '@/data/resume/work';
import { useT } from '@/hooks/useLang';

import Job from './Experience/Job';

interface ExperienceProps {
  data: Position[];
}

export default function Experience({ data }: ExperienceProps) {
  const t = useT();
  return (
    <div className="experience">
      <div className="link-to" id="experience" />
      <div className="title">
        <h3>{t.resume.experience}</h3>
      </div>
      {data.map((job) => (
        <Job data={job} key={`${job.name}-${job.position}`} />
      ))}
    </div>
  );
}

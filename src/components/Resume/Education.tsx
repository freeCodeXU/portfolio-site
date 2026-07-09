'use client';

import type { Degree as DegreeType } from '@/data/resume/degrees';
import { useT } from '@/hooks/useLang';

import Degree from './Education/Degree';

interface EducationProps {
  data: DegreeType[];
}

export default function Education({ data }: EducationProps) {
  const t = useT();
  return (
    <div className="education">
      <div className="link-to" id="education" />
      <div className="title">
        <h3>{t.resume.education}</h3>
      </div>
      {data.map((degree) => (
        <Degree data={degree} key={degree.school} />
      ))}
    </div>
  );
}

'use client';

import type { CSSProperties } from 'react';

import type { Category, Skill } from '@/data/resume/skills';
import { useT } from '@/hooks/useLang';
import { MAX_COMPETENCY } from '@/lib/utils';

interface SkillTagProps {
  data: Skill;
  categories: Category[];
}

export default function SkillTag({ data, categories }: SkillTagProps) {
  const { category, competency, title } = data;
  const t = useT();

  // Get the primary category color
  const categoryColor = categories.find((cat) =>
    category.includes(cat.name),
  )?.color;

  // Size based on competency (5 = large, 4 = medium, 3 = small)
  const sizeClass =
    competency >= 5
      ? 'skill-tag--lg'
      : competency >= 4
        ? 'skill-tag--md'
        : 'skill-tag--sm';

  return (
    <span
      className={`skill-tag ${sizeClass}`}
      style={
        {
          '--tag-color': categoryColor,
        } as CSSProperties
      }
      title={`${title}: ${t.resume.proficiency} ${competency}${t.resume.outOf}${MAX_COMPETENCY}`}
      aria-label={`${title}: ${t.resume.proficiency} ${competency}${t.resume.outOf}${MAX_COMPETENCY}`}
    >
      <span className="skill-tag-name">{title}</span>
    </span>
  );
}

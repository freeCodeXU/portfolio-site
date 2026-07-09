'use client';

import type { Course as CourseType } from '@/data/resume/courses';
import { useT } from '@/hooks/useLang';

import Course from './Courses/Course';

interface CoursesProps {
  data: CourseType[];
}

function getRows(courses: CourseType[]) {
  return courses
    .sort((a, b) => {
      let ret = 0;
      if (a.university > b.university) ret = -1;
      else if (a.university < b.university) ret = 1;
      else if (a.number > b.number) ret = 1;
      else if (a.number < b.number) ret = -1;
      return ret;
    })
    .map((course) => <Course data={course} key={course.title} />);
}

export default function Courses({ data }: CoursesProps) {
  const t = useT();
  return (
    <div className="courses">
      <div className="link-to" id="courses" />
      <div className="title">
        <h3>{t.resume.courses}</h3>
      </div>
      <ul className="course-list">{getRows(data)}</ul>
    </div>
  );
}

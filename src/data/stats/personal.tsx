'use client';

import { useEffect, useState } from 'react';

import type { StatData } from '../../components/Stats/types';

/** Career start date (ISO format) */
const CAREER_START = '2020-01-01T00:00:00';

/** Update interval for experience display in ms */
const UPDATE_INTERVAL = 1000;

function YearsOfExperience() {
  const [years, setYears] = useState<string>('');

  const tick = () => {
    const start = new Date(CAREER_START);
    const diff = Date.now() - start.getTime();
    setYears((diff / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1));
  };

  useEffect(() => {
    tick();
    const timer = setInterval(() => tick(), UPDATE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return <>{years}</>;
}

const data: StatData[] = [
  {
    key: 'experience',
    label: '开发经验',
    value: <YearsOfExperience />,
  },
  {
    key: 'location',
    label: '所在城市',
    value: '中国',
  },
  {
    key: 'status',
    label: '接单状态',
    value: '可接新项目',
  },
];

export default data;

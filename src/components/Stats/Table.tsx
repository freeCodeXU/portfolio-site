'use client';

import { useT } from '@/hooks/useLang';

import TableRow from './TableRow';
import type { TableProps } from './types';

export default function Table({ data }: TableProps) {
  const t = useT();
  return (
    <table className="stat-table">
      <thead className="sr-only">
        <tr>
          <th scope="col">{t.stats.statistic}</th>
          <th scope="col">{t.stats.value}</th>
        </tr>
      </thead>
      <tbody>
        {data.map((pair) => (
          <TableRow
            format={pair.format}
            key={pair.label}
            label={pair.label}
            link={pair.link}
            value={pair.value}
          />
        ))}
      </tbody>
    </table>
  );
}

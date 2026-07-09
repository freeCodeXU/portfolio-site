import dayjs from 'dayjs';

import { StatData } from '../../components/Stats/types';

/** Translation keys for stats labels — resolved at render time */
export type SiteStatKey =
  | 'stars'
  | 'watchers'
  | 'forks'
  | 'spoons'
  | 'lintWarnings'
  | 'openIssues'
  | 'lastUpdated'
  | 'linesOfCode';

export interface SiteStatEntry {
  labelKey: SiteStatKey;
  key?: string;
  value?: string;
  link?: string;
  format?: (x: unknown) => string;
}

const data: SiteStatEntry[] = [
  {
    labelKey: 'stars',
    key: 'stargazers_count',
    link: 'https://github.com/freeCode/portfolio-site/stargazers',
  },
  {
    labelKey: 'watchers',
    key: 'subscribers_count',
    link: 'https://github.com/freeCode/portfolio-site/stargazers',
  },
  {
    labelKey: 'forks',
    key: 'forks',
    link: 'https://github.com/freeCode/portfolio-site/network',
  },
  {
    labelKey: 'spoons',
    value: '0',
  },
  {
    labelKey: 'lintWarnings',
    value: '0',
  },
  {
    labelKey: 'openIssues',
    key: 'open_issues_count',
    link: 'https://github.com/freeCode/portfolio-site/issues',
  },
  {
    labelKey: 'lastUpdated',
    key: 'pushed_at',
    link: 'https://github.com/freeCode/portfolio-site/commits',
    format: (x: unknown) => dayjs(x as string).format('MMMM DD, YYYY'),
  },
  {
    labelKey: 'linesOfCode',
    value: '2272',
    link: 'https://github.com/freeCode/portfolio-site/graphs/contributors',
  },
];

export default data;

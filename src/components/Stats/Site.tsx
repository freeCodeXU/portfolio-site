'use client';

import { useT } from '@/hooks/useLang';

import initialData, { type SiteStatEntry } from '../../data/stats/site';
import Table from './Table';

type GitHubCacheKey =
  | 'stargazers_count'
  | 'subscribers_count'
  | 'forks'
  | 'open_issues_count'
  | 'pushed_at';

interface GitHubData {
  stargazers_count: number;
  subscribers_count: number;
  forks: number;
  open_issues_count: number;
  pushed_at: string;
}

// Static fallback values used when GitHub API is unavailable
const FALLBACK_DATA: GitHubData = {
  stargazers_count: 1610,
  subscribers_count: 23,
  forks: 948,
  open_issues_count: 1,
  pushed_at: '2026-01-04T00:00:00Z',
};

/**
 * Fetch GitHub stats at build time (client-side).
 */
async function _fetchGitHubStats(): Promise<GitHubData> {
  try {
    const response = await fetch(
      'https://api.github.com/repos/freeCode/portfolio-site',
      {
        headers: { Accept: 'application/vnd.github.v3+json' },
        next: { revalidate: false },
      },
    );

    if (!response.ok) {
      console.warn(`GitHub API returned ${response.status}, using fallback`);
      return FALLBACK_DATA;
    }

    const data = await response.json();
    return {
      stargazers_count: data.stargazers_count,
      subscribers_count: data.subscribers_count,
      forks: data.forks,
      open_issues_count: data.open_issues_count,
      pushed_at: data.pushed_at,
    };
  } catch (error) {
    console.warn('Failed to fetch GitHub stats, using fallback:', error);
    return FALLBACK_DATA;
  }
}

/**
 * Site statistics component.
 * Translates labels from site data using i18n system.
 */
export default function SiteStats() {
  const t = useT();

  const data = initialData.map((entry: SiteStatEntry) => ({
    label: t.stats.labels[entry.labelKey],
    value: entry.value,
    link: entry.link,
  }));

  return <Table data={data} />;
}

import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import data from '../../stats/personal';

describe('personal stats data', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('exports an array of stats', () => {
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it('each stat has required properties', () => {
    for (const stat of data) {
      expect(stat).toHaveProperty('key');
      expect(stat).toHaveProperty('label');
      expect(typeof stat.label).toBe('string');
    }
  });

  it('has an experience stat with a React component', () => {
    const expStat = data.find((s) => s.key === 'experience');

    expect(expStat).toBeDefined();
    expect(expStat!.label).toBe('开发经验');
    expect(expStat!.value).toBeDefined();
  });

  it('has a location stat', () => {
    const locationStat = data.find((s) => s.key === 'location');

    expect(locationStat).toBeDefined();
    expect(locationStat!.label).toBe('所在城市');
    expect(locationStat!.value).toBe('中国');
  });

  it('has a freelancing status stat', () => {
    const statusStat = data.find((s) => s.key === 'status');

    expect(statusStat).toBeDefined();
    expect(statusStat!.label).toBe('接单状态');
    expect(statusStat!.value).toBe('可接新项目');
  });

  it('experience component renders and updates', () => {
    const expStat = data.find((s) => s.key === 'experience');
    const ExpComponent = () => <>{expStat!.value}</>;

    render(<ExpComponent />);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    const textContent = document.body.textContent || '';
    expect(textContent).toMatch(/\d+\.\d+/);
  });
});

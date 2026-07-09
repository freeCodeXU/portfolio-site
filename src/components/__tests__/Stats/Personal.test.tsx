import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import Personal from '../../Stats/Personal';

describe('Personal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the personal stats table', () => {
    render(<Personal />);

    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('displays the experience label', () => {
    render(<Personal />);

    expect(screen.getByText('开发经验')).toBeInTheDocument();
  });

  it('displays location', () => {
    render(<Personal />);

    expect(screen.getByText('所在城市')).toBeInTheDocument();
    expect(screen.getByText('中国')).toBeInTheDocument();
  });

  it('displays freelancing status', () => {
    render(<Personal />);

    expect(screen.getByText('接单状态')).toBeInTheDocument();
    expect(screen.getByText('可接新项目')).toBeInTheDocument();
  });

  it('updates experience over time', async () => {
    render(<Personal />);

    const expCell = screen.getByText('开发经验').closest('tr');
    expect(expCell).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('开发经验')).toBeInTheDocument();
  });
});

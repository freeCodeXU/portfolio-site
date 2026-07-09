import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Site from '../../Stats/Site';

describe('Site', () => {
  it('renders the site stats table', () => {
    render(<Site />);

    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('displays translated labels (Chinese default)', () => {
    render(<Site />);

    expect(screen.getByText('GitHub 收藏数')).toBeInTheDocument();
    expect(screen.getByText('Fork 数')).toBeInTheDocument();
    expect(screen.getByText('勺子数')).toBeInTheDocument();
  });

  it('displays static labels in Chinese', () => {
    render(<Site />);

    expect(screen.getByText('勺子数')).toBeInTheDocument();
    expect(screen.getByText('Linter 警告数')).toBeInTheDocument();
    expect(screen.getByText('TypeScript 代码行数')).toBeInTheDocument();
  });

  it('has links for GitHub-sourced stats', () => {
    render(<Site />);

    const links = document.querySelectorAll(
      'a[href="https://github.com/freeCode/portfolio-site/stargazers"]',
    );
    expect(links.length).toBeGreaterThan(0);
  });

  it('displays all expected stat categories', () => {
    render(<Site />);

    expect(screen.getByText('GitHub 收藏数')).toBeInTheDocument();
    expect(screen.getByText('关注人数')).toBeInTheDocument();
    expect(screen.getByText('Fork 数')).toBeInTheDocument();
    expect(screen.getByText('待处理 Issues')).toBeInTheDocument();
    expect(screen.getByText('最后更新')).toBeInTheDocument();
  });
});

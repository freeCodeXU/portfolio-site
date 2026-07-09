import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Hero from '../../Template/Hero';

describe('Hero', () => {
  it('renders the hero section', () => {
    render(<Hero />);

    const heroSection = document.querySelector('.hero');
    expect(heroSection).toBeInTheDocument();
  });

  it('displays the name as heading', () => {
    render(<Hero />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Your Name');
  });

  it('renders the tagline with tech stack info', () => {
    render(<Hero />);

    expect(screen.getByText(/全栈工程师/)).toBeInTheDocument();
    expect(screen.getByText(/React/)).toBeInTheDocument();
    expect(screen.getAllByText(/Next.js/).length).toBeGreaterThan(0);
  });

  it('displays hero chips for skills', () => {
    render(<Hero />);

    expect(screen.getByText('Next.js 全栈')).toBeInTheDocument();
    expect(screen.getByText('小程序开发')).toBeInTheDocument();
    expect(screen.getByText('后台管理系统')).toBeInTheDocument();
    expect(screen.getByText('企业官网')).toBeInTheDocument();
  });

  it('renders CTA buttons with correct links', () => {
    render(<Hero />);

    const projectsButton = screen.getByRole('link', { name: /查看项目/ });
    expect(projectsButton).toHaveAttribute('href', '/projects');
    expect(projectsButton).toHaveClass('button');

    const contactButton = screen.getByRole('link', { name: /联系我/ });
    expect(contactButton).toHaveAttribute('href', '/contact');
    expect(contactButton).toHaveClass('button-secondary');
  });

  it('has decorative background elements', () => {
    render(<Hero />);

    const bg = document.querySelector('.hero-bg');
    expect(bg).toBeInTheDocument();
    expect(bg).toHaveAttribute('aria-hidden', 'true');
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Hamburger from '../../Template/Hamburger';

describe('Hamburger', () => {
  it('renders the hamburger button', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button', {
      name: /打开导航菜单/i,
    });
    expect(button).toBeInTheDocument();
  });

  it('has correct initial aria attributes', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'mobile-nav-menu');
  });

  it('toggles menu open on click', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('aria-label', '关闭导航菜单');
  });

  it('toggles menu closed on second click', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button');
    fireEvent.click(button); // Open
    fireEvent.click(button); // Close

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-label', '打开导航菜单');
  });

  it('shows hamburger icon when closed', () => {
    render(<Hamburger />);

    const icon = document.querySelector('.hamburger-icon');
    expect(icon).toBeInTheDocument();
    expect(icon).not.toHaveClass('hamburger-icon--open');
  });

  it('changes icon to close state when open', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    const icon = document.querySelector('.hamburger-icon');
    expect(icon).toHaveClass('hamburger-icon--open');
  });

  it('renders navigation links in slide menu', () => {
    render(<Hamburger />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByRole('link', { name: /关于/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /项目作品/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /简历/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /联系方式/i })).toBeInTheDocument();
  });

  it('closes menu when a link is clicked', () => {
    render(<Hamburger />);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    const aboutLink = screen.getByRole('link', { name: /关于/i });
    fireEvent.click(aboutLink);

    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});

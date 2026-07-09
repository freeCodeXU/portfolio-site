import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import References from '../../Resume/References';

describe('References', () => {
  it('renders the references section', () => {
    render(<References />);

    expect(
      screen.getByText(/如需参考资料请联系/i),
    ).toBeInTheDocument();
  });

  it('has a link to the contact page', () => {
    render(<References />);

    const link = screen.getByRole('link', {
      name: /联系我/i,
    });
    expect(link).toHaveAttribute('href', '/contact');
  });

  it('has an anchor for navigation', () => {
    render(<References />);

    const anchor = document.getElementById('references');
    expect(anchor).toBeInTheDocument();
  });

  it('displays as minimal inline text', () => {
    render(<References />);

    const paragraph = screen.getByText(/如需参考资料请联系/i);
    expect(paragraph.tagName).toBe('P');
  });
});

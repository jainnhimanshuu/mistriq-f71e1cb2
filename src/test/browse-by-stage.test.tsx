import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { BrowseByStage } from '@/components/browse-by-stage';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, params, ...props }: PropsWithChildren<{ to: string; params: Record<string, string> }>) => (
    <a {...props} href={to.replace('$category', params['category'] ?? '').replace('$service', params['service'] ?? '')}>{children}</a>
  ),
}));
afterEach(cleanup);

it('offers direct group links for the five compact cards but keeps Plan & Design expandable', () => {
  render(<BrowseByStage />);
  const groups = [
    ['02 Approvals & Documentation', 'approvals-documentation'],
    ['03 Site & Groundwork', 'site-groundwork'],
    ['04 Build & Supervise', 'build-supervise'],
    ['05 Workforce & Contractors', 'workforce-contractors'],
    ['06 Home Care', 'home-care'],
  ] as const;
  for (const [name, slug] of groups) {
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', `/services/${slug}`);
  }
  expect(screen.queryByRole('link', { name: '01 Plan & Design' })).not.toBeInTheDocument();
  const design = screen.getByRole('button', { name: '01 Plan & Design' });
  expect(design).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(design);
  expect(design).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(design);
  expect(design).toHaveAttribute('aria-expanded', 'true');
});
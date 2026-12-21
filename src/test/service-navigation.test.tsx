import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { SiteHeader } from '@/components/site-shell';
import { serviceCategories } from '@/lib/catalogue';
vi.mock('@tanstack/react-query', () => ({ useQuery: () => ({ data: null }), queryOptions: (options: unknown) => options }));
vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, params = {}, activeProps: _activeProps, ...props }: PropsWithChildren<{ to: string; params?: Record<string, string>; activeProps?: unknown }>) =>
    <a {...props} href={to.replace('$category', params['category'] ?? '').replace('$service', params['service'] ?? '')}>{children}</a>,
}));
afterEach(cleanup);
function checkGroups(container: HTMLElement) {
  for (const category of serviceCategories.filter((c) => c.slug !== 'plan-design')) {
    expect(within(container).getByRole('link', { name: new RegExp(category.name.replace('&', '&')) })).toHaveAttribute('href', `/services/${category.slug}`);
  }
}
it('keeps five desktop groups direct and expands only Plan & Design', () => {
  render(<SiteHeader />);
  fireEvent.click(screen.getByRole('button', { name: 'Services' }));
  const menu = screen.getByRole('region', { name: 'Services menu' });
  checkGroups(menu);
  const design = within(menu).getByRole('button', { name: /Plan & Design/ });
  expect(design).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(design);
  expect(design).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(design);
  expect(within(menu).getByRole('link', { name: 'Architecture & Structural Engineering' })).toBeInTheDocument();
});
it('keeps mobile groups direct and offers both design pages in an accordion', () => {
  render(<SiteHeader />);
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  const menu = screen.getByRole('navigation', { name: 'Mobile navigation' });
  fireEvent.click(within(menu).getByRole('button', { name: 'Services' }));
  checkGroups(menu);
  const design = within(menu).getByRole('button', { name: 'Plan & Design' });
  expect(design).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(design);
  expect(design).toHaveAttribute('aria-expanded', 'true');
  expect(within(menu).getByRole('link', { name: 'Architecture & Structural Engineering' })).toBeInTheDocument();
  expect(within(menu).getByRole('link', { name: /Vastu/ })).toBeInTheDocument();
});

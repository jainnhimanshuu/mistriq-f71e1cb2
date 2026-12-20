import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { getCategory, servicesInCategory } from '@/lib/catalogue';
import { getGroupPage } from '@/lib/group-pages';
import { Route } from '@/routes/services.$category.index';

vi.mock('@tanstack/react-router', () => ({
  createFileRoute: () => (options: object) => ({
    options,
    useLoaderData: () => ({
      category: getCategory('build-supervise'),
      page: getGroupPage('build-supervise'),
      services: servicesInCategory('build-supervise'),
    }),
  }),
  Link: ({ children }: PropsWithChildren) => <a>{children}</a>,
}));

afterEach(cleanup);

it('starts on Excavation again after leaving and reopening inspection checks', () => {
  const Page = Route.options.component!;
  const firstVisit = render(<Page />);
  expect(screen.getByRole('tab', { name: /Excavation/ })).toHaveAttribute('aria-selected', 'true');
  fireEvent.click(screen.getByRole('tab', { name: /Electrical/ }));
  expect(screen.getByRole('tab', { name: /Electrical/ })).toHaveAttribute('aria-selected', 'true');
  firstVisit.unmount();
  render(<Page />);
  expect(screen.getByRole('tab', { name: /Excavation/ })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tab', { name: /Electrical/ })).toHaveAttribute('aria-selected', 'false');
});
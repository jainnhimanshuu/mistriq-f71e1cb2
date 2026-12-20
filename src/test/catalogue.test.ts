import { QueryClient } from '@tanstack/react-query';
import { createRouter, rootRouteId } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import {
  allMaterialCategories,
  filterServices,
  getService,
  journeyStages,
  serviceBySlug,
  serviceCategories,
  services,
  servicesInCategory,
  toolGroups,
} from '@/lib/catalogue';
import { routeTree } from '@/routeTree.gen';

describe('service catalogue', () => {
  it('lists the 34 services in six groups, each service in exactly one build stage', () => {
    expect(services).toHaveLength(34);
    expect(serviceCategories).toHaveLength(6);
    const staged = journeyStages.flatMap((s) => [...s.fixed, ...s.hire]);
    expect(new Set(staged).size).toBe(34);
    expect(staged.every((slug) => serviceBySlug(slug))).toBe(true);
  });

  it('keeps the published prices', () => {
    expect(getService('plan-design', 'vastu')?.priceFrom).toBe('₹1,499');
    expect(getService('plan-design', 'vastu')?.packages.map((p) => p.price)).toEqual(['₹1,499', '₹2,999', '₹4,999']);
    expect(getService('plan-design', 'soil-testing')?.priceFrom).toBe('₹6,499');
    expect(getService('workforce-contractors', 'mason')?.priceFrom).toBeNull();
  });

  it('filters by group and by search text', () => {
    expect(filterServices({ category: 'plan-design' }).map((s) => s.slug).sort()).toEqual(
      servicesInCategory('plan-design').map((s) => s.slug).sort(),
    );
    expect(filterServices({ category: 'site-groundwork' })).toHaveLength(3);
    expect(filterServices({ query: 'soil' }).map((s) => s.slug)).toEqual(['soil-testing']);
    expect(filterServices({ category: 'home-care', query: 'vastu' })).toHaveLength(0);
  });

  it('has 19 material categories and 8 tools', () => {
    expect(allMaterialCategories).toHaveLength(19);
    expect(toolGroups.flatMap((g) => g.tools)).toHaveLength(8);
  });
});

describe('inner page routing', () => {
  it.each([
    '/services',
    '/services/plan-design/vastu',
    '/marketplace',
    '/marketplace/category/steel',
    '/tools',
    '/tools/home-build-calculator',
    '/about',
  ])('matches a page for %s', (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

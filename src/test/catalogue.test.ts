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
  toolGroups, packageBand, priceBand } from '@/lib/catalogue';
import { routeTree } from '@/routeTree.gen';

describe('service catalogue', () => {
  it('lists only the two retained services in six groups, each service in exactly one build stage', () => {
    expect(services).toHaveLength(2);
    expect(serviceCategories).toHaveLength(6);
    const staged = journeyStages.flatMap((s) => [...s.fixed, ...s.hire]);
    expect(new Set(staged).size).toBe(2);
    expect(staged.every((slug) => serviceBySlug(slug))).toBe(true);
  });

  it('removes Site Survey and Soil Testing from all catalogue paths', () => {
    for (const slug of ['site-survey', 'soil-testing']) {
      expect(serviceBySlug(slug)).toBeUndefined();
      expect(getService('plan-design', slug)).toBeUndefined();
      expect(serviceCategories.flatMap((c) => [...c.order, ...c.professionals.map((p) => p.service)])).not.toContain(slug);
    }
    expect(servicesInCategory('plan-design')).toHaveLength(2);
    expect(filterServices({ query: 'Site Survey' })).toEqual([]);
    expect(filterServices({ query: 'Soil Testing' })).toEqual([]);
  });

  it('keeps the published prices', () => {
    expect(getService('plan-design', 'vastu')?.priceFrom).toBe('₹1,499');
    expect(getService('plan-design', 'vastu')?.packages.map((p) => p.price)).toEqual(['₹1,499', '₹2,999', '₹4,999']);
    expect(getService('workforce-contractors', 'mason')).toBeUndefined();
  });

  it('filters by group and by search text', () => {
    expect(filterServices({ category: 'plan-design' }).map((s) => s.slug).sort()).toEqual(
      servicesInCategory('plan-design').map((s) => s.slug).sort(),
    );
    expect(filterServices({ category: 'site-groundwork' })).toHaveLength(0);
    expect(filterServices({ query: 'architecture' }).map((s) => s.slug)).toEqual(['architecture-structural-engineering']);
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
    '/join-as-professional',
  ])('matches a page for %s', (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe('price range markers', () => {
  it('runs from ₹₹ for the lowest prices to ₹₹₹₹ for the highest', () => {
    expect(priceBand('₹1,499')).toBe('₹₹');
    expect(priceBand('₹2,999')).toBe('₹₹');
    expect(priceBand('₹4,499')).toBe('₹₹₹');
    expect(priceBand('₹7,999')).toBe('₹₹₹₹');
    expect(priceBand(null)).toBeNull();
  });
  it('ranks packages from low to high', () => {
    expect([0, 1, 2].map((i) => packageBand(i, 3))).toEqual(['₹₹', '₹₹₹', '₹₹₹₹']);
    expect(packageBand(0, 1)).toBe('₹₹');
  });
});

 describe("retired individual services", () => {
 it.each([["approvals-documentation", "building-approvals"], ["approvals-documentation", "plan-documentation"], ["approvals-documentation", "bank-documentation"], ["approvals-documentation", "required-certificates-document-support"], ["site-groundwork", "jcb-excavation"], ["site-groundwork", "borewell"], ["site-groundwork", "site-preparation"], ["build-supervise", "site-inspection"], ["build-supervise", "structural-supervision"], ["build-supervise", "plumbing"], ["build-supervise", "electrical"], ["build-supervise", "flooring"], ["build-supervise", "waterproofing"], ["build-supervise", "painting"], ["build-supervise", "final-quality-inspection"], ["workforce-contractors", "mason"], ["workforce-contractors", "electrician"], ["workforce-contractors", "plumber"], ["workforce-contractors", "carpenter"], ["workforce-contractors", "painter"], ["workforce-contractors", "flooring-mason"], ["workforce-contractors", "upvc-aluminium"], ["workforce-contractors", "railing"], ["workforce-contractors", "woodwork"], ["workforce-contractors", "other-specialist-contractors"], ["home-care", "pest-control"], ["home-care", "sewage-cleaning"], ["home-care", "drain-cleaning"], ["home-care", "water-tank-cleaning"], ["home-care", "post-construction-maintenance"]])("removes %s/%s from detail lookup and all lists", (category, slug) => {
 expect(getService(category, slug)).toBeUndefined();
 expect(serviceBySlug(slug)).toBeUndefined();
 expect(servicesInCategory(category).map((s) => s.slug)).not.toContain(slug);
 expect(serviceCategories.flatMap((c) => c.professionals.map((p) => p.service))).not.toContain(slug);
 });
 });

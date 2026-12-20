import { describe, it, expect } from 'vitest';
import { renovationPaths } from '@/components/renovation-paths';
import { signInInput, signUpInput } from '@/lib/account';
import { getCategory, getMaterialCategory, getTool, serviceBySlug } from '@/lib/catalogue';
import { shopMaterials } from '@/lib/shop';
import { getSupportDoc, supportOrder } from '@/lib/support';
import { hasVastuDesign, vastuPage } from '@/lib/service-pages';
import { toolPages } from '@/lib/tool-pages';
import { buildEstimateInput, formatLakh, formatRupees, plywoodInput } from '@/lib/tools';

describe('renovation section', () => {
  it('links only to services that exist', () => {
    for (const path of renovationPaths) for (const slug of path.services) expect(getCategory(slug), slug).toBeDefined();
  });
});
describe('materials storefront', () => {
  it('sends every material tile with a category to a real category page', () => {
    for (const m of shopMaterials) if (m.category) expect(getMaterialCategory(m.category), m.category).toBeDefined();
  });
});
describe('support pages', () => {
  it('has the five original pages with their sections', () => {
    expect(supportOrder).toHaveLength(5);
    expect(getSupportDoc('help-center')?.sections).toHaveLength(6);
    expect(getSupportDoc('privacy-policy')?.sections).toHaveLength(13);
    expect(getSupportDoc('delivery-policy')?.sections).toHaveLength(6);
    expect(getSupportDoc('terms')).toBeUndefined();
  });
});
describe('tool pages', () => {
  it('has design content for every tool, with three working here', () => {
    for (const slug of Object.keys(toolPages)) expect(getTool(slug), slug).toBeDefined();
    expect(Object.values(toolPages).filter((p) => p.workspace)).toHaveLength(3);
  });
  it('shows amounts the way the original calculator does', () => {
    expect(formatLakh(1720008)).toBe('₹17.20 L');
    expect(formatLakh(300000)).toBe('₹3 L');
    expect(formatLakh(12500000)).toBe('₹1.25 Cr');
    expect(formatRupees(201420)).toBe('₹2,01,420');
  });
  it('accepts only inputs the calculators support', () => {
    const base = { city: 'Nashik', area: 1200, areaType: 'built', areaUnit: 'sqft', quality: 'medium', contingencyPct: 0, feesPct: 0, escalationPct: 0 };
    expect(buildEstimateInput.safeParse(base).success).toBe(true);
    expect(buildEstimateInput.safeParse({ ...base, area: 0 }).success).toBe(false);
    expect(buildEstimateInput.safeParse({ ...base, quality: 'high' }).success).toBe(false);
    const unit = { kind: 'wardrobe', quantity: 1, width: 1800, height: 2100, depth: 600, shelves: 4, shutters: 3, backPanel: true };
    expect(plywoodInput.safeParse({ units: [unit], unit: 'mm', carcassMm: 18, backMm: 6, wastagePct: 15 }).success).toBe(true);
    expect(plywoodInput.safeParse({ units: [unit], unit: 'mm', carcassMm: 17, backMm: 6, wastagePct: 15 }).success).toBe(false);
    expect(plywoodInput.safeParse({ units: [unit], unit: 'mm', carcassMm: 18, backMm: 6, wastagePct: 51 }).success).toBe(false);
  });
});
describe('account forms', () => {
  it('needs an email and, for a new account, a password of 8 characters', () => {
    expect(signInInput.safeParse({ email: 'a@b.co', password: 'x' }).success).toBe(true);
    expect(signInInput.safeParse({ email: 'not-an-email', password: 'x' }).success).toBe(false);
    expect(signUpInput.safeParse({ fullName: 'Asha', email: 'a@b.co', password: '1234567' }).success).toBe(false);
    expect(signUpInput.safeParse({ fullName: 'Asha', email: 'a@b.co', password: '12345678' }).success).toBe(true);
  });
});

describe('Vastu page', () => {
  it('shows the five Stitch services, coming soon and without prices', () => {
    expect(vastuPage.offers.map((o) => o.name)).toEqual([
      'Home Assessment',
      'Floor Plan Review',
      'Renovation Guidance',
      'Site Visit',
      'Follow-up Consultation',
    ]);
    expect(vastuPage.status).toBe('Coming soon');
    expect(vastuPage.offers.map((o) => o.id)).toContain(vastuPage.startWith.id);
    expect(JSON.stringify(vastuPage)).not.toContain('₹');
  });
  it('applies only to the real Vastu service', () => {
    expect(serviceBySlug('vastu')?.category).toBe('plan-design');
    expect(hasVastuDesign('plan-design', 'vastu')).toBe(true);
    expect(hasVastuDesign('plan-design', 'architecture-structural-engineering')).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { serviceCategories, servicesInCategory } from '@/lib/catalogue';
import { getGroupPage, groupPages, groupPhoto, inspectionPhotos, inspectionStages } from '@/lib/group-pages';

describe('service group pages', () => {
  it('has one page for each of the six service groups', () => {
    expect(groupPages.map((g) => g.slug).sort()).toEqual(serviceCategories.map((c) => c.slug).sort());
  });

  it('only shows photographs that exist, for the hero and for every service card', () => {
    for (const page of groupPages) {
      expect(page.mosaic).toHaveLength(4);
      for (const m of page.mosaic) expect(groupPhoto(m.image), `${page.slug} ${m.image}`).not.toBe('');
      const slugs = servicesInCategory(page.slug).map((s) => s.slug);
      for (const [slug, image] of Object.entries(page.serviceImages)) {
        expect(slugs, `${page.slug} lists ${slug}`).toContain(slug);
        expect(groupPhoto(image)).not.toBe('');
      }
      for (const s of servicesInCategory(page.slug)) {
        expect(groupPhoto(page.serviceImages[s.slug] ?? s.image), `${page.slug} ${s.slug}`).not.toBe('');
      }
    }
  });

  it('lists eight inspection stages adding up to 272 checks', () => {
    expect(inspectionStages.map((s) => s.name)).toEqual([
      'Excavation',
      'Structure',
      'Masonry',
      'Electrical',
      'Plumbing',
      'Finishing',
      'Waterproofing',
      'Handover',
    ]);
    expect(inspectionStages.reduce((sum, s) => sum + s.checks, 0)).toBe(272);
    for (const s of inspectionStages) {
      expect(s.columns).toHaveLength(3);
      expect(groupPhoto(inspectionPhotos[s.id] ?? '')).not.toBe('');
    }
  });

  it('keeps Stitch sample panels only where the design has one', () => {
    expect(getGroupPage('approvals-documentation')?.sample?.fileId).toBe('MIQ-APR-104');
    expect(getGroupPage('workforce-contractors')?.sample).toBeUndefined();
  });
});

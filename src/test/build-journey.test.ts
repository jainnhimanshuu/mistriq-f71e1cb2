import { describe, expect, it } from 'vitest';
import { buildStages } from '@/components/build-journey';
import { getCategory, getService } from '@/lib/catalogue';

describe('build journey', () => {
  it('has eight stages from Imagine to Handover', () => {
    expect(buildStages.map((s) => s.name)).toEqual(['Imagine', 'Plan', 'Prepare', 'Execute', 'Structure', 'Assured', 'Finish', 'Handover']);
  });
  it('links every stage only to services that exist', () => {
    for (const stage of buildStages) {
      expect(stage.services.length).toBeGreaterThan(0);
      for (const [category, slug] of stage.services) expect(slug ? getService(category, slug) : getCategory(category), `${category}/${slug}`).toBeDefined();
    }
  });
});

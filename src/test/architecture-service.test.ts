import { describe, expect, it } from 'vitest';
import { architecturePage, hasArchitectureDesign, toggleDesignDeliverable, toggleRoomReference } from '@/lib/service-pages';

describe('architecture workspace', () => {
  it('allows all six design deliverables to be selected together', () => {
    const titles = architecturePage.deliverables.map((item) => item.title);
    expect(titles.reduce<string[]>((selected, title) => toggleDesignDeliverable(selected, title), [])).toEqual(titles);
  });
  it('removes only the clicked deliverable and preserves the other choices', () => {
    expect(toggleDesignDeliverable(['2D layout', '3D design', 'Interior design'], '3D design')).toEqual(['2D layout', 'Interior design']);
    expect(toggleDesignDeliverable(['2D layout'], '2D layout')).toEqual([]);
  });
  it('uses the Stitch workspace only for Architecture & Structural Engineering', () => {
    expect(hasArchitectureDesign('plan-design', 'architecture-structural-engineering')).toBe(true);
    expect(hasArchitectureDesign('plan-design', 'vastu')).toBe(false);
    expect(hasArchitectureDesign('home-care', 'architecture-structural-engineering')).toBe(false);
  });
  it('allows up to three images per space', () => {
    expect(toggleRoomReference(['oak', 'airy'], 'sage')).toEqual(['oak', 'airy', 'sage']);
    expect(toggleRoomReference(['oak', 'airy', 'sage'], 'walnut')).toEqual(['oak', 'airy', 'sage']);
  });
  it('lets a homeowner remove a reference and choose another', () => {
    const removed = toggleRoomReference(['oak', 'airy', 'sage'], 'oak');
    expect(removed).toEqual(['airy', 'sage']);
    expect(toggleRoomReference(removed, 'walnut')).toEqual(['airy', 'sage', 'walnut']);
  });
});
import { describe, expect, it } from 'vitest';
import { hasArchitectureDesign, toggleRoomReference } from '@/lib/service-pages';

describe('architecture workspace', () => {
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
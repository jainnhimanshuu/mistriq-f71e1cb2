import { describe, it, expect } from 'vitest';
import { buildIntakePrompt, buildQuickPrompt, emptyIntake, floorLabels, usesPlot } from '@/lib/planning';
import { chatInput } from '@/lib/mistri.functions';

describe('home planning guidance', () => {
  it('asks about the existing home, not a plot, for a renovation', () => {
    const p = buildIntakePrompt({ ...emptyIntake, intent: 'renovate', city: 'Pune', area: '900', propertyType: 'Flat or apartment', workAreas: ['Kitchen', 'Bathroom'] });
    expect(p).toContain('renovate a home I already have in Pune, Maharashtra');
    expect(p).toContain('about 900 sq ft built-up');
    expect(p).toContain('Kitchen, Bathroom');
    expect(p).toContain('what to inspect in the existing home first');
    expect(p).not.toContain('My plot is');
  });
  it('describes a new build by its plot and never invents a budget', () => {
    const p = buildIntakePrompt({ ...emptyIntake, intent: 'new', city: 'Nashik', area: '1500', floors: 'G+1', floorUses: ['Parking', 'Residential'], bedrooms: '3' });
    expect(p).toContain('My plot is 1500 sq ft.');
    expect(p).toContain('Ground floor: Parking; First floor: Residential');
    expect(p).toContain('My budget is not decided.');
    expect(p).toContain('I have no papers ready yet.');
  });
  it('keeps a budget and papers the homeowner gave', () => {
    const p = buildIntakePrompt({ ...emptyIntake, city: 'Pune', budget: '₹30–50 lakh', papers: ['Site plan'] });
    expect(p).toContain('My budget is ₹30–50 lakh.');
    expect(p).toContain('Papers I already have: Site plan.');
  });
  it('only a new build is planned from a plot', () => {
    expect(usesPlot('new')).toBe(true);
    expect(usesPlot('renovate')).toBe(false);
    expect(usesPlot('add-floor')).toBe(false);
  });
  it('names one floor per storey', () => {
    expect(floorLabels('Ground only')).toEqual(['Ground floor']);
    expect(floorLabels('G+2')).toEqual(['Ground floor', 'First floor', 'Second floor']);
    expect(floorLabels('Not sure')).toEqual([]);
  });
  it('opens the quick chat with the three answers', () => {
    const p = buildQuickPrompt({ intent: 'add-floor', state: 'Maharashtra', city: 'Thane', floors: 'Ground + 1' });
    expect(p).toContain('add a floor above an existing house in Thane, Maharashtra');
    expect(p).toContain('existing structure should be checked');
  });
  it('rejects empty and oversized assistant requests', () => {
    expect(chatInput.safeParse({ message: ' ', history: [], guestId: 'test' }).success).toBe(false);
    expect(chatInput.safeParse({ message: 'a'.repeat(3001), history: [], guestId: 'test' }).success).toBe(false);
  });
});

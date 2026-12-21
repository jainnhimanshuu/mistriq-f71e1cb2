import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MaterialsShowcase } from '@/components/materials-showcase';
import { MISTRIQ_SHOP, MISTRIQ_SITE } from '@/lib/mistriq';

describe('marketplace destination', () => {
  it('uses the latest shopping domain without changing the service domain', () => {
    expect(MISTRIQ_SHOP).toBe('https://mvp.mistriq.com');
    expect(MISTRIQ_SITE).toBe('https://mistriq-ai-production.up.railway.app');
  });
  it('sends every homepage product and shop link to the new domain', () => {
    render(<MaterialsShowcase />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(6);
    for (const link of links) {
      expect(new URL(link.getAttribute('href') ?? '').origin).toBe('https://mvp.mistriq.com');
    }
    expect(screen.getByRole('link', { name: 'Browse materials' })).toHaveAttribute('href', 'https://mvp.mistriq.com');
    for (const material of ['Cement', 'Paint', 'Plywoods', 'Electric wires', 'Bathware']) {
      expect(screen.getByRole('link', { name: new RegExp(material, 'i') })).toHaveAttribute('href', 'https://mvp.mistriq.com');
    }
  });
});

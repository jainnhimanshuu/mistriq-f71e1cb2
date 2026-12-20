import { z } from 'zod';

/** Inputs accepted by the original MistriQ calculators; limits mirror what that service validates. */
export const buildEstimateInput = z.object({
  city: z.string().trim().min(1).max(80),
  area: z.number().positive().max(200000),
  areaType: z.enum(['built', 'carpet']),
  areaUnit: z.enum(['sqft', 'sqm']),
  quality: z.enum(['basic', 'medium', 'premium']),
  contingencyPct: z.number().min(0).max(100),
  feesPct: z.number().min(0).max(100),
  escalationPct: z.number().min(0).max(100),
});
export type BuildEstimateInput = z.infer<typeof buildEstimateInput>;
export type BuildEstimate =
  | {
      ok: true;
      total: number;
      low: number;
      high: number;
      perSqft: number;
      builtUpSqft: number;
      tierLabel: string;
      rows: { id: string; name: string; unit: string; qty: number; rate: number; amount: number }[];
      composition: { key: string; name: string; value: number }[];
      asOf: string | null;
    }
  | { ok: false; message: string };

export const plywoodKinds = [
  ['wardrobe', 'Wardrobe'],
  ['kitchen_base', 'Kitchen base cabinet'],
  ['kitchen_wall', 'Kitchen wall cabinet'],
  ['shelf_unit', 'Shelf or bookcase'],
  ['tv_unit', 'TV unit'],
] as const;
export const plywoodInput = z.object({
  units: z
    .array(
      z.object({
        kind: z.enum(['wardrobe', 'kitchen_base', 'kitchen_wall', 'shelf_unit', 'tv_unit']),
        quantity: z.number().int().min(1).max(50),
        width: z.number().positive().max(20000),
        height: z.number().positive().max(20000),
        depth: z.number().positive().max(20000),
        shelves: z.number().int().min(0).max(40),
        shutters: z.number().int().min(0).max(20),
        backPanel: z.boolean(),
      }),
    )
    .min(1)
    .max(20),
  unit: z.enum(['mm', 'ft']),
  carcassMm: z.union([z.literal(16), z.literal(18), z.literal(19)]),
  backMm: z.union([z.literal(6), z.literal(8), z.literal(9)]),
  wastagePct: z.number().min(0).max(50),
});
export type PlywoodInput = z.infer<typeof plywoodInput>;
export type PlywoodUnit = PlywoodInput['units'][number];
export type PlywoodResult =
  | {
      ok: true;
      totalSheets: number;
      sheet: { lengthMm: number; widthMm: number };
      plywood: { thicknessMm: number; areaSqm: number; sheets: number }[];
      edgeBandingM: number;
      outerSheets: number;
      linerSheets: number;
      engineVersion: string;
    }
  | { ok: false; message: string };

export type VastuDirection = {
  direction: string;
  families: string[];
  guidance: string;
  shades: { code: string; name: string; hex: string; price1l: number | null }[];
};
export type VastuWheel = { ok: true; directions: VastuDirection[]; reviewed: boolean } | { ok: false; message: string };

export const directionNames: Record<string, string> = {
  N: 'North',
  NE: 'North-east',
  E: 'East',
  SE: 'South-east',
  S: 'South',
  SW: 'South-west',
  W: 'West',
  NW: 'North-west',
  C: 'Centre',
};

const rupee = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
/** ₹12,34,567 — whole rupees with Indian digit grouping. */
export function formatRupees(value: number): string {
  return `₹${rupee.format(Math.round(value))}`;
}
/** Headline amounts the way the original calculator shows them: ₹17.20 L, ₹3 L, ₹1.25 Cr. */
export function formatLakh(value: number): string {
  if (value >= 1e7) return `₹${trim(value / 1e7)} Cr`;
  if (value >= 1e5) return `₹${trim(value / 1e5)} L`;
  return formatRupees(value);
}
function trim(n: number): string {
  return n.toFixed(2).replace(/\.00$/, '');
}
export function formatQty(value: number): string {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(value);
}

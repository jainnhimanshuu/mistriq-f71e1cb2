import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { MISTRIQ_API } from './mistriq';
import {
  buildEstimateInput,
  plywoodInput,
  type BuildEstimate,
  type PlywoodResult,
  type VastuWheel,
} from './tools';

const unavailable = 'The calculator could not be reached. Please try again in a moment.';

const estimateReply = z.object({
  built_up_sqft: z.number(),
  tier_label: z.string().default(''),
  rows: z.array(
    z.object({ id: z.string(), name: z.string(), unit: z.string(), qty: z.number(), rate: z.number(), amount: z.number() }),
  ),
  total: z.number(),
  low: z.number(),
  high: z.number(),
  per_sqft: z.number(),
  composition: z.array(z.object({ key: z.string(), name: z.string(), value: z.number() })),
  rates: z.object({ as_of: z.string().nullish() }).nullish(),
});

export const estimateHomeBuild = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => buildEstimateInput.parse(input))
  .handler(async ({ data }): Promise<BuildEstimate> => {
    try {
      const response = await fetch(`${MISTRIQ_API}/tools/home-build-estimate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: data.city,
          area: data.area,
          area_type: data.areaType,
          area_unit: data.areaUnit,
          quality: data.quality,
          contingency_pct: data.contingencyPct,
          fees_pct: data.feesPct,
          escalation_pct: data.escalationPct,
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) return { ok: false, message: unavailable };
      const parsed = estimateReply.safeParse(await response.json());
      if (!parsed.success) return { ok: false, message: unavailable };
      const r = parsed.data;
      return {
        ok: true,
        total: r.total,
        low: r.low,
        high: r.high,
        perSqft: r.per_sqft,
        builtUpSqft: r.built_up_sqft,
        tierLabel: r.tier_label,
        rows: r.rows,
        composition: r.composition,
        asOf: r.rates?.as_of ?? null,
      };
    } catch {
      return { ok: false, message: unavailable };
    }
  });

const plywoodReply = z.object({
  engine_version: z.string().default(''),
  sheet: z.object({ length_mm: z.number(), width_mm: z.number() }),
  plywood: z.array(z.object({ thickness_mm: z.number(), area_sqm: z.number(), sheets: z.number() })),
  total_sheets: z.number(),
  edge_banding_m: z.number(),
  laminate: z.object({ outer_sheets: z.number(), liner_sheets: z.number() }),
});

export const plywoodQuantity = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => plywoodInput.parse(input))
  .handler(async ({ data }): Promise<PlywoodResult> => {
    try {
      const response = await fetch(`${MISTRIQ_API}/tools/plywood-quantity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          units: data.units.map((u) => ({
            kind: u.kind,
            quantity: u.quantity,
            width: u.width,
            height: u.height,
            depth: u.depth,
            shelves: u.shelves,
            shutters: u.shutters,
            back_panel: u.backPanel,
          })),
          unit: data.unit,
          carcass_mm: data.carcassMm,
          back_mm: data.backMm,
          wastage_pct: data.wastagePct,
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) return { ok: false, message: unavailable };
      const parsed = plywoodReply.safeParse(await response.json());
      if (!parsed.success) return { ok: false, message: unavailable };
      const r = parsed.data;
      return {
        ok: true,
        totalSheets: r.total_sheets,
        sheet: { lengthMm: r.sheet.length_mm, widthMm: r.sheet.width_mm },
        plywood: r.plywood.map((p) => ({ thicknessMm: p.thickness_mm, areaSqm: p.area_sqm, sheets: p.sheets })),
        edgeBandingM: r.edge_banding_m,
        outerSheets: r.laminate.outer_sheets,
        linerSheets: r.laminate.liner_sheets,
        engineVersion: r.engine_version,
      };
    } catch {
      return { ok: false, message: unavailable };
    }
  });

const wheelReply = z.object({
  unreviewed: z.boolean().default(true),
  directions: z.array(
    z.object({
      direction: z.string(),
      families: z.array(z.string()).default([]),
      guidance: z.object({ en: z.string() }),
      shades: z.array(
        z.object({ code: z.string(), name: z.string(), hex: z.string().regex(/^#[0-9a-fA-F]{6}$/), price_1l: z.number().nullish() }),
      ),
    }),
  ),
});

export const getVastuWheel = createServerFn({ method: 'GET' }).handler(async (): Promise<VastuWheel> => {
  try {
    const response = await fetch(`${MISTRIQ_API}/vastu/colour-wheel`, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) return { ok: false, message: 'The colour wheel could not be loaded. Please try again.' };
    const parsed = wheelReply.safeParse(await response.json());
    if (!parsed.success) return { ok: false, message: 'The colour wheel could not be loaded. Please try again.' };
    return {
      ok: true,
      reviewed: !parsed.data.unreviewed,
      directions: parsed.data.directions.map((d) => ({
        direction: d.direction,
        families: d.families,
        guidance: d.guidance.en,
        shades: d.shades.map((s) => ({ code: s.code, name: s.name, hex: s.hex, price1l: s.price_1l ?? null })),
      })),
    };
  } catch {
    return { ok: false, message: 'The colour wheel could not be loaded. Please try again.' };
  }
});

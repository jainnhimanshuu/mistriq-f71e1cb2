const s0 = { url: '/images/shop/design-balcony-decks.jpg' };
const s1 = { url: '/images/shop/design-bathroom-vanities.jpg' };
const s2 = { url: '/images/shop/design-false-ceilings.jpg' };
const s3 = { url: '/images/shop/design-gates.jpg' };
const s4 = { url: '/images/shop/design-modular-kitchens.jpg' };
const s5 = { url: '/images/shop/design-puja-units.jpg' };
const s6 = { url: '/images/shop/design-tv-units.jpg' };
const s7 = { url: '/images/shop/design-wardrobes.jpg' };
const s8 = { url: '/images/shop/mat-adhesive-sealant.jpg' };
const s9 = { url: '/images/shop/mat-bath.jpg' };
const s10 = { url: '/images/shop/mat-bricks-blocks.jpg' };
const s11 = { url: '/images/shop/mat-cement.jpg' };
const s12 = { url: '/images/shop/mat-doors-windows.jpg' };
const s13 = { url: '/images/shop/mat-electrical.jpg' };
const s14 = { url: '/images/shop/mat-hardware.jpg' };
const s15 = { url: '/images/shop/mat-kitchen.jpg' };
const s16 = { url: '/images/shop/mat-light.jpg' };
const s17 = { url: '/images/shop/mat-paint.jpg' };
const s18 = { url: '/images/shop/mat-plumbing.jpg' };
const s19 = { url: '/images/shop/mat-plywood-laminates.jpg' };
const s20 = { url: '/images/shop/mat-sand-aggregates.jpg' };
const s21 = { url: '/images/shop/mat-steel.jpg' };
const s22 = { url: '/images/shop/mat-tiles.jpg' };
const s23 = { url: '/images/shop/mat-waterproofing.jpg' };
const s24 = { url: '/images/shop/space-balcony-and-terrace.jpg' };
const s25 = { url: '/images/shop/space-bathroom.jpg' };
const s26 = { url: '/images/shop/space-bedroom.jpg' };
const s27 = { url: '/images/shop/space-kitchen.jpg' };
const s28 = { url: '/images/shop/space-living-and-dining.jpg' };
const s29 = { url: '/images/shop/space-parking.jpg' };
const s30 = { url: '/images/shop/space-puja-room.jpg' };
const s31 = { url: '/images/shop/space-utility-and-garden.jpg' };
const s32 = { url: '/images/shop/trade-carpentry.jpg' };
const s33 = { url: '/images/shop/trade-electrical.jpg' };
const s34 = { url: '/images/shop/trade-painting.jpg' };
const s35 = { url: '/images/shop/trade-plumbing.jpg' };
const s36 = { url: '/images/shop/trade-tiling.jpg' };
import data from './shop-data.json';

const shopImages: Record<string, string> = {
  'design-balcony-decks': s0.url,
  'design-bathroom-vanities': s1.url,
  'design-false-ceilings': s2.url,
  'design-gates': s3.url,
  'design-modular-kitchens': s4.url,
  'design-puja-units': s5.url,
  'design-tv-units': s6.url,
  'design-wardrobes': s7.url,
  'mat-adhesive-sealant': s8.url,
  'mat-bath': s9.url,
  'mat-bricks-blocks': s10.url,
  'mat-cement': s11.url,
  'mat-doors-windows': s12.url,
  'mat-electrical': s13.url,
  'mat-hardware': s14.url,
  'mat-kitchen': s15.url,
  'mat-light': s16.url,
  'mat-paint': s17.url,
  'mat-plumbing': s18.url,
  'mat-plywood-laminates': s19.url,
  'mat-sand-aggregates': s20.url,
  'mat-steel': s21.url,
  'mat-tiles': s22.url,
  'mat-waterproofing': s23.url,
  'space-balcony-and-terrace': s24.url,
  'space-bathroom': s25.url,
  'space-bedroom': s26.url,
  'space-kitchen': s27.url,
  'space-living-and-dining': s28.url,
  'space-parking': s29.url,
  'space-puja-room': s30.url,
  'space-utility-and-garden': s31.url,
  'trade-carpentry': s32.url,
  'trade-electrical': s33.url,
  'trade-painting': s34.url,
  'trade-plumbing': s35.url,
  'trade-tiling': s36.url,
};

export type ShopMaterial = { label: string; title: string | null; category: string | null; image: string | null };
export type ShopSpace = { label: string; space: string; image: string | null };
export type ShopTrade = { label: string; code: string; count: number; image: string | null };
export type ShopDesign = { label: string; kicker: string; image: string | null };

const shop: {
  materials: ShopMaterial[];
  spaces: ShopSpace[];
  brands: string[];
  trades: ShopTrade[];
  designs: ShopDesign[];
  notes: { work: string | null; design: string | null };
  cities: string[];
} = data;

/** The storefront sections mirrored from the original MistriQ shop home. */
export const shopMaterials = shop.materials;
export const shopSpaces = shop.spaces;
export const shopBrands = shop.brands;
export const shopTrades = shop.trades;
export const shopDesigns = shop.designs;
export const shopNotes = shop.notes;
export const shopCities = shop.cities;
export function shopImage(key: string | null): string | undefined {
  return key ? shopImages[key] : undefined;
}

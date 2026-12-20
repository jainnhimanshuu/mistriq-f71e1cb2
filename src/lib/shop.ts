import s0 from '@/assets/shop/design-balcony-decks.asset.json';
import s1 from '@/assets/shop/design-bathroom-vanities.asset.json';
import s2 from '@/assets/shop/design-false-ceilings.asset.json';
import s3 from '@/assets/shop/design-gates.asset.json';
import s4 from '@/assets/shop/design-modular-kitchens.asset.json';
import s5 from '@/assets/shop/design-puja-units.asset.json';
import s6 from '@/assets/shop/design-tv-units.asset.json';
import s7 from '@/assets/shop/design-wardrobes.asset.json';
import s8 from '@/assets/shop/mat-adhesive-sealant.asset.json';
import s9 from '@/assets/shop/mat-bath.asset.json';
import s10 from '@/assets/shop/mat-bricks-blocks.asset.json';
import s11 from '@/assets/shop/mat-cement.asset.json';
import s12 from '@/assets/shop/mat-doors-windows.asset.json';
import s13 from '@/assets/shop/mat-electrical.asset.json';
import s14 from '@/assets/shop/mat-hardware.asset.json';
import s15 from '@/assets/shop/mat-kitchen.asset.json';
import s16 from '@/assets/shop/mat-light.asset.json';
import s17 from '@/assets/shop/mat-paint.asset.json';
import s18 from '@/assets/shop/mat-plumbing.asset.json';
import s19 from '@/assets/shop/mat-plywood-laminates.asset.json';
import s20 from '@/assets/shop/mat-sand-aggregates.asset.json';
import s21 from '@/assets/shop/mat-steel.asset.json';
import s22 from '@/assets/shop/mat-tiles.asset.json';
import s23 from '@/assets/shop/mat-waterproofing.asset.json';
import s24 from '@/assets/shop/space-balcony-and-terrace.asset.json';
import s25 from '@/assets/shop/space-bathroom.asset.json';
import s26 from '@/assets/shop/space-bedroom.asset.json';
import s27 from '@/assets/shop/space-kitchen.asset.json';
import s28 from '@/assets/shop/space-living-and-dining.asset.json';
import s29 from '@/assets/shop/space-parking.asset.json';
import s30 from '@/assets/shop/space-puja-room.asset.json';
import s31 from '@/assets/shop/space-utility-and-garden.asset.json';
import s32 from '@/assets/shop/trade-carpentry.asset.json';
import s33 from '@/assets/shop/trade-electrical.asset.json';
import s34 from '@/assets/shop/trade-painting.asset.json';
import s35 from '@/assets/shop/trade-plumbing.asset.json';
import s36 from '@/assets/shop/trade-tiling.asset.json';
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

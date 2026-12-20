const tankCleaning = { url: '/images/home-care/water-tank-cleaning.jpg' };
const masonryInspection = { url: '/images/inspections/masonry.jpg' };
const plumbingInspection = { url: '/images/inspections/plumbing.jpg' };
const waterproofingInspection = { url: '/images/inspections/waterproofing.jpg' };
const planDocumentation = { url: '/images/approvals/architect-studio.jpg' };
const municipalOffice = { url: '/images/approvals/municipal-office.jpg' };
const bankBranch = { url: '/images/approvals/bank-branch.jpg' };
const certificateOffice = { url: '/images/approvals/certificate-office.jpg' };
const workforce0 = { url: '/images/workforce/carpenter.jpg' };
const workforce1 = { url: '/images/workforce/electrician.jpg' };
const workforce2 = { url: '/images/workforce/flooring-mason.jpg' };
const workforce3 = { url: '/images/workforce/mason.jpg' };
const workforce4 = { url: '/images/workforce/other-specialist-contractors.jpg' };
const workforce5 = { url: '/images/workforce/painter.jpg' };
const workforce6 = { url: '/images/workforce/plumber.jpg' };
const workforce7 = { url: '/images/workforce/railing.jpg' };
const workforce8 = { url: '/images/workforce/upvc-aluminium.jpg' };
const workforce9 = { url: '/images/workforce/woodwork.jpg' };
const img0 = { url: '/images/catalogue/lp-journey-build.jpg' };
const img1 = { url: '/images/catalogue/lp-journey-handover.jpg' };
const img2 = { url: '/images/catalogue/lp-journey-plan.jpg' };
const img3 = { url: '/images/catalogue/lp-journey-plot.jpg' };
const img4 = { url: '/images/catalogue/lp-pro-care.jpg' };
const img5 = { url: '/images/catalogue/lp-pro-workforce.jpg' };
const img6 = { url: '/images/catalogue/mistriq-cat-doors.jpg' };
const img7 = { url: '/images/catalogue/mistriq-cat-electrical.jpg' };
const img8 = { url: '/images/catalogue/mistriq-cat-paint.jpg' };
const img9 = { url: '/images/catalogue/mistriq-cat-tiles.jpg' };
const img10 = { url: '/images/catalogue/mistriq-cat-waterproof.jpg' };
const img11 = { url: '/images/catalogue/mistriq-living-room.jpg' };
const img12 = { url: '/images/catalogue/mistriq-resources-site.jpg' };
const img13 = { url: '/images/catalogue/mistriq-services-crane.jpg' };
const img14 = { url: '/images/catalogue/mistriq-svc-approvals.jpg' };
const img15 = { url: '/images/catalogue/mistriq-svc-architecture.jpg' };
const img16 = { url: '/images/catalogue/mistriq-svc-inspect.jpg' };
const img17 = { url: '/images/catalogue/mistriq-svc-kitchen.jpg' };
const img18 = { url: '/images/catalogue/mistriq-svc-structure.jpg' };
const img19 = { url: '/images/catalogue/mistriq-svc-vastu.jpg' };
const catalogueImages: Record<string, string> = {
  'build-masonry': masonryInspection.url,
  'build-plumbing': plumbingInspection.url,
  'build-waterproofing': waterproofingInspection.url,
  'approvals-plan-documentation': planDocumentation.url,
  'approvals-sanction': municipalOffice.url,
  'approvals-bank': bankBranch.url,
  'approvals-noc': certificateOffice.url,
  'care-tank-cleaning': tankCleaning.url,
  'workforce-carpenter': workforce0.url,
  'workforce-electrician': workforce1.url,
  'workforce-flooring-mason': workforce2.url,
  'workforce-mason': workforce3.url,
  'workforce-other-specialist-contractors': workforce4.url,
  'workforce-painter': workforce5.url,
  'workforce-plumber': workforce6.url,
  'workforce-railing': workforce7.url,
  'workforce-upvc-aluminium': workforce8.url,
  'workforce-woodwork': workforce9.url,

  'lp-journey-build': img0.url,
  'lp-journey-handover': img1.url,
  'lp-journey-plan': img2.url,
  'lp-journey-plot': img3.url,
  'lp-pro-care': img4.url,
  'lp-pro-workforce': img5.url,
  'mistriq-cat-doors': img6.url,
  'mistriq-cat-electrical': img7.url,
  'mistriq-cat-paint': img8.url,
  'mistriq-cat-tiles': img9.url,
  'mistriq-cat-waterproof': img10.url,
  'mistriq-living-room': img11.url,
  'mistriq-resources-site': img12.url,
  'mistriq-services-crane': img13.url,
  'mistriq-svc-approvals': img14.url,
  'mistriq-svc-architecture': img15.url,
  'mistriq-svc-inspect': img16.url,
  'mistriq-svc-kitchen': img17.url,
  'mistriq-svc-structure': img18.url,
  'mistriq-svc-vastu': img19.url,
};
import data from './catalogue-data.json';

export type ServicePackage = {
  name: string;
  bestFor: string;
  price: string;
  included: string[];
  excluded: string[];
};
export type Service = {
  category: string;
  slug: string;
  title: string;
  tagline: string;
  who: string;
  how: string;
  youGet: string;
  priceFrom: string | null;
  image: string;
  packages: ServicePackage[];
  deliverables: string[];
  howNote: string;
  steps: string[];
  covers: string;
  included: string[];
  notIncluded: string[];
  goodToKnow: string;
};
export type ServiceCategory = {
  slug: string;
  name: string;
  menuDescription: string;
  professionals: { label: string; service: string }[];
  order: string[];
};

const catalogue: { categories: ServiceCategory[]; services: Service[] } = data;

export const serviceCategories = catalogue.categories;
export const services = catalogue.services.filter((service) => service.category === 'plan-design');

/** Informational cards remain on group pages even without individual detail pages. */
export function groupServicesInCategory(category: string): Service[] {
  return catalogue.services.filter((service) => service.category === category);
}

export function catalogueImage(key: string): string | undefined {
  return catalogueImages[key];
}
export function getCategory(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}
export function getService(category: string, slug: string): Service | undefined {
  return services.find((s) => s.category === category && s.slug === slug);
}
export function servicesInCategory(category: string): Service[] {
  const cat = getCategory(category);
  if (!cat) return [];
  return cat.order.flatMap((slug) => {
    const s = getService(category, slug);
    return s ? [s] : [];
  });
}
export function priceValue(price: string | null): number | null {
  if (!price) return null;
  const n = Number(price.replace(/[^\d]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * The site shows a price range marker instead of a rupee amount (owner's rule):
 * ₹₹ is the low end and ₹₹₹₹ the high end.
 */
export type PriceBand = '₹₹' | '₹₹₹' | '₹₹₹₹';
export const priceBands = [
  ['₹₹', 'Lower'],
  ['₹₹₹', 'Mid-range'],
  ['₹₹₹₹', 'Higher'],
] as const satisfies readonly (readonly [PriceBand, string])[];
/** Range for a service, from its starting price: under ₹3,000 low, ₹6,000 and above high. */
export function priceBand(price: string | null): PriceBand | null {
  const value = priceValue(price);
  if (value === null) return null;
  if (value < 3000) return '₹₹';
  return value < 6000 ? '₹₹₹' : '₹₹₹₹';
}
/** Range for one package among a service's packages, cheapest first. */
export function packageBand(index: number, count: number): PriceBand {
  if (count <= 1 || index <= 0) return '₹₹';
  if (index >= count - 1) return '₹₹₹₹';
  return '₹₹₹';
}
export function bandLabel(band: PriceBand): string {
  return `${priceBands.find(([b]) => b === band)?.[1] ?? ''} price range`;
}

/** The build journey used on the services page; every service appears in exactly one stage. */
export const journeyStages = [
  {
    id: 'planning',
    name: 'Planning',
    intro: 'Shape your new home or renovation with thoughtful drawings and design guidance.',
    image: 'lp-journey-plan',
    startHere: 'architecture-structural-engineering',
    fixed: ['architecture-structural-engineering', 'vastu'],
    hire: [] as string[],
  },
  {
    id: 'approvals',
    name: 'Approvals',
    intro: 'Get the papers ready for the municipal office and the bank. They decide. We help you file it right.',
    image: 'mistriq-svc-approvals',
    startHere: '',
    fixed: [] as string[],
    hire: [] as string[],
  },
  {
    id: 'before-construction',
    name: 'Before construction',
    intro: 'Clear and open the site, and find water, before the foundation work starts.',
    image: 'lp-journey-plot',
    startHere: '',
    fixed: [] as string[],
    hire: [] as string[],
  },
  {
    id: 'construction',
    name: 'Construction',
    intro: 'Check the work while the walls are still open. Hire trades for the jobs you name.',
    image: 'lp-journey-build',
    startHere: '',
    fixed: [] as string[],
    hire: [] as string[],
  },
  {
    id: 'finishing',
    name: 'Finishing',
    intro: 'Floors, paint, doors and windows. Scope the job before the crew arrives.',
    image: 'mistriq-living-room',
    startHere: '',
    fixed: [] as string[],
    hire: [] as string[],
  },
  {
    id: 'after-completion',
    name: 'After completion',
    intro: "A snag list before you take the keys, and care once you've moved in.",
    image: 'lp-journey-handover',
    startHere: '',
    fixed: [] as string[],
    hire: [] as string[],
  },
];

const bySlug = new Map(services.map((s) => [s.slug, s]));
export function serviceBySlug(slug: string): Service | undefined {
  return bySlug.get(slug);
}

/** Services shown on the services page for an optional group and search text. */
export function filterServices(options: { category?: string | undefined; query?: string | undefined }): Service[] {
  const q = options.query?.trim().toLowerCase() ?? '';
  return services.filter((s) => {
    if (options.category && s.category !== options.category) return false;
    if (!q) return true;
    const cat = getCategory(s.category);
    return [s.title, s.who, s.tagline, cat?.name ?? ''].some((t) => t.toLowerCase().includes(q));
  });
}

export const serviceAssurances = [
  ['Verified professionals', 'Credentials reviewed by our staff.'],
  ['Prices before you book', 'Fixed packages, or a quote after a visit.'],
  ['Checked for your PIN code', 'We confirm who covers your area.'],
  ['One record', 'Plans, approvals and receipts together.'],
] as const;

export type MaterialCategory = { slug: string; name: string };
export type MaterialGroup = { id: string; name: string; description: string; categories: MaterialCategory[] };

export const materialGroups: MaterialGroup[] = [
  {
    id: 'structure',
    name: 'Structure',
    description: 'Cement, steel, masonry and aggregates.',
    categories: [
      { slug: 'cement-concrete', name: 'Cement & Concrete' },
      { slug: 'steel', name: 'Steel' },
      { slug: 'bricks-blocks', name: 'Bricks & Blocks' },
      { slug: 'sand-aggregates', name: 'Sand & Aggregates' },
    ],
  },
  {
    id: 'wet-works',
    name: 'Wet works',
    description: 'Plumbing, electrical, paint and waterproofing.',
    categories: [
      { slug: 'electrical', name: 'Electrical' },
      { slug: 'plumbing', name: 'Plumbing' },
      { slug: 'waterproofing', name: 'Waterproofing' },
      { slug: 'paint', name: 'Paint' },
    ],
  },
  {
    id: 'finishes',
    name: 'Finishes',
    description: 'Tiles, bathrooms, kitchen and interiors.',
    categories: [
      { slug: 'tiles-flooring', name: 'Tiles & Flooring' },
      { slug: 'bathroom-sanitaryware', name: 'Bathroom & Sanitaryware' },
      { slug: 'kitchen', name: 'Kitchen' },
      { slug: 'false-ceiling', name: 'False Ceiling' },
    ],
  },
  {
    id: 'shell-extras',
    name: 'Shell & extras',
    description: 'Doors, roofing, lighting and site essentials.',
    categories: [
      { slug: 'roofing', name: 'Roofing' },
      { slug: 'doors-windows', name: 'Doors & Windows' },
      { slug: 'plywood-laminates', name: 'Plywood & Laminates' },
      { slug: 'lighting', name: 'Lighting' },
      { slug: 'hardware', name: 'Hardware' },
      { slug: 'exterior-materials', name: 'Exterior Materials' },
      { slug: 'other-materials', name: 'Other Materials' },
    ],
  },
];
export const allMaterialCategories: MaterialCategory[] = materialGroups.flatMap((g) => g.categories);
export const popularMaterialSlugs = [
  'cement-concrete',
  'steel',
  'plumbing',
  'paint',
  'tiles-flooring',
  'bathroom-sanitaryware',
];
export function getMaterialCategory(slug: string): { category: MaterialCategory; group: MaterialGroup } | undefined {
  for (const group of materialGroups) {
    const category = group.categories.find((c) => c.slug === slug);
    if (category) return { category, group };
  }
  return undefined;
}
export const materialAssurances = [
  ['GST on the label', 'Shelf rates include tax where printed.'],
  ['Site delivery', 'We confirm access and date before dispatch.'],
  ['One seller', 'MistriQ fulfils the order — not a mixed marketplace.'],
  ['19 categories', 'From structure to finishes in one shop.'],
] as const;

export type Tool = { slug: string; name: string; description: string; sourcePath: string };
export type ToolGroup = { name: string; tools: Tool[] };
export const toolGroups: ToolGroup[] = [
  {
    name: 'Plan & budget',
    tools: [
      {
        slug: 'home-build-calculator',
        name: 'Home Build Calculator',
        description: 'Estimate construction cost from area, city and finish.',
        sourcePath: '/tools/home-build-calculator',
      },
      {
        slug: 'floor-plan-generator',
        name: 'Floor Plan Generator',
        description: 'Sketch a 2D layout from your plot, facing and rooms.',
        sourcePath: '/tools/floor-plan-generator',
      },
      {
        slug: 'mep-planner',
        name: 'Electrical & Plumbing Layout',
        description: 'Place switches, sockets and pipes on a plan, with clearances checked.',
        sourcePath: '/tools/mep-planner',
      },
    ],
  },
  {
    name: 'Quantities',
    tools: [
      {
        slug: 'material-calculator',
        name: 'Tile & Material Calculator',
        description: 'Tiles, stone, wall panels, adhesive and grout from room sizes.',
        sourcePath: '/tools/material-calculator',
      },
      {
        slug: 'plywood-calculator',
        name: 'Plywood calculator',
        description: 'Sheets you need for wardrobes and kitchen cabinets.',
        sourcePath: '/tools/plywood-calculator',
      },
    ],
  },
  {
    name: 'Finishes & colours',
    tools: [
      {
        slug: 'color-visualizer',
        name: 'Colour & Material Visualizer',
        description: 'Try laminates, paint and wood on a room before you buy.',
        sourcePath: '/tools/color-visualizer',
      },
      {
        slug: 'surface-visualizer',
        name: 'Surface & Finish Visualizer',
        description: 'Paint, wallpaper, tile and stone across a whole room.',
        sourcePath: '/tools/surface-visualizer',
      },
      {
        slug: 'vastu-colour-wheel',
        name: 'Vastu colour wheel',
        description: 'Colours that suit each direction of your home.',
        sourcePath: '/vastu/colour-wheel',
      },
    ],
  },
];
export function getTool(slug: string): { tool: Tool; group: ToolGroup } | undefined {
  for (const group of toolGroups) {
    const tool = group.tools.find((t) => t.slug === slug);
    if (tool) return { tool, group };
  }
  return undefined;
}
export const toolAssurances = [
  ['Free to use', 'No charges, ever.'],
  ['No sign-up to try', 'Sign in only to save.'],
  ['Worked out, not guessed', 'Every result shows its rules.'],
  ['Your language', 'English, हिन्दी, मराठी.'],
] as const;

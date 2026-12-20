import g0 from '@/assets/approvals/bank-branch.jpg.asset.json';
import g1 from '@/assets/approvals/certificate-office.jpg.asset.json';
import g2 from '@/assets/approvals/municipal-office.jpg.asset.json';
import planDocumentation from '@/assets/approvals/architect-studio.jpg.asset.json';
import g4 from '@/assets/groups/grp-build-electrical.jpg.asset.json';
import g5 from '@/assets/groups/grp-build-excavation.jpg.asset.json';
import g6 from '@/assets/groups/grp-build-finishing.jpg.asset.json';
import g7 from '@/assets/groups/grp-build-handover.jpg.asset.json';
import g8 from '@/assets/inspections/masonry.jpg.asset.json';
import g9 from '@/assets/inspections/plumbing.jpg.asset.json';
import g10 from '@/assets/groups/grp-build-structure.jpg.asset.json';
import g11 from '@/assets/inspections/waterproofing.jpg.asset.json';
import g12 from '@/assets/groups/grp-care-colour.jpg.asset.json';
import g13 from '@/assets/groups/grp-care-drain.jpg.asset.json';
import g14 from '@/assets/groups/grp-care-pest.jpg.asset.json';
import g15 from '@/assets/groups/grp-care-sewage.jpg.asset.json';
import g16 from '@/assets/home-care/water-tank-cleaning.jpg.asset.json';
import g17 from '@/assets/groups/grp-care-upkeep.jpg.asset.json';
import g18 from '@/assets/groups/grp-plan-blueprint.jpg.asset.json';
import g19 from '@/assets/groups/grp-plan-courtyard.jpg.asset.json';
import g20 from '@/assets/groups/grp-plan-living.jpg.asset.json';
import g21 from '@/assets/groups/grp-plan-vastu.jpg.asset.json';
import g22 from '@/assets/groups/grp-site-borewell.jpg.asset.json';
import g23 from '@/assets/groups/grp-site-jcb.jpg.asset.json';
import g24 from '@/assets/groups/grp-site-site-prep.jpg.asset.json';
import g25 from '@/assets/groups/grp-site-trucks.jpg.asset.json';
import { catalogueImage } from './catalogue';
import checks from './inspection-checks.json';

const photo: Record<string, string> = {
  'approvals-bank': g0.url,
  'approvals-noc': g1.url,
  'approvals-sanction': g2.url,
  'approvals-plan-documentation': planDocumentation.url,
  'build-electrical': g4.url,
  'build-excavation': g5.url,
  'build-finishing': g6.url,
  'build-handover': g7.url,
  'build-masonry': g8.url,
  'build-plumbing': g9.url,
  'build-structure': g10.url,
  'build-waterproofing': g11.url,
  'care-colour': g12.url,
  'care-drain': g13.url,
  'care-pest': g14.url,
  'care-sewage': g15.url,
  'care-tank': g16.url,
  'care-upkeep': g17.url,
  'plan-blueprint': g18.url,
  'plan-courtyard': g19.url,
  'plan-living': g20.url,
  'plan-vastu': g21.url,
  'site-borewell': g22.url,
  'site-jcb': g23.url,
  'site-site-prep': g24.url,
  'site-trucks': g25.url,
};

/** A Stitch group photo by key, falling back to the mirrored catalogue photographs. */
export function groupPhoto(key: string): string {
  return photo[key] ?? catalogueImage(key) ?? '';
}

export type SampleTone = 'ok' | 'warn' | 'bad';
export type GroupPage = {
  slug: string;
  eyebrow: string;
  headline: string;
  intro: string;
  primaryLabel: string;
  /** Second hero button: an anchor on the page, or one of the free tools. */
  secondary?: { label: string; anchor: string } | { label: string; tool: string };
  mosaic: { label: string; image: string }[];
  mosaicNote: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  /** Photo for a service card; services not listed use their catalogue photo. */
  serviceImages: Record<string, string>;
  sample?: {
    title: string;
    text: string;
    cardTitle: string;
    cardNote: string;
    fileId: string;
    badges: { label: string; tone: SampleTone }[];
    rows: { title: string; note?: string; status: string; tone: SampleTone }[];
  };
  steps?: { title: string; text: string; panelTitle: string; items: { title: string; text: string }[] };
  cta: { eyebrow: string; title: string; text: string };
};

export const groupPages: GroupPage[] = [
  {
    slug: 'plan-design',
    eyebrow: 'PLAN & DESIGN',
    headline: 'Shape your home with the right plans and design guidance.',
    intro:
      'Plan your new home or renovation with Vastu guidance, architectural drawings and structural engineering.',
    primaryLabel: 'Explore Plan & Design services',
    secondary: { label: 'Try the floor plan generator', tool: 'floor-plan-generator' },
    mosaic: [
      { label: '01 · Vastu', image: 'plan-vastu' },
      { label: '02 · Drawings', image: 'plan-blueprint' },
      { label: '03 · Interiors', image: 'plan-living' },
      { label: '04 · Your home', image: 'plan-courtyard' },
    ],
    mosaicNote: 'Illustrative planning and design stages',
    sectionEyebrow: 'PLAN & DESIGN SERVICES',
    sectionTitle: 'Everything to settle before anyone breaks ground.',
    sectionIntro: 'Each service shows who comes, what you receive and the price before you book.',
    serviceImages: {
      vastu: 'plan-vastu',
      'architecture-structural-engineering': 'plan-blueprint',
    },
    steps: {
      title: 'Turn preferences into a brief',
      text: 'Your plot details, Vastu inputs and room references are gathered into one brief. A designer works from it, and an architect or engineer reviews the drawings before they are released to you.',
      panelTitle: 'How review & release works',
      items: [
        { title: 'Draft brief', text: 'Compiled from your plot details, Vastu inputs, and room references.' },
        { title: 'Input needed', text: 'Confirm open items like exact setbacks or bathroom access.' },
        { title: 'In design', text: 'Assigned designer prepares drawings against your approved brief.' },
        { title: 'Under review (Architect / Engineer)', text: 'Technical quality and structural feasibility check before release.' },
        { title: 'Ready or revision requested', text: 'Download verified drawings or request targeted adjustments.' },
      ],
    },
    cta: {
      eyebrow: 'PLAN YOUR HOME',
      title: 'Not sure which plan your home needs first?',
      text: 'Tell us your plot size and what you have in mind — we point you to the right first step.',
    },
  },
  {
    slug: 'approvals-documentation',
    eyebrow: 'APPROVALS & DOCUMENTATION',
    headline: 'Understand the paperwork your home build needs.',
    intro:
      'Browse step-by-step across your construction stages — from plan documentation and municipal sanction to bank loan files and NOCs — or connect directly with a verified specialist.',
    primaryLabel: 'Explore approval services',
    secondary: { label: 'View sample readiness check', anchor: 'sample' },
    mosaic: [
      { label: '01 · Plan Documentation', image: 'approvals-plan-documentation' },
      { label: '02 · Municipal Sanction', image: 'approvals-sanction' },
      { label: '03 · Bank Loan Docs', image: 'approvals-bank' },
      { label: '04 · Statutory NOCs', image: 'approvals-noc' },
    ],
    mosaicNote: 'AI-generated illustrations of documentation settings',
    sectionEyebrow: 'APPROVAL SERVICES',
    sectionTitle: 'What approvals does your home build need?',
    sectionIntro: 'Browse the papers your project will be asked for, or connect directly with a specialist.',
    serviceImages: {
      'building-approvals': 'approvals-sanction',
      'plan-documentation': 'approvals-plan-documentation',
      'bank-documentation': 'approvals-bank',
      'required-certificates-document-support': 'approvals-noc',
    },
    sample: {
      title: 'What your review looks like',
      text: 'No confusing legal jargon. We organize every finding into a plain-language checklist showing what is verified, what needs follow-up, and what is missing from your file.',
      cardTitle: 'Approval & Documentation Readiness',
      cardNote: 'Residential plot · Sanction pre-check',
      fileId: 'MIQ-APR-104',
      badges: [
        { label: '2 Verified', tone: 'ok' },
        { label: '1 Needs adjustment', tone: 'warn' },
        { label: '1 Missing', tone: 'bad' },
      ],
      rows: [
        {
          title: 'Plot Details & Site Map Match',
          note: 'Measured dimensions align with the uploaded site map and recorded road access width.',
          status: 'Verified',
          tone: 'ok',
        },
        {
          title: 'Municipal Setback Compliance',
          note: 'Front setback on the draft plan is 0.4m shorter than the norm for your road width. Adjust the layout before filing.',
          status: 'Adjust CAD',
          tone: 'warn',
        },
        {
          title: 'Missing Structural Stability Sign-Off',
          note: 'Signed structural stability certificate is not in the uploaded folder. Required before final sanction submission.',
          status: 'Missing',
          tone: 'bad',
        },
        {
          title: 'Khata / Holding Tax Updated',
          note: 'Latest municipal holding tax receipt and owner name match the uploaded sanction application details.',
          status: 'Verified',
          tone: 'ok',
        },
      ],
    },
    cta: {
      eyebrow: 'PLAN YOUR PAPERWORK',
      title: 'Not sure which approvals your plot needs first?',
      text: 'Share your city, plot size, and stage — we map out your required documents and connect you with verified specialists.',
    },
  },
  {
    slug: 'site-groundwork',
    eyebrow: 'SITE & GROUNDWORK',
    headline: 'Prepare your plot before the first brick.',
    intro:
      'From clearing and levelling to borewell planning and JCB foundation excavation — book verified machinery and groundwork crews with transparent rates.',
    primaryLabel: 'Explore groundwork services',
    secondary: { label: 'View sample site log', anchor: 'sample' },
    mosaic: [
      { label: '01 · Site Preparation', image: 'site-site-prep' },
      { label: '02 · JCB Excavation', image: 'site-jcb' },
      { label: '03 · Borewell Drilling', image: 'site-borewell' },
      { label: '04 · Sand & Gravel Trucks', image: 'site-trucks' },
    ],
    mosaicNote: 'Illustrative site & groundwork stages',
    sectionEyebrow: 'GROUNDWORK SERVICES',
    sectionTitle: 'Every machine and crew before masonry begins.',
    sectionIntro: 'So your plot is cleared, excavated and watered without idle labour or surprise haulage bills.',
    serviceImages: { 'jcb-excavation': 'site-jcb', borewell: 'site-borewell', 'site-preparation': 'site-site-prep' },
    sample: {
      title: 'What your site log looks like',
      text: 'Every machine shift and material tipper is logged in plain language — daily JCB hours, load counts, borewell depth, and photo-verified deliveries stored in one record.',
      cardTitle: 'Site & Groundwork Readiness',
      cardNote: 'Residential plot · Before foundation',
      fileId: 'MIQ-SGW-204',
      badges: [
        { label: '3 Ready', tone: 'ok' },
        { label: '1 Scheduled', tone: 'warn' },
      ],
      rows: [
        { title: 'Plot Boundary & Lime Marking', status: 'Verified', tone: 'ok' },
        { title: 'JCB Trench Depth & Width', status: 'Verified', tone: 'ok' },
        { title: 'Borewell Casing & Yield Test', status: 'Verified', tone: 'ok' },
        { title: 'River Sand & 20mm Gravel Tipper', status: 'Scheduled', tone: 'warn' },
      ],
    },
    cta: {
      eyebrow: 'PLAN YOUR PLOT',
      title: 'Ready to prepare your site with zero guesswork?',
      text: 'Tell us your plot size and PIN code to get a stage-by-stage groundwork schedule.',
    },
  },
  {
    slug: 'build-supervise',
    eyebrow: 'SUPERVISION AS A SERVICE',
    headline: 'Know what’s happening on site.',
    intro: 'Get an independent site check before work is covered up or your home is handed over.',
    primaryLabel: 'Explore inspection checks',
    secondary: { label: 'See services and prices', anchor: 'services' },
    mosaic: [
      { label: 'Structure', image: 'build-structure' },
      { label: 'Electrical', image: 'build-electrical' },
      { label: 'Masonry', image: 'build-masonry' },
      { label: 'Plumbing', image: 'build-plumbing' },
    ],
    mosaicNote: 'Illustrative site photos',
    sectionEyebrow: 'BUILD & SUPERVISE SERVICES',
    sectionTitle: '',
    sectionIntro: 'Book a single visit or ongoing supervision. Every service shows its scope and price first.',
    serviceImages: {
      'site-inspection': 'build-masonry',
      'structural-supervision': 'build-structure',
      plumbing: 'build-plumbing',
      electrical: 'build-electrical',
      flooring: 'build-finishing',
      waterproofing: 'build-waterproofing',
      painting: 'care-colour',
      'final-quality-inspection': 'build-handover',
    },
    cta: {
      eyebrow: 'ONE RECORD',
      title: 'See every check in one place',
      text: 'Every visit logs photos, engineer remarks, and pass/fail sign-offs in one record.',
    },
  },
  {
    slug: 'workforce-contractors',
    eyebrow: 'WORKFORCE & CONTRACTORS',
    headline: 'Find the trades and specialist skills your project needs.',
    intro: 'Find a trade professional or post the work you need done. You agree the scope before the crew arrives.',
    primaryLabel: 'Explore trades',
    secondary: { label: 'See how hiring works', anchor: 'cta' },
    mosaic: [
      { label: '01 · Mason', image: 'workforce-mason' },
      { label: '02 · Electrician', image: 'workforce-electrician' },
      { label: '03 · Plumber', image: 'workforce-plumber' },
      { label: '04 · Flooring', image: 'workforce-flooring-mason' },
    ],
    mosaicNote: 'AI-generated illustrations of trades at work in Indian homes',
    sectionEyebrow: 'TRADES YOU CAN HIRE',
    sectionTitle: 'Hire for the job you name.',
    sectionIntro: 'Pick a trade, describe the work, and get matched with professionals who cover your PIN code.',
    serviceImages: {
      electrician: 'workforce-electrician',
      plumber: 'workforce-plumber',
      'flooring-mason': 'workforce-flooring-mason',
      painter: 'workforce-painter',
    },
    cta: {
      eyebrow: 'POST YOUR WORK',
      title: 'Not sure which trade the job needs?',
      text: 'Describe the work in your own words. We suggest the right trade and what to agree before work starts.',
    },
  },
  {
    slug: 'home-care',
    eyebrow: 'HOME CARE & MAINTENANCE',
    headline: 'Complete care for your home after handover.',
    intro:
      'From pest control and water tank cleaning to drain and sewage cleaning and post-construction maintenance — book verified specialists with transparent rates.',
    primaryLabel: 'Explore Home Care services',
    mosaic: [
      { label: '01 · Pest Control', image: 'care-pest' },
      { label: '02 · Water Tank Cleaning', image: 'care-tank' },
      { label: '03 · Sewage & Drain', image: 'care-sewage' },
      { label: '04 · Post-Construction Care', image: 'care-upkeep' },
    ],
    mosaicNote: 'Illustrative home care & maintenance services',
    sectionEyebrow: 'HOME CARE SERVICES',
    sectionTitle: 'Everything your home needs after construction.',
    sectionIntro: 'Look after the house after you move in, one scheduled visit at a time.',
    serviceImages: {
      'pest-control': 'care-pest',
      'sewage-cleaning': 'care-sewage',
      'drain-cleaning': 'care-drain',
      'water-tank-cleaning': 'care-tank',
      'post-construction-maintenance': 'care-upkeep',
    },
    sample: {
      title: 'What your home care log looks like',
      text: 'Every Home Care visit is documented in a single maintenance record, with before-and-after photographs and the materials used, so nothing is ever lost.',
      cardTitle: 'Home Care & Maintenance Log',
      cardNote: 'Occupied home · After handover',
      fileId: 'MIQ-HMC-312',
      badges: [
        { label: '3 Completed', tone: 'ok' },
        { label: '1 Scheduled', tone: 'warn' },
      ],
      rows: [
        { title: 'Anti-Termite Perimeter Treatment', status: 'Verified', tone: 'ok' },
        { title: 'Overhead & Sump Tank Sanitization (2,000L)', status: 'Verified', tone: 'ok' },
        { title: 'Main Drain & Inspection Chamber Hydro-Jet', status: 'Verified', tone: 'ok' },
        { title: 'Post-Construction Stone Polish & Reseal', status: 'Scheduled', tone: 'warn' },
      ],
    },
    cta: {
      eyebrow: 'PLAN YOUR UPKEEP',
      title: 'Ready to book verified care for your home?',
      text: 'Tell us about your home and what needs attention. We suggest the right visit first.',
    },
  },
];

export function getGroupPage(slug: string): GroupPage | undefined {
  return groupPages.find((g) => g.slug === slug);
}

export type InspectionStage = {
  id: string;
  name: string;
  checks: number;
  note: string;
  columns: { title: string; items: string[] }[];
};
/** Reference inspection checklists shown on the Build & Supervise page. */
export const inspectionStages: InspectionStage[] = checks;
export const inspectionPhotos: Record<string, string> = {
  excavation: 'build-excavation',
  structure: 'build-structure',
  masonry: 'build-masonry',
  electrical: 'build-electrical',
  plumbing: 'build-plumbing',
  finishing: 'build-finishing',
  waterproofing: 'build-waterproofing',
  handover: 'build-handover',
};

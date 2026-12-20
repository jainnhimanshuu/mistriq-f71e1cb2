import courtyard from '@/assets/vastu/vastu-courtyard.jpg.asset.json';
import compassPlan from '@/assets/vastu/vastu-compass-plan.jpg.asset.json';
import consultation from '@/assets/vastu/vastu-consultation.jpg.asset.json';
import oak from '@/assets/plan-design/warm-oak.asset.json';
import sage from '@/assets/plan-design/soft-sage.asset.json';
import airy from '@/assets/plan-design/light-airy.asset.json';
import walnut from '@/assets/plan-design/earthy-walnut.asset.json';
import living from '@/assets/shop/space-living-and-dining.asset.json';
import bathroom from '@/assets/shop/space-bathroom.asset.json';
import kitchen from '@/assets/shop/space-kitchen.asset.json';
import parking from '@/assets/shop/space-parking.asset.json';
import puja from '@/assets/shop/space-puja-room.asset.json';
import outdoor from '@/assets/shop/space-balcony-and-terrace.asset.json';
import utility from '@/assets/shop/space-utility-and-garden.asset.json';
import elevation from '@/assets/catalogue/mistriq-svc-architecture.asset.json';

/** Design content for service pages that have their own Stitch screen. */
export type VastuMode = 'Video' | 'Call' | 'In-person';
export type VastuOffer = {
  id: string;
  icon: 'home' | 'plan' | 'renovate' | 'visit' | 'follow';
  name: string;
  text: string;
  modes: VastuMode[];
};

export const vastuPage = {
  category: 'plan-design',
  service: 'vastu',
  status: 'Coming soon',
  title: 'Home Vastu services',
  intro: 'From a first reading of the plan to a walk through the house with a consultant.',
  metaDescription:
    'Home Vastu services from MistriQ: home assessment, floor plan review, renovation guidance, site visit and follow-up consultation with a verified Vastu specialist.',
  /** The service the page's main buttons lead to. */
  startWith: { id: 'home-assessment', name: 'Home Assessment' },
  hero: {
    image: courtyard.url,
    alt: 'Sunlit east-facing Indian home opening onto a planted courtyard',
    caption: 'East-facing · Morning light & airflow',
    zones: [
      { direction: 'NE · Ishan', use: 'Puja & Water' },
      { direction: 'SE · Agni', use: 'Kitchen & Fire' },
      { direction: 'SW · Nairutya', use: 'Master & Earth' },
    ],
  },
  checksTitle: 'Grounded in orientation, light, and daily living.',
  checks: [
    {
      title: 'Plot & Compass Orientation',
      text: 'True-north alignment, road-facing entry, and solar path.',
      image: compassPlan.url,
      alt: 'Home floor plan drawing on a desk with a brass compass and scale',
    },
    {
      title: 'Room & Element Zoning',
      text: 'Kitchen, puja room, bedrooms, and water/fire balance.',
      image: courtyard.url,
      alt: 'Living space of an Indian home opening onto a courtyard',
    },
    {
      title: 'Practical Remedies & Plan Sync',
      text: 'Non-structural adjustments that carry straight into Plan & Design.',
      image: consultation.url,
      alt: 'Vastu consultant and architect reviewing a floor plan with a homeowner',
    },
  ],
  offers: [
    { id: 'home-assessment', icon: 'home', name: 'Home Assessment', text: 'A room-by-room reading of the home you already live in.', modes: ['Video', 'Call'] },
    { id: 'floor-plan-review', icon: 'plan', name: 'Floor Plan Review', text: "Detailed review of your home's floor plan.", modes: ['Video', 'Call'] },
    { id: 'renovation-guidance', icon: 'renovate', name: 'Renovation Guidance', text: 'Vastu guidance for home renovations or extensions.', modes: ['Video', 'Call'] },
    { id: 'site-visit', icon: 'visit', name: 'Site Visit', text: 'On-site Vastu assessment at your home.', modes: ['In-person'] },
    { id: 'follow-up-consultation', icon: 'follow', name: 'Follow-up Consultation', text: 'Clarify doubts and get continued guidance.', modes: ['Video', 'Call'] },
  ] satisfies VastuOffer[],
  workflow: {
    title: 'Your Vastu recommendations carry straight into Plan & Design.',
    text: 'Once your consultation is complete, your saved Vastu report—covering plot orientation, entrance, puja room, and kitchen placement—attaches directly to your MistriQ project so your architect and Plan & Design brief reuse it automatically.',
    steps: [
      { title: 'Share plot or floor plan', text: 'Upload your layout, dimensions, and road-facing direction or pull directly from Plan My Home.' },
      { title: 'Consult a verified Vastu specialist', text: 'Walk through room placements via video, phone call, or an in-person site visit.' },
      { title: 'Save report to your project', text: 'Approved recommendations flow directly into your Plan & Design brief and drawings.' },
    ],
  },
} as const;

export function hasVastuDesign(category: string, service: string): boolean {
  return category === vastuPage.category && service === vastuPage.service;
}

export const architecturePage = {
  title: 'Plan & Design',
  description: 'Shape a new home, renovation or extension with room references, an editable design brief and coordinated architecture and engineering.',
  spaces: ['Bedroom', 'Hall', 'Bathroom', 'Kitchen', 'Parking', 'Puja room', 'Dining', 'Guest room', 'Living room', 'House elevation', 'Outdoor space', 'Utility', 'Study'],
  bedrooms: [
    { id: 'oak', title: 'Warm oak retreat', subtitle: 'Timber headboard and warm neutrals', image: oak.url },
    { id: 'sage', title: 'Soft sage bedroom', subtitle: 'Muted greens and timber panelling', image: sage.url },
    { id: 'airy', title: 'Light and airy', subtitle: 'Arched detail and soft fabrics', image: airy.url },
    { id: 'walnut', title: 'Earthy walnut', subtitle: 'Deeper wood tones and layered lighting', image: walnut.url },
  ],
  roomImages: { Hall: living.url, Bathroom: bathroom.url, Kitchen: kitchen.url, Parking: parking.url, 'Puja room': puja.url, Dining: living.url, 'Living room': living.url, 'House elevation': elevation.url, 'Outdoor space': outdoor.url, Utility: utility.url },
  sampleBrief: "East-facing 30 × 50 ft plot with ground plus one floor. Plan for three bedrooms, a ground-floor guest room, one covered parking space and a separate puja room. Explore north-east puja and south-east kitchen placement with a qualified consultant. Use the oak bedroom references for joinery and colour. Confirm site dimensions and the guest room's bathroom access before finalising.",
  milestones: ['Draft brief', 'Input needed', 'In design', 'Under review (Architect / Engineer)', 'Ready or revision requested'],
  deliverables: [
    { title: '2D layout', icon: 'layout', text: 'Room layout views with circulation and indicative dimensions for the agreed floors.', gate: 'Architect reviews the layout' },
    { title: 'Electrical wiring diagram', icon: 'electrical', text: 'Electrical points, routing concept and agreed drawing scope.', gate: 'Qualified electrical review' },
    { title: 'Plumbing diagram', icon: 'plumbing', text: 'Fixture locations and water and drainage routing.', gate: 'Plumbing or engineering review' },
    { title: '3D design', icon: '3d', text: 'Visual model or views for the agreed spaces or exterior.', gate: 'Requires approved base layout & references' },
    { title: 'Interior design', icon: 'interior', text: 'Room concepts, finishes, furniture placement and lighting intent.', gate: 'Based on room scope & dimensions' },
    { title: 'Elevation design', icon: 'elevation', text: 'Facade concept, exterior material direction and views.', gate: 'Requires approved layout & orientation' },
  ],
} as const;

export function hasArchitectureDesign(category: string, service: string): boolean {
  return category === 'plan-design' && service === 'architecture-structural-engineering';
}

/** Stitch allows at most three references for each space. */
export function toggleRoomReference(selected: readonly string[], id: string): string[] {
  if (selected.includes(id)) return selected.filter((value) => value !== id);
  return selected.length < 3 ? [...selected, id] : [...selected];
}

export function toggleDesignDeliverable(selected: readonly string[], title: string): string[] {
  return selected.includes(title) ? selected.filter((value) => value !== title) : [...selected, title];
}

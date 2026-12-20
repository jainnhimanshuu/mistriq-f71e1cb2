import courtyard from '@/assets/vastu/vastu-courtyard.jpg.asset.json';
import compassPlan from '@/assets/vastu/vastu-compass-plan.jpg.asset.json';
import consultation from '@/assets/vastu/vastu-consultation.jpg.asset.json';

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

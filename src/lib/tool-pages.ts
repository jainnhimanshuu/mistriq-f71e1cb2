import { queryOptions } from '@tanstack/react-query';
import { getVastuWheel } from './tools.functions';

/** Design content for each tool page (Stitch headlines). `workspace` tools run here; the rest open on the original MistriQ site. */
export type ToolPage = {
  eyebrow: string;
  headline: string;
  intro: string;
  workspace: boolean;
  stepsTitle?: string;
  steps?: string[];
};
export const toolPages: Record<string, ToolPage> = {
  'home-build-calculator': {
    eyebrow: 'TOOLS',
    headline: 'Know where every rupee goes.',
    intro:
      'A planning estimate for an Indian home, built from material quantities, city-tier rates, finish quality, and the allowances you choose. It is guidance, not a contractor quote.',
    workspace: true,
  },
  'plywood-calculator': {
    eyebrow: 'TOOLS',
    headline: 'Know the sheets before the carpenter does.',
    intro:
      'Plywood, edge banding and laminate for wardrobes, kitchen cabinets and shelves, from their sizes. Planning quantities for buying, not a cutting plan.',
    workspace: true,
  },
  'vastu-colour-wheel': {
    eyebrow: 'FREE VASTU COLOUR WHEEL',
    headline: 'Colours for every direction of your home.',
    intro: 'Tap a direction to see the colours Vastu traditionally suggests there, as real paint shades you can buy.',
    workspace: true,
  },
  'floor-plan-generator': {
    eyebrow: 'TOOLS / FLOOR PLAN',
    headline: 'Lay out the floor before you build.',
    intro:
      'Tell us the plate, the facing, and the rooms on each floor. MistriQ draws a 2D sketch with walls, doors, windows, and the square footage of each room.',
    workspace: false,
    stepsTitle: 'Three steps',
    steps: ['Plot', 'Spaces', 'Review'],
  },
  'mep-planner': {
    eyebrow: 'TOOLS / POINT LAYOUT',
    headline: 'Electrical and plumbing',
    intro: 'Place fittings on the floor plan, set the height from finished floor, and draw conduit and pipe runs.',
    workspace: false,
    stepsTitle: 'Start from',
    steps: ['Sample apartment', 'Your floor plan', 'Import rooms'],
  },
  'material-calculator': {
    eyebrow: 'TOOLS / MATERIAL CALCULATOR',
    headline: 'Tile, marble, granite and Spatex.',
    intro:
      'Boxes, slabs, panels, adhesive, and grout from the rooms you measure. The quantities are a planning sheet for purchase, not a site measurement or a quote.',
    workspace: false,
    stepsTitle: 'Four steps',
    steps: ['Rooms', 'Sizes', 'Materials', 'Estimate'],
  },
  'color-visualizer': {
    eyebrow: 'TOOLS / COLOR & MATERIAL VISUALIZER',
    headline: 'Color & material visualizer',
    intro: 'Try laminates, paint and wood on a room before you buy.',
    workspace: false,
    stepsTitle: 'Rooms to try',
    steps: ['Bedroom', 'Kitchen', 'Living room', 'Office'],
  },
  'surface-visualizer': {
    eyebrow: 'TOOLS / SURFACE AND FINISH VISUALIZER',
    headline: 'Surface and finish visualizer',
    intro: 'Paint, wallpaper, tile and stone across a whole room. Planning areas, not a site measure.',
    workspace: false,
    stepsTitle: 'Rooms to try',
    steps: ['Hall', 'Kitchen', 'Bath', 'Bedroom', 'Dining', 'Patio'],
  },
};

export const vastuWheelQuery = queryOptions({
  queryKey: ['vastu-colour-wheel'],
  queryFn: () => getVastuWheel(),
  staleTime: 10 * 60 * 1000,
});

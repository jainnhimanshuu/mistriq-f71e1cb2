export const indianStates = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];

/** The first question of both planning flows; labels match the original MistriQ planner. */
export const intents = [
  { id: 'new', label: 'Build a new home', short: 'Build a new home', hint: 'A new house on a plot' },
  { id: 'renovate', label: 'Renovate / interior work', short: 'Renovate', hint: 'Work on a home you already have' },
  { id: 'add-floor', label: 'Add extra floor(s) to an existing building', short: 'Add a floor', hint: 'Build above an existing house' },
  { id: 'under-construction', label: 'Already under construction — need help', short: 'Already building', hint: 'Work on site has started' },
  { id: 'unsure', label: 'Not sure — describe in your own words', short: 'Not sure', hint: 'Describe it in your own words' },
] as const;
export type IntentId = (typeof intents)[number]['id'];

const intentPhrase: Record<IntentId, string> = {
  new: 'build a new home on a plot',
  renovate: 'renovate a home I already have',
  'add-floor': 'add a floor above an existing house',
  'under-construction': 'get help with a home that is already under construction',
  unsure: 'work out what my home needs',
};
/** What Mistri should explain for each kind of project, so a renovation is not answered like a new build. */
const intentAsk: Record<IntentId, string> = {
  new: 'Please explain the surveys, professional design and local approvals I need.',
  renovate: 'Please explain what to inspect in the existing home first, which trades I need and in what order, and whether any approval applies.',
  'add-floor': 'Please explain how the existing structure should be checked before adding load, and which approvals apply.',
  'under-construction': 'Please explain what to check on site at this stage and which records I should have.',
  unsure: 'Please help me work out what kind of project this is.',
};

export type QuickAnswers = { intent: IntentId; state: string; city: string; floors: string };
export function buildQuickPrompt(a: QuickAnswers) {
  return `I want to ${intentPhrase[a.intent]} in ${a.city.trim()}, ${a.state}. Floors: ${a.floors}. What are the first three steps I should take? ${intentAsk[a.intent]} Do not invent prices.`;
}

export type IntakeAnswers = {
  intent: IntentId;
  description: string;
  planName: string;
  state: string;
  city: string;
  pin: string;
  area: string;
  plotStatus: string;
  propertyType: string;
  workAreas: string[];
  floors: string;
  floorUses: string[];
  bedrooms: string;
  papers: string[];
  budget: string;
};
export const emptyIntake: IntakeAnswers = {
  intent: 'new', description: '', planName: '', state: 'Maharashtra', city: '', pin: '', area: '', plotStatus: '', propertyType: '', workAreas: [], floors: '', floorUses: [], bedrooms: '', papers: [], budget: '',
};
/** New builds are described by their plot; every other project by the home that already stands. */
export function usesPlot(intent: IntentId) {
  return intent === 'new';
}
export function floorLabels(floors: string): string[] {
  const names = ['Ground floor', 'First floor', 'Second floor', 'Third floor'];
  const count = floors === 'Ground only' ? 1 : floors === 'G+1' ? 2 : floors === 'G+2' ? 3 : floors === 'G+3' ? 4 : 0;
  return names.slice(0, count);
}
export function buildIntakePrompt(a: IntakeAnswers) {
  const parts: string[] = [`I want to ${intentPhrase[a.intent]} in ${a.city.trim()}, ${a.state}${a.pin ? ` (PIN ${a.pin})` : ''}.`];
  if (a.description.trim()) parts.push(`In my words: ${a.description.trim()}`);
  if (a.area) parts.push(usesPlot(a.intent) ? `My plot is ${a.area} sq ft.` : `The home is about ${a.area} sq ft built-up.`);
  if (usesPlot(a.intent) && a.plotStatus) parts.push(`Plot status: ${a.plotStatus}.`);
  if (!usesPlot(a.intent) && a.propertyType) parts.push(`It is a ${a.propertyType.toLowerCase()}.`);
  if (a.workAreas.length) parts.push(`Work I have in mind: ${a.workAreas.join(', ')}.`);
  if (a.floors) parts.push(`Floors: ${a.floors}.`);
  const uses = floorLabels(a.floors).flatMap((name, i) => (a.floorUses[i] ? [`${name}: ${a.floorUses[i]}`] : []));
  if (uses.length) parts.push(`Use of each floor — ${uses.join('; ')}.`);
  if (a.bedrooms) parts.push(`Bedrooms: ${a.bedrooms}.`);
  parts.push(a.papers.length ? `Papers I already have: ${a.papers.join(', ')}.` : 'I have no papers ready yet.');
  parts.push(a.budget.trim() ? `My budget is ${a.budget.trim()}.` : 'My budget is not decided.');
  parts.push(`What are the first three steps I should take? ${intentAsk[a.intent]} Do not invent prices or claim anything is structurally approved.`);
  return parts.join(' ');
}

/** Where an unfinished full plan is kept in the visitor's browser. */
export const INTAKE_DRAFT_KEY = 'mistriq-intake-draft';

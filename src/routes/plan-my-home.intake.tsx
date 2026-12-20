import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { z } from 'zod';
import { MistriAnswer } from '@/components/mistri-answer';
import { askMistri } from '@/lib/mistri.functions';
import { images, pageHead } from '@/lib/mistriq';
import {
  buildIntakePrompt,
  emptyIntake,
  floorLabels,
  indianStates,
  INTAKE_DRAFT_KEY,
  intents,
  usesPlot,
  type IntakeAnswers,
  type IntentId,
} from '@/lib/planning';

export const Route = createFileRoute('/plan-my-home/intake')({
  validateSearch: z.object({ intent: z.string().optional() }),
  head: () =>
    pageHead(
      'Plan my home, step by step — MistriQ',
      'Six short steps about your new build, renovation or extra floor: intent, location, home, floors, building and your next steps from Mistri.',
    ),
  component: Intake,
});

const steps = ['Intent', 'Location', 'Home', 'Floors', 'Building', 'Finish'];
const floorChoices = ['Ground only', 'G+1', 'G+2', 'G+3', 'Not sure'];
const floorUseChoices = ['Residential', 'Rental unit', 'Shop or office', 'Parking'];
const workChoices = ['Kitchen', 'Bathroom', 'Flooring', 'Painting', 'Electrical', 'Plumbing', 'Waterproofing', 'Woodwork', 'Whole home'];
const paperChoices = ['Plot survey', 'Site plan', 'Soil report', 'Floor plans', 'BOQ'];
const notes = [
  'Every great home begins with a conversation. The next question comes from your answers, not from a script.',
  'The city sets local practice and rates. A PIN code helps check which professionals cover your area.',
  'A rough size is enough for now. A site survey gives the measured figure later.',
  'Floors decide the structure and, in most towns, which approvals apply.',
  'How each floor is used changes the layout, parking and plumbing.',
  'Check your answers, then ask Mistri for the first three steps.',
];

function isIntent(value: unknown): value is IntentId {
  return intents.some((i) => i.id === value);
}
function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Intake() {
  const search = Route.useSearch();
  const [a, setA] = useState<IntakeAnswers>(emptyIntake);
  const [step, setStep] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [consent, setConsent] = useState(false);
  const [guestId, setGuestId] = useState('');
  const call = useServerFn(askMistri);
  const mutation = useMutation({ mutationFn: call });

  useEffect(() => {
    setGuestId(crypto.randomUUID());
    let next = emptyIntake;
    try {
      const draft: unknown = JSON.parse(localStorage.getItem(INTAKE_DRAFT_KEY) ?? 'null');
      if (draft && typeof draft === 'object') next = { ...emptyIntake, ...(draft as Partial<IntakeAnswers>) };
      if (!isIntent(next.intent)) next = { ...next, intent: 'new' };
    } catch {
      /* start fresh */
    }
    if (isIntent(search.intent)) next = { ...next, intent: search.intent };
    setA(next);
    setLoaded(true);
  }, [search.intent]);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(INTAKE_DRAFT_KEY, JSON.stringify(a));
    } catch {
      /* private browsing: the plan lives only in this tab */
    }
  }, [a, loaded]);

  const set = (patch: Partial<IntakeAnswers>) => {
    setSaved(false);
    setA((prev) => ({ ...prev, ...patch }));
  };
  const plot = usesPlot(a.intent);
  const floorNames = floorLabels(a.floors);
  const pinOk = a.pin === '' || /^\d{6}$/.test(a.pin);
  const canNext =
    step === 0 ? a.intent !== 'unsure' || a.description.trim().length > 0 : step === 1 ? a.city.trim() !== '' && a.state !== '' && pinOk : true;
  const intentLabel = intents.find((i) => i.id === a.intent)?.short ?? '';

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 5) {
      if (canNext) setStep(step + 1);
      return;
    }
    if (!guestId || !consent || mutation.isPending) return;
    mutation.mutate({ data: { guestId, history: [], message: buildIntakePrompt(a) } });
  }

  return (
    <main className="wrap inner-page wz-page">
      <ol className="wz-steps" aria-label="Steps">
        {steps.map((name, i) => (
          <li key={name} className={i === step ? 'on' : i < step ? 'done' : ''}>
            <button type="button" disabled={i > step} aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}>
              <span>{i < step ? <Check size={13} /> : i + 1}</span>
              {name}
            </button>
          </li>
        ))}
      </ol>
      <ul className="wz-pills" aria-label="Your plan so far">
        <li>{intentLabel}</li>
        {a.city.trim() ? <li>{a.city.trim()}</li> : null}
        {floorNames.map((name, i) => (
          <li key={name}>
            {name}
            {a.floorUses[i] ? ` · ${a.floorUses[i]?.toLowerCase()}` : ''}
          </li>
        ))}
      </ul>

      <form className="wz-grid" onSubmit={submit}>
        <section className="wz-card" aria-labelledby="wz-question">
          {step === 0 ? (
            <>
              <span className="wz-badge">Required</span>
              <h1 id="wz-question">What are you planning?</h1>
              <p>Choose the closest match. You can change this later.</p>
              <div className="wz-options" role="radiogroup" aria-label="What are you planning?">
                {intents.map((i) => (
                  <button key={i.id} type="button" role="radio" aria-checked={a.intent === i.id} onClick={() => set({ intent: i.id })}>
                    <i aria-hidden="true" />
                    {i.label}
                  </button>
                ))}
              </div>
              {a.intent === 'unsure' ? (
                <label className="wz-wide">
                  Describe it in your own words
                  <textarea rows={3} maxLength={600} value={a.description} onChange={(e) => set({ description: e.target.value })} />
                </label>
              ) : null}
            </>
          ) : null}

          {step === 1 ? (
            <>
              <span className="wz-badge">Required</span>
              <h1 id="wz-question">Where is the home?</h1>
              <p>City is enough. We use it for local practice, not as a legal address.</p>
              <div className="wz-fields">
                <label>
                  Plan name <small>(optional)</small>
                  <input value={a.planName} maxLength={60} placeholder="e.g. Nashik home" onChange={(e) => set({ planName: e.target.value })} />
                </label>
                <label>
                  State
                  <select value={a.state} onChange={(e) => set({ state: e.target.value })}>
                    {indianStates.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  City / town
                  <input value={a.city} maxLength={80} autoComplete="address-level2" placeholder="e.g. Nashik" onChange={(e) => set({ city: e.target.value })} />
                </label>
                <label>
                  PIN code <small>(optional)</small>
                  <input
                    value={a.pin}
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="6 digits"
                    aria-invalid={!pinOk}
                    onChange={(e) => set({ pin: e.target.value.replace(/\D/g, '') })}
                  />
                  {!pinOk ? <em>A PIN code has 6 digits.</em> : null}
                </label>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <span className="wz-badge wz-optional">Skip if unsure</span>
              <h1 id="wz-question">{plot ? 'Tell us about the plot' : 'Tell us about the home you have'}</h1>
              <p>{plot ? 'A rough size and where you are with the purchase.' : 'A rough size, the kind of property, and the work you have in mind.'}</p>
              <div className="wz-fields">
                <label>
                  {plot ? 'Plot area' : 'Built-up area'} <small>(sq ft)</small>
                  <input type="number" inputMode="numeric" min={50} max={1000000} value={a.area} placeholder={plot ? 'e.g. 1500' : 'e.g. 900'} onChange={(e) => set({ area: e.target.value })} />
                </label>
              </div>
              {plot ? (
                <Choice legend="Plot status" options={['I own the plot', 'Buying it now', 'Still looking']} value={a.plotStatus} onPick={(v) => set({ plotStatus: v })} />
              ) : (
                <Choice legend="Kind of property" options={['Independent house', 'Flat or apartment', 'Row house or villa']} value={a.propertyType} onPick={(v) => set({ propertyType: v })} />
              )}
              {a.intent === 'renovate' || a.intent === 'unsure' ? (
                <fieldset className="wz-choice">
                  <legend>What needs work? Pick any.</legend>
                  <div>
                    {workChoices.map((w) => (
                      <button key={w} type="button" aria-pressed={a.workAreas.includes(w)} onClick={() => set({ workAreas: toggle(a.workAreas, w) })}>
                        {w}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
            </>
          ) : null}

          {step === 3 ? (
            <>
              <span className="wz-badge wz-optional">Skip if unsure</span>
              <h1 id="wz-question">
                {plot ? 'How many floors do you want?' : a.intent === 'add-floor' ? 'How many floors after the work?' : 'How many floors does the home have?'}
              </h1>
              <p>G+1 means a ground floor and one floor above it.</p>
              <Choice legend="Floors" options={floorChoices} value={a.floors} onPick={(v) => set({ floors: v, floorUses: [] })} />
            </>
          ) : null}

          {step === 4 ? (
            <>
              <span className="wz-badge wz-optional">Skip if unsure</span>
              <h1 id="wz-question">How will each floor be used?</h1>
              <p>This shapes the layout, parking and plumbing.</p>
              {floorNames.length === 0 ? <p className="wz-hint">Choose the number of floors in step 4 to set a use for each one.</p> : null}
              {floorNames.map((name, i) => (
                <Choice
                  key={name}
                  legend={name}
                  options={floorUseChoices}
                  value={a.floorUses[i] ?? ''}
                  onPick={(v) => set({ floorUses: floorNames.map((_, k) => (k === i ? v : (a.floorUses[k] ?? ''))) })}
                />
              ))}
              <Choice legend="Bedrooms in all" options={['1', '2', '3', '4', '5+']} value={a.bedrooms} onPick={(v) => set({ bedrooms: v })} />
            </>
          ) : null}

          {step === 5 ? (
            <>
              <h1 id="wz-question">Check and get your next steps</h1>
              <dl className="wz-summary">
                <div>
                  <dt>Planning</dt>
                  <dd>{intents.find((i) => i.id === a.intent)?.label}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    {a.city.trim()}, {a.state}
                    {a.pin ? ` · ${a.pin}` : ''}
                  </dd>
                </div>
                <div>
                  <dt>{plot ? 'Plot' : 'Home'}</dt>
                  <dd>{[a.area ? `${a.area} sq ft` : '', plot ? a.plotStatus : a.propertyType, a.workAreas.join(', ')].filter(Boolean).join(' · ') || 'Not answered'}</dd>
                </div>
                <div>
                  <dt>Floors</dt>
                  <dd>{[a.floors, a.bedrooms ? `${a.bedrooms} bedrooms` : ''].filter(Boolean).join(' · ') || 'Not answered'}</dd>
                </div>
              </dl>
              <fieldset className="wz-choice">
                <legend>Papers you already have</legend>
                <div>
                  {paperChoices.map((p) => (
                    <button key={p} type="button" aria-pressed={a.papers.includes(p)} onClick={() => set({ papers: toggle(a.papers, p) })}>
                      {p}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="wz-wide">
                Budget <small>(optional)</small>
                <input value={a.budget} maxLength={100} placeholder="e.g. ₹8–10 lakh, or not decided yet" onChange={(e) => set({ budget: e.target.value })} />
              </label>
              <label className="consent">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                <span>Send these answers to MistriQ for planning guidance.</span>
              </label>
              {mutation.isError ? (
                <div className="api-error" role="alert">
                  Mistri couldn’t be reached. Your answers are still here; please try again.
                </div>
              ) : null}
              {mutation.data ? (
                <div className="planning-result">
                  <MistriAnswer result={mutation.data} />
                  <div className="wz-save">
                    <div>
                      <strong>Keep this plan</strong>
                      <span>Create a MistriQ account to save it with your bookings and orders.</span>
                    </div>
                    <Link className="button dark small" to="/login" search={{ mode: 'register', intent: 'save_plan' }}>
                      Save your home plan <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ) : null}
            </>
          ) : null}
        </section>

        <aside className="wz-side" aria-label="Context">
          <h2>Context</h2>
          <img src={images.blueprint} alt="" width={900} height={700} />
          <p>{notes[step]}</p>
          <button type="submit" className="button dark" disabled={step === 5 ? !guestId || !consent || mutation.isPending : !canNext}>
            {step === 5 ? (
              mutation.isPending ? (
                <>
                  <LoaderCircle className="spin" size={16} /> Preparing your guidance…
                </>
              ) : (
                <>
                  Get my next steps <ArrowRight size={15} />
                </>
              )
            ) : (
              <>
                Next <ArrowRight size={15} />
              </>
            )}
          </button>
          <button type="button" className="button outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft size={15} /> Back
          </button>
          <button type="button" className="wz-later" onClick={() => setSaved(true)}>
            Save and continue later
          </button>
          <p className="wz-saved" role="status">
            {saved ? 'Saved on this device. Come back to this page to carry on.' : ''}
          </p>
        </aside>
      </form>
    </main>
  );
}

function Choice({ legend, options, value, onPick }: { legend: string; options: string[]; value: string; onPick: (value: string) => void }) {
  return (
    <fieldset className="wz-choice">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(value === o ? '' : o)}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

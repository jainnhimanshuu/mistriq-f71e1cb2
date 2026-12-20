import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { pageHead } from '@/lib/mistriq';
import { buildQuickPrompt, indianStates, intents, type IntentId } from '@/lib/planning';

export const Route = createFileRoute('/plan-my-home/quick')({
  head: () =>
    pageHead('Three quick questions — Plan my home | MistriQ', 'Three answers are enough to open a chat with Mistri about the home you are building or renovating.'),
  component: QuickPlan,
});

const questions = ['What are you planning?', 'Where is the home?', 'One last thing'];
const floorChoices = ['Ground floor only', 'Ground + 1', 'Ground + 2', 'Not sure yet'];

function QuickPlan() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState<IntentId | ''>('');
  const [state, setState] = useState('Maharashtra');
  const [city, setCity] = useState('');
  const [floors, setFloors] = useState('');
  const ready = step === 0 ? intent !== '' : step === 1 ? state !== '' && city.trim() !== '' : floors !== '';

  function next() {
    if (!ready || intent === '') return;
    if (step < 2) setStep(step + 1);
    else void navigate({ to: '/mistri', search: { q: buildQuickPrompt({ intent, state, city, floors }) } });
  }
  return (
    <main className="wrap inner-page quick-page">
      <form
        className="quick-card"
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <ol className="quick-progress" aria-label="Progress">
          {questions.map((q, i) => (
            <li key={q} className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
              <span>{i < step ? <Check size={12} /> : i + 1}</span>
              {q}
            </li>
          ))}
        </ol>
        <div className="small-label">QUESTION {step + 1} OF 3</div>
        <h1>{questions[step]}</h1>
        {step === 0 ? (
          <>
            <p>Three answers are enough to open a chat. Rooms, budget and documents can wait.</p>
            <div className="quick-options" role="group" aria-label="What are you planning?">
              {intents.slice(0, 4).map((i) => (
                <button key={i.id} type="button" aria-pressed={intent === i.id} onClick={() => setIntent(i.id)}>
                  <strong>{i.short}</strong>
                  <span>{i.hint}</span>
                </button>
              ))}
            </div>
          </>
        ) : null}
        {step === 1 ? (
          <>
            <p>City is enough. We use it for local practice, not as a legal address.</p>
            <div className="wz-fields">
              <label>
                State
                <select value={state} onChange={(e) => setState(e.target.value)}>
                  {indianStates.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                City or town
                <input value={city} maxLength={80} autoComplete="address-level2" placeholder="e.g. Nashik" onChange={(e) => setCity(e.target.value)} />
              </label>
            </div>
          </>
        ) : null}
        {step === 2 ? (
          <>
            <p>{intent === 'new' ? 'How many floors do you want to build?' : 'How many floors does the home have?'}</p>
            <div className="quick-options" role="group" aria-label="Floors">
              {floorChoices.map((f) => (
                <button key={f} type="button" aria-pressed={floors === f} onClick={() => setFloors(f)}>
                  <strong>{f}</strong>
                </button>
              ))}
            </div>
          </>
        ) : null}
        <div className="quick-foot">
          <Link to="/plan-my-home/intake">I have documents — use the full plan</Link>
          <div>
            <button type="button" className="button outline small" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </button>
            <button type="submit" className="button dark small" disabled={!ready}>
              {step === 2 ? 'Open the chat' : 'Next'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}

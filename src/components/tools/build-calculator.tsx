import { Link } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, LoaderCircle } from 'lucide-react';
import { MISTRIQ_SHOP } from '@/lib/mistriq';
import { estimateHomeBuild } from '@/lib/tools.functions';
import { buildEstimateInput, formatLakh, formatQty, formatRupees } from '@/lib/tools';

const cities = ['Nashik', 'Pune', 'Mumbai', 'Thane', 'Nagpur', 'Aurangabad', 'Kolhapur', 'Solapur'];
const finishes = [
  ['basic', 'Essential'],
  ['medium', 'Standard'],
  ['premium', 'Premium'],
] as const;
const allowances = [
  ['contingency', 'Contingency', 20],
  ['fees', 'Architect and engineering', 15],
  ['escalation', 'Expected price rise', 15],
] as const;
const startAllowances = { contingency: 0, fees: 0, escalation: 0 };

export function BuildCalculator() {
  const [city, setCity] = useState('Nashik');
  const [area, setArea] = useState('1200');
  const [areaType, setAreaType] = useState<'built' | 'carpet'>('built');
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [quality, setQuality] = useState<(typeof finishes)[number][0]>('medium');
  const [extra, setExtra] = useState(startAllowances);
  const call = useServerFn(estimateHomeBuild);
  const { mutate, data, isPending, isError } = useMutation({ mutationFn: call });

  const parsed = buildEstimateInput.safeParse({
    city,
    area: Number(area),
    areaType,
    areaUnit,
    quality,
    contingencyPct: extra.contingency,
    feesPct: extra.fees,
    escalationPct: extra.escalation,
  });
  const key = parsed.success ? JSON.stringify(parsed.data) : '';
  useEffect(() => {
    if (!key) return;
    const timer = setTimeout(() => mutate({ data: buildEstimateInput.parse(JSON.parse(key)) }), 400);
    return () => clearTimeout(timer);
  }, [key, mutate]);

  const result = data?.ok ? data : null;
  const failed = isError || (data && !data.ok);
  return (
    <div className="tw-grid">
      <section className="tw-panel" aria-labelledby="bc-inputs">
        <div className="tw-panel-head">
          <span className="tw-num">01</span>
          <div>
            <h2 id="bc-inputs">Your project</h2>
            <p>Adjust any input. Results update as you type.</p>
          </div>
        </div>
        <label className="tw-field">
          City
          <input list="bc-cities" value={city} maxLength={80} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Nashik" />
          <datalist id="bc-cities">
            {cities.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <small>Your city sets the local labour and material rate tier.</small>
        </label>
        <div className="tw-row">
          <fieldset className="tw-seg">
            <legend>Area type</legend>
            <div>
              {(
                [
                  ['built', 'Built-up area'],
                  ['carpet', 'Carpet area'],
                ] as const
              ).map(([v, label]) => (
                <button key={v} type="button" aria-pressed={areaType === v} onClick={() => setAreaType(v)}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="tw-seg">
            <legend>Area unit</legend>
            <div>
              {(
                [
                  ['sqft', 'sq ft'],
                  ['sqm', 'sq m'],
                ] as const
              ).map(([v, label]) => (
                <button key={v} type="button" aria-pressed={areaUnit === v} onClick={() => setAreaUnit(v)}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <label className="tw-field">
          Area ({areaUnit === 'sqft' ? 'sq ft' : 'sq m'})
          <input type="number" inputMode="decimal" min={1} value={area} onChange={(e) => setArea(e.target.value)} />
        </label>
        <fieldset className="tw-cards">
          <legend>Finish quality</legend>
          <div>
            {finishes.map(([v, label]) => (
              <button key={v} type="button" aria-pressed={quality === v} onClick={() => setQuality(v)}>
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <details className="tw-more">
          <summary>
            Project allowances <span>Refine accuracy</span>
          </summary>
          {allowances.map(([id, label, max]) => (
            <label className="tw-slider" key={id}>
              <span>
                {label} <strong>{extra[id]}%</strong>
              </span>
              <input
                type="range"
                min={0}
                max={max}
                step={1}
                value={extra[id]}
                onChange={(e) => setExtra((prev) => ({ ...prev, [id]: Number(e.target.value) }))}
              />
            </label>
          ))}
          <button type="button" className="tw-reset" onClick={() => setExtra(startAllowances)}>
            Reset assumptions
          </button>
        </details>
        <p className="tw-note">
          This estimates building new. Renovating or adding a floor?{' '}
          <Link to="/mistri" search={{ q: 'I am renovating my home. How do I estimate the cost?' }}>
            Ask Mistri
          </Link>{' '}
          how to budget for it.
        </p>
      </section>

      <section className="tw-panel tw-out" aria-labelledby="bc-result" aria-live="polite" aria-busy={isPending}>
        <div className="small-label" id="bc-result">
          WORKING BUDGET {isPending ? <LoaderCircle className="spin" size={12} aria-label="Updating" /> : null}
        </div>
        {result ? (
          <>
            <p className="tw-total" data-testid="build-total">
              {formatLakh(result.total)}
            </p>
            <p className="tw-range">
              Expected range {formatLakh(result.low)} to {formatLakh(result.high)}
            </p>
            <dl className="tw-facts">
              <div>
                <dt>Cost per built-up sq ft</dt>
                <dd>{formatRupees(result.perSqft)}</dd>
              </div>
              <div>
                <dt>Built-up area used</dt>
                <dd>{formatQty(result.builtUpSqft)} sq ft</dd>
              </div>
              <div>
                <dt>Location adjustment</dt>
                <dd>{result.tierLabel || '—'}</dd>
              </div>
            </dl>
            <h3>Cost composition</h3>
            <ul className="tw-bars">
              {result.composition
                .filter((c) => c.value > 0)
                .map((c) => (
                  <li key={c.key}>
                    <span>
                      {c.name} <strong>{formatLakh(c.value)}</strong>
                    </span>
                    <i style={{ width: `${Math.max(2, (c.value / result.total) * 100)}%` }} />
                  </li>
                ))}
            </ul>
            <h3>Material quantities</h3>
            <div className="tw-table">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Rate</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((r) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td>
                        {formatQty(r.qty)} {r.unit}
                      </td>
                      <td>{formatRupees(r.rate)}</td>
                      <td>{formatRupees(r.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tw-small">
              Worked out by the MistriQ calculator{result.asOf ? ` from rates as of ${result.asOf}` : ''}. A planning estimate, not a
              contractor quote.
            </p>
            <div className="tw-actions">
              <a className="button dark small" href={`${MISTRIQ_SHOP}/marketplace/rfq`}>
                Request firm material quote <ArrowUpRight size={14} />
              </a>
              <Link
                className="button outline small"
                to="/services/$category/$service"
                params={{ category: 'plan-design', service: 'architecture-structural-engineering' }}
              >
                Book an architect <ArrowRight size={14} />
              </Link>
            </div>
          </>
        ) : failed ? (
          <p className="api-error" role="alert">
            {data && !data.ok ? data.message : 'The calculator could not be reached. Please try again in a moment.'}
          </p>
        ) : (
          <p className="tw-empty">{parsed.success ? 'Working out your estimate…' : 'Enter a city and an area to see the estimate.'}</p>
        )}
      </section>
    </div>
  );
}

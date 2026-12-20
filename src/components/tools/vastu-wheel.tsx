import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { vastuWheelQuery } from '@/lib/tool-pages';
import { directionNames, formatRupees } from '@/lib/tools';

const compass = ['NW', 'N', 'NE', 'W', 'C', 'E', 'SW', 'S', 'SE'];

export function VastuWheel() {
  const { data } = useSuspenseQuery(vastuWheelQuery);
  const [chosen, setChosen] = useState('N');
  if (!data.ok)
    return (
      <p className="api-error" role="alert">
        {data.message}
      </p>
    );
  const current = data.directions.find((d) => d.direction === chosen) ?? data.directions[0];
  return (
    <div className="tw-grid tw-wheel">
      <section className="tw-panel" aria-label="Choose a direction">
        <div className="vw-compass" role="group" aria-label="Direction of your home">
          {compass.map((code) => {
            const d = data.directions.find((x) => x.direction === code);
            return (
              <button
                key={code}
                type="button"
                disabled={!d}
                aria-pressed={chosen === code}
                aria-label={directionNames[code] ?? code}
                onClick={() => setChosen(code)}
              >
                <span className="vw-dots" aria-hidden="true">
                  {d?.shades.slice(0, 4).map((s) => <i key={s.code} style={{ background: s.hex }} />)}
                </span>
                {code === 'C' ? 'Centre' : code}
              </button>
            );
          })}
        </div>
        <p className="tw-small">North is at the top. Stand at the centre of your home with a compass to find each direction.</p>
      </section>
      <section className="tw-panel tw-out" aria-live="polite">
        {current ? (
          <>
            <div className="small-label">{(directionNames[current.direction] ?? current.direction).toUpperCase()}</div>
            <p className="vw-guidance">{current.guidance}</p>
            <ul className="vw-shades">
              {current.shades.map((s) => (
                <li key={s.code}>
                  <i style={{ background: s.hex }} aria-hidden="true" />
                  <strong>{s.name}</strong>
                  <span>
                    {s.code}
                    {s.price1l ? ` · ${formatRupees(s.price1l)} per litre` : ''}
                  </span>
                </li>
              ))}
            </ul>
            <p className="tw-small">
              Traditional guidance, not a rule{data.reviewed ? '' : '; these suggestions are awaiting review by a Vastu consultant'}. Shade
              names and prices are for Asian Paints Royale Luxury Emulsion. Screen colours differ from painted walls.
            </p>
            <div className="tw-actions">
              <Link className="button dark small" to="/services/$category/$service" params={{ category: 'plan-design', service: 'vastu' }}>
                Book a Vastu consultation <ArrowRight size={14} />
              </Link>
              <Link className="button outline small" to="/marketplace/category/$slug" params={{ slug: 'paint' }}>
                See paint <ArrowRight size={14} />
              </Link>
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}

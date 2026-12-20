import { Link } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, LoaderCircle, Plus, Trash2 } from 'lucide-react';
import { MISTRIQ_SITE } from '@/lib/mistriq';
import { plywoodQuantity } from '@/lib/tools.functions';
import { plywoodInput, plywoodKinds, type PlywoodUnit } from '@/lib/tools';

type Row = { id: number; kind: PlywoodUnit['kind']; quantity: string; width: string; height: string; depth: string; shelves: string; shutters: string; backPanel: boolean };
const starter = (id: number, unit: 'mm' | 'ft'): Row => ({
  id,
  kind: 'wardrobe',
  quantity: '1',
  width: unit === 'mm' ? '1800' : '6',
  height: unit === 'mm' ? '2100' : '7',
  depth: unit === 'mm' ? '600' : '2',
  shelves: '4',
  shutters: '3',
  backPanel: true,
});
const sizes = ['width', 'height', 'depth'] as const;

export function PlywoodCalculator() {
  const [unit, setUnit] = useState<'mm' | 'ft'>('mm');
  const [rows, setRows] = useState<Row[]>([starter(1, 'mm')]);
  const [carcass, setCarcass] = useState<16 | 18 | 19>(18);
  const [back, setBack] = useState<6 | 8 | 9>(6);
  const [wastage, setWastage] = useState(15);
  const call = useServerFn(plywoodQuantity);
  const { mutate, data, isPending, isError } = useMutation({ mutationFn: call });

  const parsed = plywoodInput.safeParse({
    units: rows.map((r) => ({
      kind: r.kind,
      quantity: Number(r.quantity),
      width: Number(r.width),
      height: Number(r.height),
      depth: Number(r.depth),
      shelves: Number(r.shelves),
      shutters: Number(r.shutters),
      backPanel: r.backPanel,
    })),
    unit,
    carcassMm: carcass,
    backMm: back,
    wastagePct: wastage,
  });
  const key = parsed.success ? JSON.stringify(parsed.data) : '';
  useEffect(() => {
    if (!key) return;
    const timer = setTimeout(() => mutate({ data: plywoodInput.parse(JSON.parse(key)) }), 400);
    return () => clearTimeout(timer);
  }, [key, mutate]);

  function update(id: number, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function switchUnit(next: 'mm' | 'ft') {
    if (next === unit) return;
    setUnit(next);
    setRows((prev) => prev.map((r) => ({ ...r, ...Object.fromEntries(sizes.map((s) => [s, starter(r.id, next)[s]])) })));
  }
  const result = data?.ok ? data : null;
  const failed = isError || (data && !data.ok);
  return (
    <div className="tw-grid">
      <section className="tw-panel" aria-labelledby="pc-inputs">
        <div className="tw-panel-head">
          <span className="tw-num">01</span>
          <div>
            <h2 id="pc-inputs">Your furniture</h2>
            <p>Add each wardrobe or cabinet. Results update as you type.</p>
          </div>
        </div>
        <fieldset className="tw-seg">
          <legend>Measure in</legend>
          <div>
            {(
              [
                ['mm', 'Millimetres'],
                ['ft', 'Feet'],
              ] as const
            ).map(([v, label]) => (
              <button key={v} type="button" aria-pressed={unit === v} onClick={() => switchUnit(v)}>
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        {rows.map((r, index) => (
          <fieldset className="tw-unit" key={r.id}>
            <legend>
              Unit {index + 1}
              {rows.length > 1 ? (
                <button type="button" aria-label={`Remove unit ${index + 1}`} onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}>
                  <Trash2 size={14} />
                </button>
              ) : null}
            </legend>
            <div className="tw-kinds">
              {plywoodKinds.map(([v, label]) => (
                <button key={v} type="button" aria-pressed={r.kind === v} onClick={() => update(r.id, { kind: v })}>
                  {label}
                </button>
              ))}
            </div>
            <div className="tw-three">
              {sizes.map((s) => (
                <label className="tw-field" key={s}>
                  {s[0]?.toUpperCase()}
                  {s.slice(1)} ({unit})
                  <input type="number" inputMode="decimal" min={0} step="any" value={r[s]} onChange={(e) => update(r.id, { [s]: e.target.value })} />
                </label>
              ))}
            </div>
            <div className="tw-three">
              <label className="tw-field">
                Shelves
                <input type="number" inputMode="numeric" min={0} value={r.shelves} onChange={(e) => update(r.id, { shelves: e.target.value })} />
              </label>
              <label className="tw-field">
                Shutters (doors)
                <input type="number" inputMode="numeric" min={0} value={r.shutters} onChange={(e) => update(r.id, { shutters: e.target.value })} />
              </label>
              <label className="tw-field">
                How many
                <input type="number" inputMode="numeric" min={1} value={r.quantity} onChange={(e) => update(r.id, { quantity: e.target.value })} />
              </label>
            </div>
            <label className="tw-check">
              <input type="checkbox" checked={r.backPanel} onChange={(e) => update(r.id, { backPanel: e.target.checked })} /> Back panel
            </label>
          </fieldset>
        ))}
        <button
          type="button"
          className="button outline small tw-add"
          disabled={rows.length >= 20}
          onClick={() => setRows((prev) => [...prev, starter(Math.max(...prev.map((r) => r.id)) + 1, unit)])}
        >
          <Plus size={14} /> Add another
        </button>

        <div className="tw-panel-head tw-second">
          <span className="tw-num">02</span>
          <div>
            <h2>Board</h2>
          </div>
        </div>
        <div className="tw-row">
          <fieldset className="tw-seg">
            <legend>Cabinet and shutter boards</legend>
            <div>
              {([16, 18, 19] as const).map((v) => (
                <button key={v} type="button" aria-pressed={carcass === v} onClick={() => setCarcass(v)}>
                  {v} mm
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="tw-seg">
            <legend>Back panel</legend>
            <div>
              {([6, 8, 9] as const).map((v) => (
                <button key={v} type="button" aria-pressed={back === v} onClick={() => setBack(v)}>
                  {v} mm
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <label className="tw-slider">
          <span>
            Extra for cutting <strong>{wastage}%</strong>
          </span>
          <input type="range" min={0} max={50} step={1} value={wastage} onChange={(e) => setWastage(Number(e.target.value))} />
        </label>
      </section>

      <section className="tw-panel tw-out" aria-labelledby="pc-result" aria-live="polite" aria-busy={isPending}>
        <div className="small-label" id="pc-result">
          YOU NEED {isPending ? <LoaderCircle className="spin" size={12} aria-label="Updating" /> : null}
        </div>
        {result ? (
          <>
            <p className="tw-total" data-testid="plywood-total">
              {result.totalSheets} {result.totalSheets === 1 ? 'sheet' : 'sheets'} of plywood
            </p>
            <p className="tw-range">
              8 × 4 ft sheets ({result.sheet.lengthMm} × {result.sheet.widthMm} mm)
            </p>
            <dl className="tw-facts tw-facts-list">
              {result.plywood.map((p) => (
                <div key={p.thicknessMm}>
                  <dt>
                    {p.thicknessMm} mm · {p.areaSqm} sq m
                  </dt>
                  <dd>
                    {p.sheets} {p.sheets === 1 ? 'sheet' : 'sheets'}
                  </dd>
                </div>
              ))}
              <div>
                <dt>Edge banding</dt>
                <dd>{result.edgeBandingM} m</dd>
              </div>
              <div>
                <dt>Outer laminate</dt>
                <dd>{result.outerSheets} sheets</dd>
              </div>
              <div>
                <dt>Inner liner laminate</dt>
                <dd>{result.linerSheets} sheets</dd>
              </div>
            </dl>
            <p className="tw-small">
              Planning quantities only. Your carpenter's cutting plan decides the final count.
              {result.engineVersion ? ` Plywood engine v${result.engineVersion}.` : ''}
            </p>
            <div className="tw-actions">
              <Link className="button dark small" to="/marketplace/category/$slug" params={{ slug: 'plywood-laminates' }}>
                See plywood & laminates <ArrowRight size={14} />
              </Link>
              <a className="button outline small" href={`${MISTRIQ_SITE}/tools/plywood-calculator`}>
                Save on MistriQ <ArrowUpRight size={14} />
              </a>
            </div>
          </>
        ) : failed ? (
          <p className="api-error" role="alert">
            {data && !data.ok ? data.message : 'The calculator could not be reached. Please try again in a moment.'}
          </p>
        ) : (
          <p className="tw-empty">{parsed.success ? 'Counting sheets…' : 'Enter a size for every unit to see the sheets you need.'}</p>
        )}
      </section>
    </div>
  );
}

import { Link } from '@tanstack/react-router';
import { useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getService } from '@/lib/catalogue';

type Stage = { name: string; detail: string; services: [category: string, slug: string][] };

export const buildStages: Stage[] = [
  { name: 'Imagine', detail: 'Turn your ideas into a clear brief. Tell Mistri what you have in mind.', services: [['plan-design', 'vastu']] },
  { name: 'Plan', detail: 'Get your site surveyed, soil tested and home designed before construction.', services: [['plan-design', 'site-survey'], ['plan-design', 'soil-testing'], ['plan-design', 'architecture-structural-engineering']] },
  { name: 'Prepare', detail: 'Get approvals and documentation in place before work begins.', services: [['approvals-documentation', 'building-approvals'], ['approvals-documentation', 'plan-documentation'], ['approvals-documentation', 'bank-documentation']] },
  { name: 'Execute', detail: 'Prepare your site and find the right workforce for the work ahead.', services: [['site-groundwork', 'site-preparation'], ['site-groundwork', 'jcb-excavation'], ['workforce-contractors', 'mason']] },
  { name: 'Structure', detail: 'Book independent structural checks at the important milestones.', services: [['build-supervise', 'structural-supervision'], ['build-supervise', 'waterproofing']] },
  { name: 'Assured', detail: 'Keep scope in writing and arrange inspections to verify site progress.', services: [['build-supervise', 'site-inspection'], ['build-supervise', 'plumbing'], ['build-supervise', 'electrical']] },
  { name: 'Finish', detail: 'Bring your home together with finishes, fittings and quality checks.', services: [['build-supervise', 'flooring'], ['build-supervise', 'painting'], ['workforce-contractors', 'carpenter']] },
  { name: 'Handover', detail: 'Review the completed work and prepare for a confident move-in.', services: [['build-supervise', 'final-quality-inspection'], ['home-care', 'post-construction-maintenance']] },
];

const two = (n: number) => String(n).padStart(2, '0');
const P = { pathLength: 1 };
const footings = [150, 210, 290, 370];
const checks = [120, 200, 280];
const glass: [number, number, number, number][] = [[226, 222, 48, 38], [306, 222, 48, 38], [226, 142, 48, 38], [306, 140, 48, 60], [172, 108, 16, 72]];

function Drawing({ stage, name }: { stage: number; name: string }) {
  const layer = (i: number) => `bl ${stage >= i ? 'on' : ''} ${stage === i ? 'now' : ''}`;
  return (
    <svg className="bj-svg" data-stage={stage} viewBox="0 0 520 380" role="img" aria-label={`Drawing of a home at the ${name} stage`}>
      <g className={layer(0)}>
        <line {...P} x1="30" y1="280" x2="505" y2="280" />
        <path {...P} d="M70 280V260h11l-3 4 3 4H70" />
        <path {...P} d="M488 280V260h11l-3 4 3 4h-11" />
        <path className={`fade ${stage >= 4 ? 'gone' : ''}`} d="M150 280V90H210V120H370V280" strokeDasharray="5 6" />
        <text className="fade" x="30" y="298">YOUR PLOT</text>
      </g>
      <g className={layer(1)}>
        <path {...P} d="M150 324H370M150 318v12M370 318v12" />
        <text className="fade" x="260" y="342" textAnchor="middle">30 FT</text>
        <path {...P} d="M430 120V280M424 120h12M424 280h12" />
        <text className="fade" x="440" y="204">G+1</text>
        <path className="fade" d="M110 280V328" strokeDasharray="3 4" />
        <circle {...P} cx="110" cy="334" r="5" />
        <text className="fade" x="110" y="354" textAnchor="middle">SOIL</text>
      </g>
      <g className={layer(2)} transform="rotate(-12 86 96)">
        <circle {...P} cx="86" cy="96" r="30" />
        <circle {...P} cx="86" cy="96" r="24" />
        <path {...P} d="M74 97l8 8 16-18" />
        <text className="fade" x="86" y="144" textAnchor="middle">APPROVED</text>
      </g>
      <g className={layer(3)}>
        {footings.map((x) => <path key={x} {...P} d={`M${x - 16} 302H${x + 16}V293H${x + 5}V280H${x - 5}V293H${x - 16}Z`} />)}
        <line {...P} x1="150" y1="280" x2="370" y2="280" strokeWidth="3.5" />
      </g>
      <g className={layer(4)}>
        <path {...P} d="M150 280V90" />
        <path {...P} d="M210 280V90" />
        <path {...P} d="M290 280V120" />
        <path {...P} d="M370 280V120" />
        <path {...P} d="M150 200H400" strokeWidth="3.5" />
        <path {...P} d="M210 120H370" strokeWidth="3.5" />
        <path {...P} d="M150 90H210" strokeWidth="3.5" />
      </g>
      <g className={`${layer(5)} check`}>
        {checks.map((y) => <g key={y}><circle {...P} className="badge" cx="290" cy={y} r="9" /><path {...P} d={`M286 ${y}l3 3 5-6`} /></g>)}
      </g>
      <g className={layer(6)}>
        <rect {...P} x="166" y="230" width="30" height="50" />
        {glass.map(([x, y, w, h]) => <rect key={`${x}-${y}`} {...P} x={x} y={y} width={w} height={h} />)}
        <path {...P} d="M250 222v38M330 222v38M250 142v38M330 140v60" />
        <path {...P} d="M210 120V110H370V120" />
        <path {...P} d="M370 184H400V200M385 184V200" />
      </g>
      <g className={layer(7)}>
        {glass.map(([x, y, w, h]) => <rect key={`${x}-${y}`} className="fade glow" x={x} y={y} width={w} height={h} />)}
        <path {...P} d="M458 280V248" />
        <circle {...P} cx="458" cy="233" r="15" />
        <circle className="fade dot" cx="190" cy="257" r="2" />
      </g>
    </svg>
  );
}

export function BuildJourney() {
  const [stage, setStage] = useState(0);
  const last = buildStages.length - 1;
  const current = buildStages[stage] ?? buildStages[0]!;
  const rows = current.services.flatMap(([category, slug]) => {
    const s = getService(category, slug);
    return s ? [s] : [];
  });
  const progress: CSSProperties = { ['--p' as string]: stage / last };
  return (
    <section className="wrap bj" aria-labelledby="bj-title">
      <div className="bj-head">
        <div>
          <div className="eyebrow">ONE HOME. EIGHT STAGES.</div>
          <h2 id="bj-title">With you, from plan to handover.</h2>
        </div>
        <p>Pick the stage you’re at and watch the house take shape. Each one shows what happens there and the help you can book for it.</p>
      </div>
      <ol className="bj-steps" style={progress}>
        {buildStages.map((s, i) => (
          <li key={s.name}>
            <button type="button" className={i === stage ? 'now' : i < stage ? 'done' : ''} aria-pressed={i === stage} aria-label={`Stage ${i + 1}: ${s.name}`} onClick={() => setStage(i)}>
              <span className="bj-dot">{i + 1}</span>
              <span className="bj-label">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="bj-body">
        <div className="bj-draw">
          <Drawing stage={stage} name={current.name} />
          <div className="bj-caption"><span>STAGE {two(stage + 1)} / {two(buildStages.length)}</span><span>{current.name.toUpperCase()}</span></div>
        </div>
        <div className="bj-detail">
          <div className="bj-copy" key={stage} role="status">
            <div className="bj-num">{two(stage + 1)}</div>
            <h3>{current.name}</h3>
            <p>{current.detail}</p>
            <div className="bj-list-title">HELP FOR THIS STAGE</div>
            <ul className="bj-list">
              {rows.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$category/$service" params={{ category: s.category, service: s.slug }}>
                    <span>{s.title}</span>
                    <em>{s.priceFrom ? `from ${s.priceFrom}` : 'Hire a professional'}</em>
                    <ArrowUpRight size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="bj-foot">
            {stage === 0 ? <Link className="button dark small" to="/mistri">Tell Mistri your idea <ArrowRight size={14} /></Link> : <Link className="button dark small" to="/plan-my-home">Plan my home <ArrowRight size={14} /></Link>}
            <div className="bj-nav">
              <button type="button" className="icon-button" aria-label="Previous stage" disabled={stage === 0} onClick={() => setStage(stage - 1)}><ArrowLeft size={16} /></button>
              <button type="button" className="icon-button" aria-label="Next stage" disabled={stage === last} onClick={() => setStage(stage + 1)}><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

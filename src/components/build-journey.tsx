import { Link } from '@tanstack/react-router';
import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { getCategory, getService , priceBand } from '@/lib/catalogue';
import plot from '@/assets/catalogue/lp-journey-plot.asset.json';
import plan from '@/assets/catalogue/lp-journey-plan.asset.json';
import approvals from '@/assets/catalogue/mistriq-svc-approvals.asset.json';
import build from '@/assets/catalogue/lp-journey-build.asset.json';
import structure from '@/assets/catalogue/mistriq-resources-site.asset.json';
import supervise from '@/assets/stage-supervise.asset.json';
import finish from '@/assets/catalogue/mistriq-svc-kitchen.asset.json';
import handover from '@/assets/catalogue/lp-journey-handover.asset.json';

type Stage = { name: string; detail: string; services: [category: string, slug: string][] };

export const buildStages: Stage[] = [
  { name: 'Imagine', detail: 'Turn your ideas into a clear brief. Tell Mistri what you have in mind.', services: [['plan-design', 'vastu']] },
  { name: 'Plan', detail: 'Get architectural drawings and structural guidance for your new home or renovation.', services: [['plan-design', 'architecture-structural-engineering']] },
  { name: 'Prepare', detail: 'Get approvals and documentation in place before work begins.', services: [['approvals-documentation', ''], ['approvals-documentation', ''], ['approvals-documentation', '']] },
  { name: 'Execute', detail: 'Prepare your site and find the right workforce for the work ahead.', services: [['site-groundwork', ''], ['site-groundwork', ''], ['workforce-contractors', '']] },
  { name: 'Structure', detail: 'Book independent structural checks at the important milestones.', services: [['build-supervise', ''], ['build-supervise', '']] },
  { name: 'Assured', detail: 'Keep scope in writing and arrange inspections to verify site progress.', services: [['build-supervise', ''], ['build-supervise', ''], ['build-supervise', '']] },
  { name: 'Finish', detail: 'Bring your home together with finishes, fittings and quality checks.', services: [['build-supervise', ''], ['build-supervise', ''], ['workforce-contractors', '']] },
  { name: 'Handover', detail: 'Review the completed work and prepare for a confident move-in.', services: [['build-supervise', ''], ['home-care', '']] },
];

const two = (n: number) => String(n).padStart(2, '0');
const stagePhotos = [
  { src: plot.url, alt: 'Open land ready for a new home', caption: 'It starts with a place to call yours.' },
  { src: plan.url, alt: 'An architect working on a home floor plan', caption: 'Put every idea on paper.' },
  { src: approvals.url, alt: 'Building plans and approval documents on a desk', caption: 'The paperwork before the groundwork.' },
  { src: build.url, alt: 'Concrete columns and slabs of a home under construction', caption: 'From bare land to a building site.' },
  { src: structure.url, alt: 'A brick home under construction with scaffolding', caption: 'A strong home starts underneath.' },
  { src: supervise.url, alt: 'A construction professional holding plans and wearing a hard hat', caption: 'Another pair of eyes on your build.' },
  { src: finish.url, alt: 'A finished kitchen with timber cabinets and stone countertops', caption: 'The details that make it your home.' },
  { src: handover.url, alt: 'A completed two-storey home with warm illuminated windows', caption: 'Ready for the life you imagined.' },
];

export function BuildJourney() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!motion.matches);
    const update = () => setPlaying(!motion.matches);
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStage((current) => (current + 1) % buildStages.length), 6000);
    return () => window.clearInterval(timer);
  }, [playing]);
  function chooseStage(next: number) {
    setPlaying(false);
    setStage(next);
  }
  const last = buildStages.length - 1;
  const current = buildStages[stage] ?? buildStages[0]!;
  const photo = stagePhotos[stage] ?? stagePhotos[0]!;
  const rows = Array.from(new Map(current.services.flatMap(([category, slug]) => {
    const s = slug ? getService(category, slug) : getCategory(category);
    return s ? [{ category, slug, title: 'title' in s ? s.title : s.name, priceFrom: 'priceFrom' in s ? s.priceFrom : null }] : [];
  }).map((row) => [`${row.category}/${row.slug}`, row])).values());
  const progress: CSSProperties = { ['--p' as string]: stage / last };
  return (
    <section className="wrap bj" aria-labelledby="bj-title">
      <div className="bj-head">
        <div>
          <h2 id="bj-title">With you, from plan to handover.</h2>
        </div>
        <p>From the first plan to the final key. Building new, or renovating a home you have, start at the stage you are in.</p>
      </div>
      <ol className="bj-steps" style={progress}>
        {buildStages.map((s, i) => (
          <li key={s.name}>
            <button type="button" className={i === stage ? 'now' : i < stage ? 'done' : ''} aria-pressed={i === stage} aria-label={`Stage ${i + 1}: ${s.name}`} onClick={() => chooseStage(i)}>
              <span className="bj-dot">{i + 1}</span>
              <span className="bj-label">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="bj-body">
        <div className={`bj-photo ${stage === 5 ? 'bj-photo-portrait' : ''}`}>
          <img key={photo.src} src={photo.src} alt={photo.alt} width={1200} height={900} loading="lazy" />
          <div className="bj-photo-shade" />
          <div className="bj-photo-copy">
            <span>STAGE {two(stage + 1)} / {two(buildStages.length)}</span>
            <p>{photo.caption}</p>
          </div>
        </div>
        <div className="bj-detail">
          <div className="bj-copy" key={stage} aria-live={playing ? 'off' : 'polite'}>
            <div className="bj-num">{two(stage + 1)}</div>
            <h3>{current.name}</h3>
            <p>{current.detail}</p>
            <ul className="bj-list">
              {rows.map((s) => (
                <li key={`${s.category}/${s.slug}`}>
                  <Link to={s.slug ? "/services/$category/$service" : "/services/$category"} params={{ category: s.category, service: s.slug }}>
                    <span>{s.title}</span>
                    <em>{s.slug ? priceBand(s.priceFrom) : 'Explore group'}</em>
                    <ArrowUpRight size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="bj-foot">
            {stage === 0 ? <Link className="button dark small" to="/mistri">Tell Mistri your idea <ArrowRight size={14} /></Link> : <Link className="button dark small" to="/plan-my-home">Plan my home <ArrowRight size={14} /></Link>}
            <div className="bj-nav">
              <button type="button" className="bj-play" onClick={() => setPlaying((current) => !current)}>{playing ? <Pause size={14} /> : <Play size={14} />}{playing ? 'Pause stages' : 'Play stages'}</button>
              <button type="button" className="icon-button" aria-label="Previous stage" disabled={stage === 0} onClick={() => chooseStage(stage - 1)}><ArrowLeft size={16} /></button>
              <button type="button" className="icon-button" aria-label="Next stage" disabled={stage === last} onClick={() => chooseStage(stage + 1)}><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

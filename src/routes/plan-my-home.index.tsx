import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, DraftingCompass, Lightbulb, ListChecks, ShieldCheck } from 'lucide-react';
import { images, pageHead } from '@/lib/mistriq';
import { intents } from '@/lib/planning';

export const Route = createFileRoute('/plan-my-home/')({
  head: () =>
    pageHead(
      'Plan my home — MistriQ',
      'Building new, renovating, or adding a floor? Tell MistriQ what you are planning and what you already have, and get your next steps.',
      images.living,
    ),
  component: PlanHome,
});

function PlanHome() {
  return (
    <main className="wrap planning-page">
      <div className="page-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>Plan my home
      </div>
      <section className="pmh-card" aria-labelledby="pmh-title">
        <div className="pmh-top">
          <div className="pmh-copy">
            <div className="eyebrow">PLAN MY HOME</div>
            <h1 id="pmh-title">Let’s understand your home</h1>
            <p>Tell us what you’re planning and what you already have, and we’ll organize the information for you.</p>
            <div className="pmh-note">
              <Lightbulb size={18} aria-hidden="true" />
              <span>You don’t need to have everything ready. Skip anything and come back later.</span>
            </div>
            <div className="pmh-actions">
              <Link className="button dark" to="/plan-my-home/intake">
                Start Planning <ArrowRight size={15} />
              </Link>
              <Link className="button outline" to="/login">
                I already have a project
              </Link>
            </div>
          </div>
          <div className="pmh-collage" aria-hidden="true">
            <img className="pmh-home" src={images.hero} alt="" fetchPriority="high" width={1200} height={900} />
            <img className="pmh-plan" src={images.blueprint} alt="" width={900} height={700} />
          </div>
        </div>
        <ul className="pmh-values">
          <li>
            <ListChecks size={20} aria-hidden="true" />
            <div>
              <strong>Answer only what matters</strong>
              <span>We ask the right questions for your stage.</span>
            </div>
          </li>
          <li>
            <DraftingCompass size={20} aria-hidden="true" />
            <div>
              <strong>Guidance first</strong>
              <span>Keep the architect and contractor you trust.</span>
            </div>
          </li>
          <li>
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <strong>Return anytime</strong>
              <span>Your answers are kept on this device.</span>
            </div>
          </li>
        </ul>
      </section>

      <section className="pmh-paths" aria-labelledby="pmh-paths">
        <h2 id="pmh-paths">Whatever you’re planning</h2>
        <ul>
          {intents.slice(0, 4).map((i) => (
            <li key={i.id}>
              <Link to="/plan-my-home/intake" search={{ intent: i.id }}>
                <strong>{i.short}</strong>
                <span>{i.hint}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p>
          Short on time? <Link to="/plan-my-home/quick">Answer 3 quick questions</Link> instead.
        </p>
      </section>
    </main>
  );
}

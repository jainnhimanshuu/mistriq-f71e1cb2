import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { AssuranceStrip } from '@/components/catalogue-ui';
import { toolAssurances, toolGroups } from '@/lib/catalogue';
import { pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/tools/')({
  head: () =>
    pageHead(
      'Free home-building tools and calculators — MistriQ',
      'Free calculators and visualizers for an Indian home: build cost, floor plans, tiles, plywood, colours and finishes. No account needed.',
    ),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <main className="wrap inner-page">
      <header className="group-hero">
        <div className="eyebrow">FREE TOOLS</div>
        <h1>Work it out before you spend.</h1>
        <p>Free calculators for an Indian home. No account needed — sign in only to save a result to your home.</p>
      </header>
      <AssuranceStrip items={toolAssurances} />
      {toolGroups.map((group) => (
        <section className="group-section" key={group.name} aria-label={group.name}>
          <div className="group-section-head">
            <div className="eyebrow">{group.name.toUpperCase()}</div>
          </div>
          <ul className="card-links card-links-tall">
            {group.tools.map((t) => (
              <li key={t.slug}>
                <Link to="/tools/$slug" params={{ slug: t.slug }}>
                  <strong>{t.name}</strong>
                  <em>{t.description}</em>
                  <span>
                    Open <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

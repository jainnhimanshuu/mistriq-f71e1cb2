import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Calculator,
  Compass,
  Grid3x3,
  Layers,
  LayoutGrid,
  Paintbrush,
  Palette,
  Zap,
  type LucideIcon,
} from 'lucide-react';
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

const toolIcons: Record<string, LucideIcon> = {
  'home-build-calculator': Calculator,
  'floor-plan-generator': LayoutGrid,
  'mep-planner': Zap,
  'material-calculator': Grid3x3,
  'plywood-calculator': Layers,
  'color-visualizer': Palette,
  'surface-visualizer': Paintbrush,
  'vastu-colour-wheel': Compass,
};

function ToolsPage() {
  return (
    <main className="wrap inner-page">
      <header className="group-hero">
        <h1>Work it out before you spend.</h1>
        <p>Free calculators for an Indian home. No account needed — sign in only to save a result to your home.</p>
      </header>
      <AssuranceStrip items={toolAssurances} />
      {toolGroups.map((group) => (
        <section className="group-section" key={group.name} aria-label={group.name}>
          <h2 className="tools-group-title">{group.name}</h2>
          <ul className={`card-links card-links-tall tools-grid tools-grid-${group.tools.length}`}>
            {group.tools.map((t) => (
              <li key={t.slug}>
                <Link to="/tools/$slug" params={{ slug: t.slug }}>
                  <ToolIcon slug={t.slug} />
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

function ToolIcon({ slug }: { slug: string }) {
  const Icon = toolIcons[slug] ?? Calculator;
  return (
    <i className="tools-icon" aria-hidden="true">
      <Icon size={20} />
    </i>
  );
}

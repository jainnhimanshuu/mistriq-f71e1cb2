import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AssuranceStrip } from '@/components/catalogue-ui';
import { getMaterialCategory, materialAssurances, materialGroups, popularMaterialSlugs } from '@/lib/catalogue';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/marketplace/')({
  head: () =>
    pageHead(
      'Building materials by category — MistriQ',
      'Browse 19 material categories, from cement and steel to tiles, bathrooms and lighting, with GST shown on the shelf price.',
    ),
  component: MaterialsPage,
});

function MaterialsPage() {
  return (
    <main className="wrap inner-page">
      <header className="group-hero">
        <div className="eyebrow">MATERIALS</div>
        <h1>Rates before the truck leaves.</h1>
        <p>Browse by category, compare brands, and add what you need — GST included on the shelf price.</p>
        <div className="inline-actions">
          <a className="button dark small" href={`${MISTRIQ_SITE}/marketplace`}>
            Open materials shop <ArrowUpRight size={14} />
          </a>
          <a className="button outline small" href={`${MISTRIQ_SITE}/marketplace/rfq`}>
            Send my list <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <AssuranceStrip items={materialAssurances} />

      <section className="group-popular" aria-labelledby="popular-title">
        <h2 id="popular-title">Popular right now</h2>
        <ul className="chip-links">
          {popularMaterialSlugs.map((slug) => {
            const found = getMaterialCategory(slug);
            return found ? (
              <li key={slug}>
                <Link to="/marketplace/category/$slug" params={{ slug }}>
                  {found.category.name}
                </Link>
              </li>
            ) : null;
          })}
        </ul>
      </section>

      {materialGroups.map((group, index) => (
        <section className="group-section" id={group.id} key={group.id} aria-labelledby={`group-${group.id}`}>
          <div className="group-section-head">
            <span className="group-number">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2 id={`group-${group.id}`}>{group.name}</h2>
              <p>{group.description}</p>
            </div>
          </div>
          <ul className="card-links">
            {group.categories.map((c) => (
              <li key={c.slug}>
                <Link to="/marketplace/category/$slug" params={{ slug: c.slug }}>
                  <strong>{c.name}</strong>
                  <span>
                    View category <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="svc-cta">
        <div>
          <h2>Not sure how much to order?</h2>
          <p>Work out tiles, plywood and build quantities with the free calculators before you buy.</p>
        </div>
        <div className="inline-actions">
          <Link className="button brand small" to="/tools">
            Open free tools <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}

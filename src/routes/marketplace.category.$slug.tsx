import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AssuranceStrip, Crumbs, CrumbSep, PageMissing } from '@/components/catalogue-ui';
import { catalogueImage, getMaterialCategory, materialAssurances } from '@/lib/catalogue';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
import paint from '@/assets/paint.asset.json';
import tiles from '@/assets/tiles.asset.json';
import bathroom from '@/assets/bathroom.asset.json';
import doors from '@/assets/doors.asset.json';

const photos: Record<string, string | undefined> = {
  paint: paint.url,
  'tiles-flooring': tiles.url,
  'bathroom-sanitaryware': bathroom.url,
  'doors-windows': doors.url,
  electrical: catalogueImage('mistriq-cat-electrical'),
  waterproofing: catalogueImage('mistriq-cat-waterproof'),
};

export const Route = createFileRoute('/marketplace/category/$slug')({
  loader: ({ params }) => {
    const found = getMaterialCategory(params.slug);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          `${loaderData.category.name} — Materials | MistriQ`,
          `${loaderData.category.name} for your home build, part of ${loaderData.group.name}: ${loaderData.group.description} GST shown on the shelf price.`,
        )
      : { meta: [{ title: 'Category not found — MistriQ' }, { name: 'robots', content: 'noindex' }] },
  component: MaterialCategoryPage,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that category." text="All 19 material categories are listed on the materials page.">
      <Link className="button dark small" to="/marketplace">
        Browse materials
      </Link>
    </PageMissing>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <PageMissing title="This category didn't load." text={error instanceof Error ? error.message : 'Please try again.'}>
      <Link className="button dark small" to="/marketplace">
        Browse materials
      </Link>
    </PageMissing>
  ),
});

function MaterialCategoryPage() {
  const { category, group } = Route.useLoaderData();
  const photo = photos[category.slug];
  const siblings = group.categories.filter((c) => c.slug !== category.slug);
  return (
    <main className="wrap inner-page">
      <Crumbs>
        <Link to="/marketplace">Materials</Link>
        <CrumbSep />
        <Link to="/marketplace" hash={group.id}>
          {group.name}
        </Link>
        <CrumbSep />
        <span aria-current="page">{category.name}</span>
      </Crumbs>

      <header className={`group-hero ${photo ? 'has-photo' : ''}`}>
        <div>
          <div className="eyebrow">{group.name.toUpperCase()}</div>
          <h1>{category.name}</h1>
          <p>
            Compare brands and add what your site needs. Shelf rates include GST where printed, and delivery access and
            date are confirmed before dispatch.
          </p>
          <div className="inline-actions">
            <a className="button dark small" href={`${MISTRIQ_SITE}/marketplace/category/${category.slug}`}>
              Shop {category.name} <ArrowUpRight size={14} />
            </a>
            <a className="button outline small" href={`${MISTRIQ_SITE}/marketplace/rfq`}>
              Send my list <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        {photo ? <img src={photo} alt="" fetchPriority="high" width={800} height={600} /> : null}
      </header>

      <AssuranceStrip items={materialAssurances} />

      {siblings.length > 0 ? (
        <section className="group-section" aria-labelledby="more-title">
          <div className="group-section-head">
            <div>
              <h2 id="more-title">More in {group.name}</h2>
              <p>{group.description}</p>
            </div>
          </div>
          <ul className="card-links">
            {siblings.map((c) => (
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
      ) : null}

      <section className="svc-cta">
        <div>
          <h2>Know your quantities first.</h2>
          <p>Use the free calculators to work out how much to order, then send the list for a written price.</p>
        </div>
        <div className="inline-actions">
          <Link className="button brand small" to="/tools">
            Open free tools <ArrowRight size={14} />
          </Link>
          <Link className="button outline small" to="/marketplace">
            All categories
          </Link>
        </div>
      </section>
    </main>
  );
}

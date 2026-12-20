import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, CalendarClock, Camera, FileText } from 'lucide-react';
import { AssuranceStrip } from '@/components/catalogue-ui';
import { materialAssurances, materialGroups } from '@/lib/catalogue';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
import { shopBrands, shopCities, shopDesigns, shopImage, shopMaterials, shopNotes, shopSpaces, shopTrades } from '@/lib/shop';

export const Route = createFileRoute('/marketplace/')({
  head: () =>
    pageHead(
      'Building materials for new homes and renovations — MistriQ',
      'Shop cement, steel, tiles, paint, bathroom and kitchen materials by category or by room, with GST shown on the shelf price.',
    ),
  component: MaterialsPage,
});

const actions = [
  { icon: CalendarClock, kicker: 'PLAN AHEAD', title: 'Schedule & Save', text: 'Save up to 5% more on planned stage deliveries.', path: '/marketplace' },
  { icon: FileText, kicker: 'BULK ORDER', title: 'Get a quote', text: 'One firm MistriQ price with GST and delivery.', path: '/marketplace/rfq' },
  { icon: Camera, kicker: 'PHOTO OR PASTE', title: 'Upload Parchi', text: 'Send your list as a photo, PDF or text.', path: '/marketplace/rfq' },
] as const;

/** Each trade tile opens the matching hire-a-trade service page. */
const tradeService: Record<string, string> = {
  plumbing: 'plumber',
  electrical: 'electrician',
  painting: 'painter',
  tiling: 'flooring-mason',
  carpentry: 'carpenter',
  mason: 'mason',
  fabricator: 'railing',
};
const quantityTools = [
  ['home-build-calculator', 'What will the house cost?'],
  ['material-calculator', 'How many boxes of tiles?'],
  ['plywood-calculator', 'How many plywood sheets?'],
  ['color-visualizer', 'Which colour and finish?'],
] as const;

function MaterialsPage() {
  return (
    <main className="wrap inner-page shop-page">
      <header className="shop-hero">
        <div>
          <div className="eyebrow">MATERIALS</div>
          <h1>Rates before the truck leaves.</h1>
          <p>For a new build or a single room you are redoing. Browse by material or by space — GST is included on the shelf price.</p>
        </div>
        <a className="button dark small" href={`${MISTRIQ_SITE}/marketplace`}>
          Open the shop <ArrowUpRight size={14} />
        </a>
      </header>

      <ul className="shop-actions">
        {actions.map((a) => (
          <li key={a.title}>
            <a href={`${MISTRIQ_SITE}${a.path}`}>
              <a.icon size={22} aria-hidden="true" />
              <span>
                <em>{a.kicker}</em>
                <strong>{a.title}</strong>
                {a.text}
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <section className="shop-section" aria-labelledby="shop-material">
        <div className="shop-head">
          <h2 id="shop-material">Shop by material</h2>
          <a className="text-link" href="#all-categories">
            All 19 categories <ArrowRight size={13} />
          </a>
        </div>
        <ul className="shop-tiles">
          {shopMaterials.map((m, i) => {
            const body = (
              <>
                <img src={shopImage(m.image)} alt="" width={640} height={360} loading={i < 8 ? 'eager' : 'lazy'} />
                <span>{m.title ?? m.label}</span>
              </>
            );
            return (
              <li key={m.label}>
                {m.category ? (
                  <Link to="/marketplace/category/$slug" params={{ slug: m.category }}>
                    {body}
                  </Link>
                ) : (
                  <a href={`${MISTRIQ_SITE}/marketplace`}>{body}</a>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="shop-section" aria-labelledby="shop-space">
        <div className="shop-head">
          <div>
            <h2 id="shop-space">Shop by space</h2>
            <p>Redoing one room? Start from the room and see everything it needs.</p>
          </div>
        </div>
        <ul className="shop-spaces">
          {shopSpaces.map((s) => (
            <li key={s.space}>
              <a href={`${MISTRIQ_SITE}/marketplace`}>
                <img src={shopImage(s.image)} alt="" width={800} height={534} loading="lazy" />
                <span>
                  {s.label} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="shop-brands" aria-labelledby="shop-brands">
        <h2 id="shop-brands">Most loved brands</h2>
        <ul>
          {shopBrands.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p>Every rate is public and includes GST.</p>
      </section>

      <section className="shop-section shop-split">
        <div aria-labelledby="shop-quantities">
          <div className="shop-head">
            <h2 id="shop-quantities">Plan your quantities</h2>
          </div>
          <ul className="shop-links">
            {quantityTools.map(([slug, label]) => (
              <li key={slug}>
                <Link to="/tools/$slug" params={{ slug }}>
                  {label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li>
              <a href={`${MISTRIQ_SITE}/marketplace/rfq`}>
                Get a quote for a whole stage <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
        <div aria-labelledby="shop-work">
          <div className="shop-head">
            <div>
              <h2 id="shop-work">Get work done</h2>
              <p>{shopNotes.work}</p>
            </div>
          </div>
          <ul className="shop-trades">
            {shopTrades.map((t) => {
              const image = shopImage(t.image);
              return (
                <li key={t.code}>
                  <Link to="/services/$category/$service" params={{ category: 'workforce-contractors', service: tradeService[t.code] ?? 'other-specialist-contractors' }}>
                    {image ? <img src={image} alt="" width={640} height={480} loading="lazy" /> : null}
                    <span>{t.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="shop-section" aria-labelledby="shop-design">
        <div className="shop-head">
          <div>
            <h2 id="shop-design">Shop by design</h2>
            <p>{shopNotes.design}</p>
          </div>
        </div>
        <ul className="shop-designs">
          {shopDesigns.map((d) => (
            <li key={d.label}>
              <a href={`${MISTRIQ_SITE}/marketplace`}>
                <img src={shopImage(d.image)} alt="" width={900} height={675} loading="lazy" />
                <span>
                  <strong>{d.label}</strong>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <AssuranceStrip items={materialAssurances} />

      <section className="shop-section" id="all-categories" aria-labelledby="all-cat-title">
        <div className="shop-head">
          <h2 id="all-cat-title">All categories</h2>
        </div>
        <div className="shop-allcats">
          {materialGroups.map((group) => (
            <div key={group.id} id={group.id}>
              <h3>{group.name}</h3>
              <p>{group.description}</p>
              <ul>
                {group.categories.map((c) => (
                  <li key={c.slug}>
                    <Link to="/marketplace/category/$slug" params={{ slug: c.slug }}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <p className="shop-cities">
        <strong>Delivering in</strong> {shopCities.join(' · ')}
      </p>
    </main>
  );
}

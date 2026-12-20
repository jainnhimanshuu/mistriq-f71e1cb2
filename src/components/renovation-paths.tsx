import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { catalogueImage, serviceBySlug } from '@/lib/catalogue';

/** Ways into MistriQ for a home that already stands; every link is a real catalogue service. */
export const renovationPaths = [
  {
    id: 'renovate',
    title: 'Renovate a room',
    text: 'Kitchen, bathroom, floors or paint. Get the scope checked before the crew arrives.',
    image: 'mistriq-svc-kitchen',
    services: ['flooring', 'painting', 'waterproofing', 'woodwork'],
  },
  {
    id: 'add-floor',
    title: 'Add a floor',
    text: 'Have the existing structure checked before you add load, and file the right papers.',
    image: 'mistriq-svc-structure',
    services: ['structural-supervision', 'architecture-structural-engineering', 'building-approvals'],
  },
  {
    id: 'repair',
    title: 'Repair and upkeep',
    text: 'Leaks, wiring, pests and tanks. Book one visit for the problem in front of you.',
    image: 'lp-pro-care',
    services: ['plumbing', 'electrical', 'pest-control', 'post-construction-maintenance'],
  },
] as const;

export function RenovationPaths() {
  return (
    <section className="wrap section reno" aria-labelledby="reno-title">
      <div className="reno-head">
        <div>
          <div className="eyebrow">ALREADY HAVE A HOME?</div>
          <h2 id="reno-title">Renovating, extending or repairing? Start here.</h2>
          <p>You don’t need a bare plot to use MistriQ. Book a single check, a trade or a clean-up for the home you live in.</p>
        </div>
        <Link className="button dark small" to="/plan-my-home/intake" search={{ intent: 'renovate' }}>
          Plan a renovation <ArrowRight size={14} />
        </Link>
      </div>
      <ul className="reno-grid">
        {renovationPaths.map((path) => (
          <li key={path.id}>
            <img src={catalogueImage(path.image)} alt="" loading="lazy" width={800} height={500} />
            <div>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul>
                {path.services.map((slug) => {
                  const s = serviceBySlug(slug);
                  return s ? (
                    <li key={slug}>
                      <Link to="/services/$category/$service" params={{ category: s.category, service: s.slug }}>
                        <span>{s.title}</span>
                        <em>{s.priceFrom ? `From ${s.priceFrom}` : 'Quote after visit'}</em>
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

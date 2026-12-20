import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { getCategory } from '@/lib/catalogue';
import roomRenovation from '@/assets/renovation/room-renovation.jpg.asset.json';
import terraceExtension from '@/assets/renovation/indian-terrace-extension.jpg.asset.json';
import repairTeam from '@/assets/renovation/mistriq-repair-team.jpg.asset.json';

/** Ways into MistriQ for a home that already stands; every link is a real catalogue service. */
export const renovationPaths = [
  {
    id: 'renovate',
    title: 'Renovate a room',
    text: 'Kitchen, bathroom, floors or paint. Get the scope checked before the crew arrives.',
    image: roomRenovation.url,
    imageAlt: 'Indian tradesmen renovating cabinets and wall tiles in an existing home kitchen.',
    services: ['build-supervise', 'workforce-contractors'],
  },
  {
    id: 'add-floor',
    title: 'Add a floor',
    text: 'Have the existing structure checked before you add load, and file the right papers.',
    image: terraceExtension.url,
    imageAlt: 'An Indian house with exposed terrace reinforcement rods and a concrete slab structure for an additional floor.',
    services: ['plan-design', 'build-supervise', 'approvals-documentation'],
  },
  {
    id: 'repair',
    title: 'Repair and upkeep',
    text: 'Leaks, wiring, pests and tanks. Book one visit for the problem in front of you.',
    image: repairTeam.url,
    imageAlt: 'Four Indian repair professionals holding trade tools and wearing MistriQ-branded uniforms.',
    services: ['build-supervise', 'home-care'],
  },
] as const;

export function RenovationPaths() {
  return (
    <section className="wrap section reno" aria-labelledby="reno-title">
      <div className="reno-head">
        <div>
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
            <img src={path.image} alt={path.imageAlt} loading="lazy" width={1536} height={960} />
            <div>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul>
                {path.services.map((slug) => {
                  const s = getCategory(slug);
                  return s ? (
                    <li key={slug}>
                      <Link to="/services/$category" params={{ category: s.slug }}>
                        <span>{s.name}</span>
                        <em>Explore group</em>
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

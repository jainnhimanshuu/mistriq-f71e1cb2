import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  Hammer,
  Home,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Phone,
  Sun,
  UserRound,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { AssuranceStrip, Crumbs, CrumbSep } from '@/components/catalogue-ui';
import { serviceAssurances } from '@/lib/catalogue';
import { vastuPage, type VastuMode, type VastuOffer } from '@/lib/service-pages';

const offerIcons: Record<VastuOffer['icon'], LucideIcon> = {
  home: Home,
  plan: LayoutGrid,
  renovate: Hammer,
  visit: MapPin,
  follow: MessageCircle,
};
const modeIcons: Record<VastuMode, LucideIcon> = { Video, Call: Phone, 'In-person': UserRound };

function ComingSoon() {
  return (
    <span className="vs-soon">
      <i aria-hidden="true" />
      {vastuPage.status}
    </span>
  );
}

export function VastuServicePage({ categoryName, goodToKnow }: { categoryName: string; goodToKnow: string | null }) {
  const first = vastuPage.startWith;
  return (
    <main className="inner-page vs-page">
      <div className="wrap">
        <Crumbs>
          <Link to="/services">Services</Link>
          <CrumbSep />
          <Link to="/services/$category" params={{ category: vastuPage.category }}>
            {categoryName}
          </Link>
          <CrumbSep />
          <span aria-current="page">Vastu</span>
        </Crumbs>

        <header className="vs-hero">
          <div>
            <ComingSoon />
            <h1>{vastuPage.title}</h1>
            <p className="vs-intro">{vastuPage.intro}</p>
            <div className="vs-actions">
              <a className="button dark" href={`#${first.id}`}>
                Start with {first.name} <ArrowRight size={15} />
              </a>
              <a className="button outline" href="#vastu-checks">
                Explore Vastu zones
              </a>
            </div>
            <p className="vs-hint">
              Not sure which one? <a href={`#${first.id}`}>Start with the home assessment.</a>
            </p>
          </div>
          <div className="vs-photo-card">
            <div className="vs-photo">
              <img src={vastuPage.hero.image} alt={vastuPage.hero.alt} fetchPriority="high" width={1200} height={896} />
              <span>
                <Sun size={14} aria-hidden="true" /> {vastuPage.hero.caption}
              </span>
            </div>
            <ul className="vs-zones">
              {vastuPage.hero.zones.map((z) => (
                <li key={z.direction}>
                  <span>{z.direction}</span>
                  <strong>{z.use}</strong>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section id="vastu-checks" className="vs-section" aria-labelledby="vastu-checks-title">
          <div className="vs-section-head">
            <h2 id="vastu-checks-title">{vastuPage.checksTitle}</h2>
            <Link className="text-link" to="/tools/$slug" params={{ slug: 'vastu-colour-wheel' }}>
              Colours for each direction <ArrowRight size={13} />
            </Link>
          </div>
          <ul className="vs-checks">
            {vastuPage.checks.map((c) => (
              <li key={c.title}>
                <img src={c.image} alt={c.alt} loading="lazy" width={1200} height={896} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="vs-section" aria-labelledby="vastu-offers-title">
          <h2 id="vastu-offers-title" className="sr-only">
            Vastu services
          </h2>
          <ul className="vs-rows">
            {vastuPage.offers.map((o) => {
              const Icon = offerIcons[o.icon];
              return (
                <li key={o.id} id={o.id}>
                  <div className="vs-row-name">
                    <span className="vs-row-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <h3>{o.name}</h3>
                  </div>
                  <div className="vs-row-body">
                    <p>{o.text}</p>
                    <ul aria-label="How it happens">
                      {o.modes.map((m) => {
                        const ModeIcon = modeIcons[m];
                        return (
                          <li key={m}>
                            <ModeIcon size={14} aria-hidden="true" /> {m}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="vs-row-end">
                    <ComingSoon />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="vs-flow" aria-labelledby="vastu-flow-title">
          <div className="vs-flow-head">
            <h2 id="vastu-flow-title">{vastuPage.workflow.title}</h2>
            <p>{vastuPage.workflow.text}</p>
          </div>
          <ol>
            {vastuPage.workflow.steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="vs-actions">
            <a className="button dark" href={`#${first.id}`}>
              Start with {first.name} <ArrowRight size={15} />
            </a>
            <Link className="button outline" to="/services/$category" params={{ category: vastuPage.category }}>
              Continue to Plan &amp; Design
            </Link>
          </div>
          {goodToKnow ? (
            <p className="vs-note">
              <strong>Good to know:</strong> {goodToKnow}
            </p>
          ) : null}
        </section>
      </div>
      <div className="vs-assure">
        <div className="wrap">
          <AssuranceStrip items={serviceAssurances} />
        </div>
      </div>
    </main>
  );
}

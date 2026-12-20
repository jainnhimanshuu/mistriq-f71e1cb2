import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, Check, CircleCheck, Clock, TriangleAlert, CircleX } from 'lucide-react';
import { AssuranceStrip, CrumbSep, Crumbs, PageMissing } from '@/components/catalogue-ui';
import { getCategory, getService, groupServicesInCategory, serviceAssurances, type Service , priceBand } from '@/lib/catalogue';
import {
  getGroupPage,
  groupPhoto,
  inspectionPhotos,
  inspectionStages,
  type GroupPage,
  type SampleTone,
} from '@/lib/group-pages';
import { pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/services/$category/')({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    const page = getGroupPage(params.category);
    if (!category || !page) throw notFound();
    return { category, page, services: groupServicesInCategory(category.slug) };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.category.name} services — MistriQ`, `${loaderData.page.headline} ${loaderData.page.intro}`)
      : { meta: [{ title: 'Service group not found — MistriQ' }, { name: 'robots', content: 'noindex' }] },
  component: GroupPageView,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that group of services." text="All six service groups are listed on the services page.">
      <Link className="button dark small" to="/services">
        Browse services
      </Link>
    </PageMissing>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <PageMissing title="This page didn't load." text={error instanceof Error ? error.message : 'Please try again.'}>
      <Link className="button dark small" to="/services">
        Browse services
      </Link>
    </PageMissing>
  ),
});

const toneIcon = { ok: CircleCheck, warn: Clock, bad: CircleX } as const;

function ToneBadge({ tone, children }: { tone: SampleTone; children: string }) {
  return <span className={`gp-badge gp-${tone}`}>{children}</span>;
}

function serviceChecks(service: Service): string[] {
  return [...new Set([...service.deliverables, ...service.included])].slice(0, 3);
}

function ServiceCard({ service, index, page }: { service: Service; index: number; page: GroupPage }) {
  const image = groupPhoto(page.serviceImages[service.slug] ?? service.image);
  const number = String(index + 1).padStart(2, '0');
  const hasDetail = Boolean(getService(service.category, service.slug));
  const content = <>
        <img src={image} alt="" loading="lazy" width={1200} height={896} />
        <div className="gp-card-body">
          <span className="gp-pill">
            {number} · {service.title}
          </span>
          <h3>{service.title}</h3>
          <p>{service.tagline}</p>
          <ul>
            {serviceChecks(service).map((item) => (
              <li key={item}>
                <CircleCheck size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="gp-card-foot">
            <strong>{priceBand(service.priceFrom) ?? 'Quote after site visit'}</strong>
            <span>
              {service.priceFrom ? 'Fixed scope' : 'Hire for the job'} {hasDetail && <ArrowRight size={14} aria-hidden="true" />}
            </span>
          </div>
        </div>
  </>;
  return <li>{hasDetail ? (
    <Link className="gp-card" id={`service-${service.slug}`} to="/services/$category/$service" params={{ category: service.category, service: service.slug }}>{content}</Link>
  ) : (
    <div className="gp-card" id={`service-${service.slug}`}>{content}</div>
  )}</li>;
}

function InspectionChecks() {
  const [active, setActive] = useState('excavation');
  const stage = inspectionStages.find((s) => s.id === active) ?? inspectionStages[0];
  if (!stage) return null;
  const total = inspectionStages.reduce((sum, s) => sum + s.checks, 0);
  return (
    <section className="gp-band" id="checks" aria-labelledby="checks-title">
      <div className="wrap gp-wrap">
        <div className="gp-center">
          <h2 id="checks-title">Explore inspection checks</h2>
          <p>From excavation to handover, each result is recorded with a timestamp, site engineer, and photo evidence.</p>
        </div>
        <div className="gp-checks">
          <div className="gp-tabs" role="tablist" aria-label="Construction stage">
            {inspectionStages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`check-tab-${s.id}`}
                aria-selected={s.id === stage.id}
                aria-controls="check-panel"
                className={s.id === stage.id ? 'is-active' : ''}
                onClick={() => setActive(s.id)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{s.name}</strong>
                <em>{s.checks} checks</em>
              </button>
            ))}
          </div>
          <div role="tabpanel" id="check-panel" aria-labelledby={`check-tab-${stage.id}`}>
            <div className="gp-checks-head">
              <div>
                <h3>{stage.name}</h3>
                <p>Engineer review · Photo evidence · Digital sign-off</p>
              </div>
              <span className="gp-badge gp-brand">{stage.checks} checks</span>
            </div>
            <div className="gp-check-cols">
              {stage.columns.map((col) => (
                <div key={col.title}>
                  <div className="small-label">{col.title}</div>
                  <ul>
                    {col.items.map((item) => (
                      <li key={item}>
                        <span>
                          <Check size={11} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="gp-checks-foot">
              <p>The table uses reference specifications. Your supervisor confirms the criteria applicable to your site.</p>
              <Link
                className="button dark small"
                to="/plan-my-home"
              >
                Plan my home <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
        <h2 className="gp-stage-title">Every construction stage covered</h2>
        <ul className="gp-stages">
          {inspectionStages.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                className={s.id === stage.id ? 'is-active' : ''}
                aria-label={`Show ${s.name} checks`}
                onClick={() => {
                  setActive(s.id);
                  document.getElementById('checks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <img src={groupPhoto(inspectionPhotos[s.id] ?? '')} alt="" loading="lazy" width={1200} height={896} />
                <span className="gp-stage-meta">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <em>{s.checks} checks</em>
                </span>
                <strong>{s.name}</strong>
                <span className="gp-stage-note">{s.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GroupPageView() {
  const { category, page, services } = Route.useLoaderData();
  const showServiceCards = services.length > 0 && category.slug !== 'build-supervise';
  const strip = showServiceCards ? services.slice(0, 4) : [];
  return (
    <main className="inner-page group-page">
      <div className="wrap gp-wrap">
        <Crumbs>
          <Link to="/services">MistriQ services</Link>
          <CrumbSep />
          <span aria-current="page">{category.name}</span>
        </Crumbs>

        <header className="gp-hero">
          <div className="gp-hero-copy">
            <h1>{page.headline}</h1>
            <p>{page.intro}</p>
            <div className="inline-actions">
              <a className="button dark" href={category.slug === 'build-supervise' ? '#checks' : services.length ? '#services' : '#cta'}>
                {services.length || category.slug === 'build-supervise' ? page.primaryLabel : 'Plan my home'} <ArrowRight size={15} />
              </a>
              {showServiceCards && page.secondary && ('tool' in page.secondary ? (
                <Link className="button outline" to="/tools/$slug" params={{ slug: page.secondary.tool }}>
                  {page.secondary.label}
                </Link>
              ) : (
                <a className="button outline" href={`#${page.secondary.anchor}`}>
                  {page.secondary.label}
                </a>
              ))}
            </div>
          </div>
          <figure className="gp-mosaic">
            <div>
              {page.mosaic.map((m, i) => (
                <span key={m.label}>
                  <img
                    src={groupPhoto(m.image)}
                    alt=""
                    width={1200}
                    height={896}
                    {...(i < 2 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
                  />
                  <em>{m.label}</em>
                </span>
              ))}
            </div>
            <figcaption>{page.mosaicNote}</figcaption>
          </figure>
        </header>

        {strip.length > 0 && <ol className="gp-strip" aria-label={`${category.name} at a glance`}>
          {strip.map((s, i) => (
            <li key={s.slug}>
              <a href={`#service-${s.slug}`}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{s.title}</strong>
                <em>
                  {s.who}
                  {s.priceFrom ? ` · ${priceBand(s.priceFrom) ?? ''}` : ''}
                </em>
              </a>
            </li>
          ))}
        </ol>}
      </div>

      {category.slug === 'build-supervise' ? <InspectionChecks /> : null}

      {showServiceCards && <section className="wrap gp-wrap gp-section" id="services" aria-labelledby={page.sectionTitle ? 'services-title' : undefined} aria-label={page.sectionTitle ? undefined : `${category.name} services`}>
        {page.sectionTitle ? <h2 id="services-title">{page.sectionTitle}</h2> : null}
        <p className="gp-lede">{page.sectionIntro}</p>
        <ul className="gp-cards">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} page={page} />
          ))}
        </ul>
      </section>}

      {page.sample ? (
        <section className="gp-band" id="sample" aria-labelledby="sample-title">
          <div className="wrap gp-wrap gp-split">
            <div>
              <h2 id="sample-title">{page.sample.title}</h2>
              <p>{page.sample.text}</p>
            </div>
            <div className="gp-sample">
              <div className="gp-sample-head">
                <div>
                  <div className="small-label">ILLUSTRATIVE EXAMPLE</div>
                  <h3>{page.sample.cardTitle}</h3>
                  <p>
                    {page.sample.cardNote} · File ID: {page.sample.fileId}
                  </p>
                </div>
                <div className="gp-badges">
                  {page.sample.badges.map((b) => (
                    <ToneBadge key={b.label} tone={b.tone}>
                      {b.label}
                    </ToneBadge>
                  ))}
                </div>
              </div>
              <ul>
                {page.sample.rows.map((row) => {
                  const Icon = row.tone === 'warn' && row.note ? TriangleAlert : toneIcon[row.tone];
                  return (
                    <li key={row.title}>
                      <Icon size={18} className={`gp-icon-${row.tone}`} aria-hidden="true" />
                      <div>
                        <strong>{row.title}</strong>
                        {row.note ? <p>{row.note}</p> : null}
                      </div>
                      <ToneBadge tone={row.tone}>{row.status}</ToneBadge>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {page.steps ? (
        <section className="gp-band" id="sample" aria-labelledby="steps-title">
          <div className="wrap gp-wrap gp-split">
            <div>
              <h2 id="steps-title">{page.steps.title}</h2>
              <p>{page.steps.text}</p>
            </div>
            <div className="gp-sample gp-steps">
              <h3>{page.steps.panelTitle}</h3>
              <ol>
                {page.steps.items.map((item, i) => (
                  <li key={item.title}>
                    <span>{i + 1}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ) : null}

      <div className="wrap gp-wrap">
        <section className="gp-cta" id="cta" aria-labelledby="cta-title">
          <div>
            <h2 id="cta-title">{page.cta.title}</h2>
            <p>{page.cta.text}</p>
          </div>
          <Link className="button dark" to="/plan-my-home">
            Plan my home <ArrowRight size={15} />
          </Link>
        </section>
        <AssuranceStrip items={serviceAssurances} />
      </div>
    </main>
  );
}

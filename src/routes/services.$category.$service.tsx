import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { useState } from 'react';
import { Band, Crumbs, CrumbSep, PageMissing, PriceKey, ServiceRow } from '@/components/catalogue-ui';
import { catalogueImage, getCategory, getService, packageBand, priceBand, servicesInCategory } from '@/lib/catalogue';
import { VastuServicePage } from '@/components/vastu-service';
import { ArchitectureServicePage } from '@/components/architecture-service';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
import { architecturePage, hasArchitectureDesign, hasVastuDesign, vastuPage } from '@/lib/service-pages';

export const Route = createFileRoute('/services/$category/$service')({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    const service = getService(params.category, params.service);
    if (!category || !service) throw notFound();
    return { category: { slug: category.slug, name: category.name }, service };
  },
  head: ({ loaderData }) =>
    loaderData && hasVastuDesign(loaderData.category.slug, loaderData.service.slug)
      ? pageHead(`${vastuPage.title} — ${loaderData.category.name} | MistriQ`, vastuPage.metaDescription)
      : loaderData && hasArchitectureDesign(loaderData.category.slug, loaderData.service.slug)
      ? pageHead('Plan & Design — Architecture & Structural Engineering | MistriQ', architecturePage.description)
      : loaderData
      ? pageHead(
          `${loaderData.service.title} — ${loaderData.category.name} | MistriQ`,
          `${loaderData.service.tagline} ${
            loaderData.service.priceFrom ? 'Fixed packages.' : 'Quote after a site visit.'
          }`,
        )
      : { meta: [{ title: 'Service not found — MistriQ' }, { name: 'robots', content: 'noindex' }] },
  component: ServicePage,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that service." text="It may have been renamed. Every service is listed on the services page.">
      <Link className="button dark small" to="/services">
        Browse all services
      </Link>
    </PageMissing>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <PageMissing title="This service didn't load." text={error instanceof Error ? error.message : 'Please try again.'}>
      <Link className="button dark small" to="/services">
        Browse all services
      </Link>
    </PageMissing>
  ),
});

function ServicePage() {
  const { category, service } = Route.useLoaderData();
  if (hasVastuDesign(category.slug, service.slug))
    return <VastuServicePage categoryName={category.name} goodToKnow={service.goodToKnow} />;
  if (hasArchitectureDesign(category.slug, service.slug))
    return <ArchitectureServicePage service={service} />;
  return <StandardServicePage />;
}

function StandardServicePage() {
  const { category, service } = Route.useLoaderData();
  const [chosen, setChosen] = useState<string | null>(null);
  const image = catalogueImage(service.image);
  const selected = service.packages.find((p) => p.name === chosen);
  const bookingUrl = `${MISTRIQ_SITE}/services/${category.slug}/${service.slug}`;
  const related = servicesInCategory(category.slug)
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);
  const hasPackages = service.packages.length > 0;

  return (
    <main className="wrap inner-page">
      <Crumbs>
        <Link to="/services">Services</Link>
        <CrumbSep />
        <Link to="/services/$category" params={{ category: category.slug }}>
          {category.name}
        </Link>
        <CrumbSep />
        <span aria-current="page">{service.title}</span>
      </Crumbs>

      <header className="sd-hero">
        <div>
          <h1>{service.title}</h1>
          <p className="sd-tagline">{service.tagline}</p>
          <dl className="sd-facts">
            <div>
              <dt>Who comes</dt>
              <dd>{service.who}</dd>
            </div>
            <div>
              <dt>How</dt>
              <dd>{service.how}</dd>
            </div>
            <div>
              <dt>You get</dt>
              <dd>{service.youGet}</dd>
            </div>
          </dl>
          <div className="sd-actions">
            <p className="sd-price">
              {service.priceFrom ? (
                <strong>
                  <Band band={priceBand(service.priceFrom) ?? '₹₹'} />
                </strong>
              ) : (
                <strong>Quote after site visit</strong>
              )}
            </p>
            {hasPackages ? (
              <a className="button brand" href="#packages">
                See packages <ArrowRight size={15} />
              </a>
            ) : (
              <a className="button brand" href={bookingUrl}>
                {service.priceFrom ? 'Book on MistriQ' : 'Post my work on MistriQ'} <ArrowUpRight size={15} />
              </a>
            )}
            <Link className="text-link sd-ask" to="/mistri">
              Ask Mistri first
            </Link>
          </div>
        </div>
        {image ? (
          <img className="sd-image" src={image} alt="" fetchPriority="high" width={900} height={600} />
        ) : null}
      </header>

      <div className="sd-layout">
        <div className="sd-main">
          {hasPackages ? (
            <section id="packages" aria-labelledby="packages-title">
              <h2 id="packages-title">Choose a package</h2>
              <p>Each package has a fixed scope and price. You can change your choice before you pay.</p>
              <PriceKey />
              <ul className="sd-packages">
                {service.packages.map((p, i) => {
                  const on = chosen === p.name;
                  return (
                    <li key={p.name} className={on ? 'is-chosen' : ''}>
                      <h3>{p.name}</h3>
                      <p>{p.bestFor}</p>
                      <p className="sd-package-price">
                        <Band band={packageBand(i, service.packages.length)} />
                      </p>
                      <ul aria-label="Included">
                        {p.included.map((x) => (
                          <li key={x}>
                            <Check size={15} /> {x}
                          </li>
                        ))}
                      </ul>
                      {p.excluded.length > 0 ? (
                        <ul aria-label="Not included" className="sd-excluded">
                          {p.excluded.map((x) => (
                            <li key={x}>
                              <Minus size={15} /> {x}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <button
                        type="button"
                        className={`button small ${on ? 'dark' : 'outline'}`}
                        aria-pressed={on}
                        onClick={() => setChosen(on ? null : p.name)}
                      >
                        {on ? 'Chosen' : 'Choose'}
                        <span className="sr-only"> {p.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          {service.deliverables.length > 0 ? (
            <section aria-labelledby="get-title">
              <h2 id="get-title">What you get</h2>
              <ol className="sd-deliverables">
                {service.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ol>
            </section>
          ) : null}

          {service.steps.length > 0 ? (
            <section aria-labelledby="how-title">
              <h2 id="how-title">How it works</h2>
              {service.howNote ? <p>{service.howNote}</p> : null}
              <ol className="sd-steps">
                {service.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          ) : null}

          <section aria-labelledby="covers-title">
            <h2 id="covers-title">What this covers</h2>
            {service.covers ? <p>{service.covers}</p> : null}
            <div className="sd-scope">
              <div>
                <h3>Included</h3>
                <ul>
                  {service.included.map((x) => (
                    <li key={x}>
                      <Check size={15} /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Not included</h3>
                <ul className="sd-excluded">
                  {service.notIncluded.map((x) => (
                    <li key={x}>
                      <Minus size={15} /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {service.goodToKnow ? (
              <p className="sd-note">
                <strong>Good to know:</strong> {service.goodToKnow}
              </p>
            ) : null}
          </section>
        </div>

        <aside className="sd-aside" aria-label="Your booking">
          <div className="sd-booking">
            <h2>Your booking</h2>
            {selected ? (
              <>
                <p className="sd-booking-name">{selected.name}</p>
                <p className="sd-booking-price">
                  <Band band={packageBand(service.packages.indexOf(selected), service.packages.length)} />
                </p>
              </>
            ) : (
              <p>
                {hasPackages
                  ? 'Choose a package to see what you will pay.'
                  : service.priceFrom
                    ? 'The exact package and price are confirmed before you pay.'
                    : 'Priced after a professional has seen the site.'}
              </p>
            )}
            <a className="button dark small" href={bookingUrl}>
              {service.priceFrom ? 'Continue to book on MistriQ' : 'Post my work on MistriQ'} <ArrowUpRight size={14} />
            </a>
            <p className="sd-booking-note">Booking, PIN-code checks and payment are completed in your MistriQ account.</p>
          </div>
          <div className="sd-booking">
            <h2>Not sure yet?</h2>
            <p>Tell Mistri about your plot and stage, and it points to the service that comes next.</p>
            <Link className="button outline small" to="/mistri">
              Ask Mistri <ArrowRight size={14} />
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="sd-related" aria-labelledby="related-title">
          <div className="sd-related-head">
            <h2 id="related-title">More in {category.name}</h2>
            <Link className="text-link" to="/services/$category" params={{ category: category.slug }}>
              View all <ArrowRight size={13} />
            </Link>
          </div>
          {related.map((s) => (
            <ServiceRow key={s.slug} service={s} />
          ))}
        </section>
      ) : null}
    </main>
  );
}

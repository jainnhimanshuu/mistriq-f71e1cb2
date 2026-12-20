import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { useState } from "react";
import { AssuranceStrip, ServiceRow, PriceKey } from "@/components/catalogue-ui";
import {
  catalogueImage,
  filterServices,
  getCategory,
  journeyStages,
  priceBand,
  priceValue,
  serviceBySlug,
  type Service,
} from "@/lib/catalogue";
import { MISTRIQ_SITE, pageHead } from "@/lib/mistriq";

export const Route = createFileRoute("/services/")({
  validateSearch: (search: Record<string, unknown>): { category?: string; q?: string } => {
    const category = search["category"];
    const q = search["q"];
    return {
      ...(typeof category === "string" && category ? { category } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
    };
  },
  head: () =>
    pageHead(
      "Home-building services and prices — MistriQ",
      "Book the expert your house needs next: drawings, approvals, inspections, trades and home care, with prices shown before you pay.",
    ),
  component: ServicesPage,
});

const trust = [
  ["Price before you pay", "Every package shows its price and what it leaves out."],
  ["Works with any contractor", "Book one expert. No turnkey contract."],
  ["Your number stays private", "We don't sell it, and offers come to you."],
] as const;
const faqs = [
  [
    "Will the price change after you look at my plot?",
    "You order a package at its printed price. If the expert finds your plot needs a different package, you see that package and its price and decide. Work marked “Quote after site visit” is priced only after someone has seen the site.",
  ],
  [
    "Do I need an account to see prices?",
    "No. Browse, compare packages and check your PIN without one. You sign in only to book, and anything you have filled in is kept.",
  ],
  [
    "Are you a contractor?",
    "No. You book only the expert you need and use them alongside any contractor, including your own mistri.",
  ],
] as const;

function stageServices(slugs: string[], visible: Set<string>): Service[] {
  return slugs.flatMap((slug) => {
    const s = serviceBySlug(slug);
    return s && visible.has(slug) ? [s] : [];
  });
}

function ServicesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q ?? "");
  const category = search.category ? getCategory(search.category) : undefined;
  const shown = filterServices({ category: category?.slug, query: search.q });
  const visible = new Set(shown.map((s) => s.slug));

  function updateQuery(value: string) {
    setText(value);
    const q = value.trim();
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev };
        if (q) next.q = q;
        else delete next.q;
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  }

  const overview = journeyStages.map((stage) => {
    const all = [...stage.fixed, ...stage.hire];
    const prices = stage.fixed.flatMap((slug) => {
      const v = priceValue(serviceBySlug(slug)?.priceFrom ?? null);
      return v === null ? [] : [v];
    });
    const lowest = prices.length ? Math.min(...prices) : null;
    return {
      ...stage,
      count: all.length,
      from: lowest === null ? null : priceBand(String(lowest)),
    };
  });

  return (
    <main className="inner-page">
      <section className="wrap svc-hero">
        <div>
          <h1>Book the expert your house needs next.</h1>
          <p>
            Fixed prices you see before you pay. Use them with any contractor. Starting in Nashik.
          </p>
          <label className="svc-search">
            <span>Search services</span>
            <span className="svc-search-box">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={text}
                onChange={(e) => updateQuery(e.target.value)}
                placeholder="Drawings, Vastu, plumber, approvals"
                maxLength={80}
              />
            </span>
          </label>
        </div>
        <div className="svc-overview">
          <h2>Where is your build today?</h2>
          <ol>
            {overview.map((stage) => (
              <li key={stage.id}>
                <a href={`#stage-${stage.id}`}>
                  <span>
                    <strong>{stage.name}</strong>
                    <span>{stage.count} services</span>
                  </span>
                  {stage.from ? (
                    <span className="svc-overview-price">{stage.from}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap">
        <AssuranceStrip items={trust} />
      </section>

      <section className="wrap svc-toolbar" aria-label="Filters">
        <p aria-live="polite">
          <strong>
            {shown.length} {shown.length === 1 ? "service" : "services"}
          </strong>
          {category ? <> in {category.name}</> : null}
        </p>
        <PriceKey />
        {category ? (
          <span className="svc-filter">
            {category.name}
            <Link
              to="/services"
              search={search.q ? { q: search.q } : {}}
              aria-label="Show all services"
            >
              <X size={14} /> Show all services
            </Link>
          </span>
        ) : null}
      </section>

      {shown.length === 0 ? (
        <section className="wrap svc-empty">
          <h2>No service matches “{search.q}”.</h2>
          <p>Try a shorter word, or ask Mistri which service fits your plot.</p>
          <div className="inline-actions">
            <button type="button" className="button outline small" onClick={() => updateQuery("")}>
              Clear search
            </button>
            <Link className="button dark small" to="/mistri">
              Ask Mistri <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      ) : null}

      {journeyStages.map((stage) => {
        const fixed = stageServices(stage.fixed, visible);
        const hire = stageServices(stage.hire, visible);
        if (fixed.length + hire.length === 0) return null;
        const image = catalogueImage(stage.image);
        return (
          <section
            className="wrap svc-stage"
            id={`stage-${stage.id}`}
            key={stage.id}
            aria-labelledby={`stage-title-${stage.id}`}
          >
            <div className="svc-stage-intro">
              <h2 id={`stage-title-${stage.id}`}>{stage.name}</h2>
              <p>{stage.intro}</p>
              {image ? <img src={image} alt="" loading="lazy" width={640} height={480} /> : null}
            </div>
            <div className="svc-stage-list">
              {fixed.length > 0 && stage.hire.length > 0 ? (
                <h3>Fixed-price visits and checks</h3>
              ) : null}
              {fixed.map((s) => (
                <ServiceRow
                  key={s.slug}
                  service={s}
                  {...(stage.startHere === s.slug ? { badge: "Start here" } : {})}
                />
              ))}
              {hire.length > 0 ? (
                <div className="svc-hire">
                  <h3>Hire for the whole job</h3>
                  <p>
                    Describe the work once. Professionals send private quotes after a site visit.
                  </p>
                  <ul>
                    {hire.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/services/$category/$service"
                          params={{ category: s.category, service: s.slug }}
                        >
                          {s.title} <ArrowRight size={14} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      <section className="wrap svc-faq" aria-labelledby="services-faq-title">
        <h2 id="services-faq-title">Before you book</h2>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="svc-cta">
          <div>
            <h2>Not sure which one you need?</h2>
            <p>
              Tell Mistri about your plot. You get the first three things to do, with their prices.
            </p>
          </div>
          <div className="inline-actions">
            <Link className="button brand small" to="/plan-my-home">
              Describe your home <ArrowRight size={14} />
            </Link>
            <a className="button outline small" href="mailto:help@mistriq.com">
              Email help@mistriq.com
            </a>
            <Link className="button outline small" to="/join-as-professional">
              Apply as a professional
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

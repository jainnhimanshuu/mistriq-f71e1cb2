import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { bandLabel, priceBand, priceBands, type PriceBand, type Service } from '@/lib/catalogue';

export function AssuranceStrip({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="assure-strip">
      {items.map(([title, text]) => (
        <li key={title}>
          <strong>{title}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** A price range marker such as ₹₹, read out as words. */
export function Band({ band }: { band: PriceBand }) {
  return (
    <span className="price-band" role="img" aria-label={bandLabel(band)} title={bandLabel(band)}>
      {band}
    </span>
  );
}

export function PriceKey() {
  return (
    <p className="price-key">
      {priceBands.map(([band, label]) => (
        <span key={band}>
          <strong aria-hidden="true">{band}</strong> {label}
        </span>
      ))}
      <span>You see the exact price before you pay.</span>
    </p>
  );
}

export function Crumbs({ children }: { children: ReactNode }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {children}
    </nav>
  );
}
export function CrumbSep() {
  return <ChevronRight size={13} aria-hidden="true" />;
}

export function ServiceRow({ service, badge }: { service: Service; badge?: string }) {
  const band = priceBand(service.priceFrom);
  return (
    <Link
      className="svc-row"
      to="/services/$category/$service"
      params={{ category: service.category, service: service.slug }}
    >
      <span className="svc-row-main">
        <span className="svc-row-title">
          {service.title}
          {badge ? <em>{badge}</em> : null}
        </span>
        <span className="svc-row-meta">
          {service.who} · {service.how}
        </span>
      </span>
      <span className="svc-row-price">
        {band ? (
          <strong>
            <Band band={band} />
          </strong>
        ) : (
          'Quote after site visit'
        )}
      </span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function PageMissing({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="wrap inner-page page-missing">
      <h1>{title}</h1>
      <p>{text}</p>
      <div className="inline-actions">{children}</div>
    </main>
  );
}

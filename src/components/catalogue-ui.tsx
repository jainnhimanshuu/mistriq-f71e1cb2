import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Service } from '@/lib/catalogue';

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
        {service.priceFrom ? (
          <>
            From <strong>{service.priceFrom}</strong>
          </>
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

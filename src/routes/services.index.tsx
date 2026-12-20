import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { AssuranceStrip, ServiceRow } from '@/components/catalogue-ui';
import { serviceCategories, serviceAssurances, servicesInCategory } from '@/lib/catalogue';
import { pageHead } from '@/lib/mistriq';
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
      "Home and renovation services — MistriQ",
      "Explore planning, approvals, groundwork, supervision, workforce and home care for new homes and renovations.",
    ),
  component: ServicesPage,
});


function ServicesPage() {
  const search = Route.useSearch();
  const query = search.q?.trim().toLowerCase() ?? '';
  const shown = serviceCategories.filter((category) =>
    (!search.category || category.slug === search.category) &&
    (!query || [category.name, category.menuDescription, ...servicesInCategory(category.slug).map((s) => s.title)].some((text) => text.toLowerCase().includes(query)))
  );
  return <main className="wrap inner-page">
    <section className="section-heading"><div><h1>Find the support your home needs.</h1><p>Explore each stage of building, renovating and caring for your home.</p></div></section>
    <section className="service-grid" aria-label="Service groups">
      {shown.map((category) => <Link className="service-card" key={category.slug} to="/services/$category" params={{ category: category.slug }}><h2>{category.name}</h2><p>{category.menuDescription}</p><span className="text-link">Explore {category.name} <ArrowRight size={14} /></span></Link>)}
    </section>
    {shown.length === 0 && <section className="svc-empty"><h2>No group matches your search.</h2><Link className="button outline" to="/services" search={{}}>Show all services</Link></section>}
    {shown.some((c) => c.slug === 'plan-design') && <section className="section" aria-label="Plan & Design services"><h2>Plan & Design</h2>{servicesInCategory('plan-design').map((service) => <ServiceRow key={service.slug} service={service} />)}</section>}
    <AssuranceStrip items={serviceAssurances} />
    <section className="svc-cta"><div><h2>Not sure where to start?</h2><p>Tell Mistri about your home and the work you have in mind.</p></div><Link className="button dark" to="/mistri">Ask Mistri <ArrowRight size={14} /></Link></section>
  </main>;
}

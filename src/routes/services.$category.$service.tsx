import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { PageMissing } from '@/components/catalogue-ui';
import { getCategory, getService } from '@/lib/catalogue';
import { VastuServicePage } from '@/components/vastu-service';
import { ArchitectureServicePage } from '@/components/architecture-service';
import { pageHead } from '@/lib/mistriq';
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
  throw notFound();
}

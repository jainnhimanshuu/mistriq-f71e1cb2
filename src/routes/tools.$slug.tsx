import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { Suspense } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AssuranceStrip, Crumbs, CrumbSep, PageMissing } from '@/components/catalogue-ui';
import { BuildCalculator } from '@/components/tools/build-calculator';
import { PlywoodCalculator } from '@/components/tools/plywood-calculator';
import { VastuWheel } from '@/components/tools/vastu-wheel';
import { getTool, toolAssurances } from '@/lib/catalogue';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
import { toolPages, vastuWheelQuery } from '@/lib/tool-pages';

export const Route = createFileRoute('/tools/$slug')({
  loader: async ({ params, context }) => {
    const found = getTool(params.slug);
    if (!found) throw notFound();
    if (params.slug === 'vastu-colour-wheel') await context.queryClient.ensureQueryData(vastuWheelQuery);
    return found;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.tool.name} — Free tools | MistriQ`, `${loaderData.tool.description} Free to use, no account needed.`)
      : { meta: [{ title: 'Tool not found — MistriQ' }, { name: 'robots', content: 'noindex' }] },
  component: ToolPage,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that tool." text="Every free tool is listed on the tools page.">
      <Link className="button dark small" to="/tools">
        See all tools
      </Link>
    </PageMissing>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <PageMissing title="This tool didn't load." text={error instanceof Error ? error.message : 'Please try again.'}>
      <Link className="button dark small" to="/tools">
        See all tools
      </Link>
    </PageMissing>
  ),
});

function ToolPage() {
  const { tool, group } = Route.useLoaderData();
  const page = toolPages[tool.slug];
  const others = group.tools.filter((t) => t.slug !== tool.slug);
  return (
    <main className="wrap inner-page tool-page">
      <Crumbs>
        <Link to="/tools">Free tools</Link>
        <CrumbSep />
        <span aria-current="page">{tool.name}</span>
      </Crumbs>
      <header className="tw-hero">
        <div className="eyebrow">{page?.eyebrow ?? group.name.toUpperCase()}</div>
        <h1>{page?.headline ?? tool.name}</h1>
        <p>{page?.intro ?? tool.description}</p>
      </header>

      {tool.slug === 'home-build-calculator' ? <BuildCalculator /> : null}
      {tool.slug === 'plywood-calculator' ? <PlywoodCalculator /> : null}
      {tool.slug === 'vastu-colour-wheel' ? (
        <Suspense fallback={<p className="tw-empty">Loading the colour wheel…</p>}>
          <VastuWheel />
        </Suspense>
      ) : null}

      {page && !page.workspace ? (
        <section className="tw-handoff" aria-labelledby="handoff-title">
          <div>
            <h2 id="handoff-title">{page.stepsTitle}</h2>
            <ol>
              {page.steps?.map((s, i) => (
                <li key={s}>
                  <span>{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="tw-handoff-open">
            <p>This workspace runs on the main MistriQ site. It is free and needs no account; sign in only to save a result to your home.</p>
            <div className="tw-actions">
              <a className="button brand small" href={`${MISTRIQ_SITE}${tool.sourcePath}`}>
                Open the workspace <ArrowUpRight size={14} />
              </a>
              <Link className="button outline small" to="/mistri">
                Ask Mistri instead <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <AssuranceStrip items={toolAssurances} />
      {others.length > 0 ? (
        <section className="group-section" aria-labelledby="other-tools">
          <div className="group-section-head">
            <div>
              <h2 id="other-tools">More in {group.name}</h2>
            </div>
          </div>
          <ul className="card-links card-links-tall">
            {others.map((t) => (
              <li key={t.slug}>
                <Link to="/tools/$slug" params={{ slug: t.slug }}>
                  <strong>{t.name}</strong>
                  <em>{t.description}</em>
                  <span>
                    Open <ArrowRight size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}

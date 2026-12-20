import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AssuranceStrip, Crumbs, CrumbSep, PageMissing } from '@/components/catalogue-ui';
import { getTool, toolAssurances } from '@/lib/catalogue';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/tools/$slug')({
  loader: ({ params }) => {
    const found = getTool(params.slug);
    if (!found) throw notFound();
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
  const others = group.tools.filter((t) => t.slug !== tool.slug);
  return (
    <main className="wrap inner-page">
      <Crumbs>
        <Link to="/tools">Free tools</Link>
        <CrumbSep />
        <span>{group.name}</span>
        <CrumbSep />
        <span aria-current="page">{tool.name}</span>
      </Crumbs>
      <header className="group-hero">
        <div className="eyebrow">{group.name.toUpperCase()}</div>
        <h1>{tool.name}</h1>
        <p>{tool.description}</p>
        <div className="inline-actions">
          <a className="button brand small" href={`${MISTRIQ_SITE}${tool.sourcePath}`}>
            Open the tool <ArrowUpRight size={14} />
          </a>
          <Link className="button outline small" to="/mistri">
            Ask Mistri instead <ArrowRight size={14} />
          </Link>
        </div>
        <p className="group-hero-note">The tool opens on MistriQ. It is free and needs no account; sign in only to save a result to your home.</p>
      </header>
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

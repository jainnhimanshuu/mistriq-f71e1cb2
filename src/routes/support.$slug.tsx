import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { PageMissing } from '@/components/catalogue-ui';
import { pageHead } from '@/lib/mistriq';
import { getSupportDoc, supportOrder, supportTitle } from '@/lib/support';

export const Route = createFileRoute('/support/$slug')({
  loader: ({ params }) => {
    const doc = getSupportDoc(params.slug);
    if (!doc) throw notFound();
    return doc;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.title} — MistriQ support`, (loaderData.intro[0] ?? '').slice(0, 155))
      : { meta: [{ title: 'Page not found — MistriQ' }, { name: 'robots', content: 'noindex' }] },
  component: SupportPage,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that page." text="The help centre lists every support and policy page.">
      <Link className="button dark small" to="/support/$slug" params={{ slug: 'help-center' }}>
        Open the help centre
      </Link>
    </PageMissing>
  ),
  errorComponent: () => (
    <PageMissing title="This page didn't load." text="Please try again.">
      <Link className="button dark small" to="/">
        Back to home
      </Link>
    </PageMissing>
  ),
});

function SupportPage() {
  const doc = Route.useLoaderData();
  return (
    <main className="wrap inner-page doc-page">
      <header className="doc-hero">
        <div className="eyebrow">SUPPORT</div>
        <h1>{doc.title}</h1>
        {doc.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <nav className="doc-jump" aria-label="Sections on this page">
          {doc.sections.map((s) => (
            <a key={s.number + s.heading} href={`#s-${s.number}`}>
              <span>{s.number}</span> {s.heading}
            </a>
          ))}
        </nav>
      </header>

      <div className="doc-sections">
        {doc.sections.map((s) => (
          <section key={s.number + s.heading} id={`s-${s.number}`}>
            <h2>
              <span>{s.number}</span>
              {s.heading}
            </h2>
            {s.blocks.map((b, i) =>
              b.type === 'p' ? (
                <p key={i}>{b.text}</p>
              ) : (
                <div className="doc-table" key={i}>
                  <table>
                    <thead>
                      <tr>
                        {b.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row) => (
                        <tr key={row.join('|')}>
                          {row.map((cell, c) => (
                            <td key={c}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            )}
          </section>
        ))}
      </div>

      <aside className="doc-contact" aria-labelledby="doc-contact">
        <h2 id="doc-contact">{doc.contact.title}</h2>
        {doc.contact.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <p className="doc-mail">
          {doc.contact.emails.map((e) => (
            <a key={e} href={`mailto:${e}`}>
              {e}
            </a>
          ))}
        </p>
        <p className="doc-related">
          More support:{' '}
          {supportOrder
            .filter((slug) => slug !== doc.slug)
            .map((slug) => (
              <Link key={slug} to="/support/$slug" params={{ slug }}>
                {supportTitle(slug)}
              </Link>
            ))}
        </p>
      </aside>
    </main>
  );
}

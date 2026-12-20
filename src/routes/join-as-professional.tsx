import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/join-as-professional')({
  head: () =>
    pageHead(
      'Join MistriQ as a professional — apply for verification',
      'Architects, engineers, contractors and tradespeople can apply to work with MistriQ homeowners. Every application is reviewed before an account is created.',
    ),
  component: JoinPage,
});

const asked = [
  ['Full name', 'As it appears on your licences and certificates.'],
  ['Mobile number', 'You sign in with this number once approved.'],
  ['Work email and password (optional)', 'Add these if you also want to sign in by email.'],
] as const;
const next = [
  ['We review your application.', 'A member of our team checks the details you sent.'],
  ['You upload credentials.', 'Your professional licences and certificates. Each document is reviewed.'],
  ['You start receiving requests.', 'Matched to the areas and services you choose.'],
] as const;

function JoinPage() {
  return (
    <main className="wrap inner-page join-page">
      <header className="join-head">
        <h1>Apply to work with MistriQ homeowners</h1>
        <p>Tell us about your practice. Our team reviews every application. We create your account only after approval.</p>
      </header>
      <div className="join-grid">
        <section className="join-card" aria-labelledby="join-about-title">
          <span className="join-step">Step 1 of 4</span>
          <h2 id="join-about-title">About you</h2>
          <dl>
            {asked.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <a className="button dark" href={`${MISTRIQ_SITE}/join-as-professional`}>
            Continue on MistriQ <ArrowUpRight size={15} />
          </a>
          <p className="join-foot">
            Already approved? <a href={`${MISTRIQ_SITE}/login`}>Sign in to your practice.</a>
          </p>
        </section>
        <aside className="join-next" aria-labelledby="join-next-title">
          <h2 id="join-next-title">What happens next</h2>
          <ol>
            {next.map(([title, text], i) => (
              <li key={title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </main>
  );
}

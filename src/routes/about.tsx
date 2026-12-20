import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Check } from 'lucide-react';
import { pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/about')({
  head: () =>
    pageHead(
      'About MistriQ — an independent guide for home builders',
      'MistriQ helps individual homeowners in India understand their project, organise decisions and bring in the right expertise at the right time.',
    ),
  component: AboutPage,
});

const questions = [
  'What needs to be done?',
  'Why does it matter?',
  'When should it happen?',
  'What are my options?',
  'What should I verify?',
  'And where do I actually need an expert?',
];

function AboutPage() {
  return (
    <main className="wrap inner-page about-page">
      <h1>Building a Home Shouldn't Mean Figuring Everything Out Yourself.</h1>
      <div className="about-body">
        <p>
          Building a home is one of the biggest financial decisions most people make. Yet, unlike buying a finished
          home, building one requires hundreds of decisions across land, design, approvals, materials, labour,
          contractors, quality and budget.
        </p>
        <p>
          Most individual homeowners are not construction experts. They often depend on contractors, masons,
          professionals, relatives or material sellers to understand what to do, when to do it and what to choose.
        </p>
        <p>
          The problem isn't a lack of people involved in construction. It is the lack of an independent person or
          system helping the homeowner connect all those decisions.
        </p>
        <p>
          When decisions are made without the right information, the impact can go beyond confusion. Changes, rework,
          poor coordination, material decisions and delays can push the original budget higher and extend the
          construction timeline.
        </p>
        <p>
          Research on Indian residential construction has identified schedule delays, rework, skilled-labour shortages
          and inadequate design/specifications as important contributors to cost overruns. Studies of Indian
          construction projects have also documented significant levels of schedule overruns.
        </p>
        <h2>This is where MistriQ comes in.</h2>
        <p>
          MistriQ is built as an independent construction consultant for individual home builders—helping homeowners
          understand their project, organize the information, make decisions at the right time, and bring in the right
          expertise when required.
        </p>
      </div>
      <section className="about-questions" aria-labelledby="about-questions-title">
        <h2 id="about-questions-title">We help answer the questions that matter throughout the journey:</h2>
        <ul>
          {questions.map((q) => (
            <li key={q}>
              <Check size={16} aria-hidden="true" /> {q}
            </li>
          ))}
        </ul>
      </section>
      <div className="about-body">
        <p>
          MistriQ brings your project information, documents, plans, decisions, budget and services together so that
          your construction journey is not managed as a collection of disconnected decisions.
        </p>
      </div>
      <p className="about-quote">AI when it helps. Experts when they matter. Independent guidance when you need it.</p>
      <section className="about-vision" aria-labelledby="about-vision-title">
        <h2 id="about-vision-title">Our vision is simple:</h2>
        <p>
          To make building a home more informed, more transparent and more controlled for every individual homeowner
          in India.
        </p>
        <div className="inline-actions">
          <Link className="button dark small" to="/plan-my-home">
            Plan my home <ArrowRight size={14} />
          </Link>
          <Link className="button outline small" to="/services">
            Browse services
          </Link>
        </div>
      </section>
    </main>
  );
}

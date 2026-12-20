import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/lib/mistriq';

export const Route = createFileRoute('/start')({
  head: () =>
    pageHead('A little about the home — MistriQ', 'Three quick questions, or the full home plan. Tell MistriQ about the home you are building or renovating before it answers.'),
  component: StartPage,
});

function StartPage() {
  return (
    <main className="wrap inner-page start-page">
      <header>
        <div className="eyebrow">BEFORE WE ANSWER</div>
        <h1>A little about the home</h1>
        <p>MistriQ answers inside a home plan. Three questions are enough to start. The full plan is better when you already have papers.</p>
      </header>
      <div className="start-cards">
        <section aria-labelledby="start-quick">
          <h2 id="start-quick">Answer 3 quick questions</h2>
          <p>About a minute. City, what you’re planning, and a rough size. Rooms can wait.</p>
          <span className="start-meta">1 min · No documents needed</span>
          <Link className="button dark" to="/plan-my-home/quick">
            Continue
          </Link>
        </section>
        <section aria-labelledby="start-full">
          <h2 id="start-full">Plan the full home</h2>
          <p>Plot, floors, documents and budget. You can skip a question and come back.</p>
          <span className="start-meta">6 steps · New build, renovation or extra floor</span>
          <Link className="button outline" to="/plan-my-home/intake">
            Open Plan My Home
          </Link>
        </section>
      </div>
      <Link className="start-exit" to="/">
        Not now
      </Link>
    </main>
  );
}

import { createFileRoute, Link, redirect, useNavigate, type ErrorComponentProps } from '@tanstack/react-router';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageMissing } from '@/components/catalogue-ui';
import { accountQuery } from '@/lib/account';
import { signOut } from '@/lib/account.functions';
import { MISTRIQ_SITE } from '@/lib/mistriq';

export const Route = createFileRoute('/account')({
  loader: async ({ context }) => {
    const { user } = await context.queryClient.fetchQuery(accountQuery);
    if (!user) throw redirect({ to: '/login' });
  },
  head: () => ({ meta: [{ title: 'Your account — MistriQ' }, { name: 'description', content: 'Your MistriQ account.' }, { name: 'robots', content: 'noindex' }] }),
  component: AccountPage,
  notFoundComponent: () => (
    <PageMissing title="We couldn't find that page." text="Go back to the home page.">
      <Link className="button dark small" to="/">
        Home
      </Link>
    </PageMissing>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <PageMissing title="Your account didn't load." text={error instanceof Error ? error.message : 'Please try again.'}>
      <Link className="button dark small" to="/login">
        Log in again
      </Link>
    </PageMissing>
  ),
});

function AccountPage() {
  const { data } = useSuspenseQuery(accountQuery);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const end = useServerFn(signOut);
  const leave = useMutation({
    mutationFn: () => end(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: accountQuery.queryKey });
      void navigate({ to: '/' });
    },
  });
  const user = data.user;
  return (
    <main className="wrap inner-page account-page">
      <div className="eyebrow">YOUR ACCOUNT</div>
      <h1>{user?.name ? `Hello, ${user.name.split(' ')[0]}.` : 'Hello.'}</h1>
      <p>{user?.email ? `Signed in as ${user.email}.` : 'You are signed in.'}</p>
      <ul className="card-links card-links-tall">
        <li>
          <Link to="/plan-my-home/intake">
            <strong>Plan my home</strong>
            <em>Carry on with the plan kept on this device, or start a new one.</em>
            <span>
              Open <ArrowRight size={14} />
            </span>
          </Link>
        </li>
        <li>
          <a href={`${MISTRIQ_SITE}/plan-my-home`}>
            <strong>Saved plans</strong>
            <em>Plans saved to your account open on the main MistriQ site for now.</em>
            <span>
              Open <ArrowUpRight size={14} />
            </span>
          </a>
        </li>
        <li>
          <a href={`${MISTRIQ_SITE}/marketplace`}>
            <strong>My orders</strong>
            <em>Orders and material quotes open on the main MistriQ site for now.</em>
            <span>
              Open <ArrowUpRight size={14} />
            </span>
          </a>
        </li>
      </ul>
      <button type="button" className="button outline small" disabled={leave.isPending} onClick={() => leave.mutate()}>
        Sign out
      </button>
    </main>
  );
}

import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { z } from 'zod';
import logoAsset from '@/assets/mistriq-logo.svg.asset.json';
import { accountQuery, signInInput, signUpInput } from '@/lib/account';
import { signIn, signUp } from '@/lib/account.functions';
import { MISTRIQ_SITE, pageHead } from '@/lib/mistriq';
import { INTAKE_DRAFT_KEY } from '@/lib/planning';

export const Route = createFileRoute('/login')({
  validateSearch: z.object({ mode: z.string().optional(), intent: z.string().optional() }),
  head: () => pageHead('Sign in — MistriQ', 'Log in to MistriQ to pick up your home project where you left it, or create an account to save a plan.'),
  component: LoginPage,
});

function LoginPage() {
  const { mode, intent } = Route.useSearch();
  const register = mode === 'register';
  const savingPlan = register && intent === 'save_plan';
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [plan, setPlan] = useState('');
  const logIn = useServerFn(signIn);
  const create = useServerFn(signUp);
  const mutation = useMutation({
    mutationFn: () => (register ? create({ data: { fullName, email, password } }) : logIn({ data: { email, password } })),
    onSuccess: async (result) => {
      if (!result.ok) return;
      await queryClient.invalidateQueries({ queryKey: accountQuery.queryKey });
      void navigate({ to: '/account' });
    },
  });
  const { reset } = mutation;
  useEffect(() => reset(), [register, reset]);
  useEffect(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(INTAKE_DRAFT_KEY) ?? 'null') as { planName?: unknown; city?: unknown } | null;
      const city = typeof draft?.city === 'string' ? draft.city.trim() : '';
      const name = typeof draft?.planName === 'string' ? draft.planName.trim() : '';
      if (city) setPlan(`${name || `${city} home`} · ${city}`);
    } catch {
      /* no saved plan on this device */
    }
  }, []);
  const valid = register ? signUpInput.safeParse({ fullName, email, password }).success : signInInput.safeParse({ email, password }).success;
  const failure = mutation.isError ? 'MistriQ accounts could not be reached. Please try again in a moment.' : mutation.data && !mutation.data.ok ? mutation.data.message : '';

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-top">
          <Link className="wordmark" to="/" aria-label="MistriQ home">
            <img src={logoAsset.url} alt="" width={3252} height={876} />
          </Link>
          <span>English</span>
        </div>
        <h1 id="auth-title">{savingPlan ? 'Save your home plan' : register ? 'Create your account' : 'Log in to continue'}</h1>
        <p className="auth-sub">{register ? 'One account keeps your plan, bookings and orders together.' : 'Pick up your project where you left it.'}</p>
        {savingPlan && plan ? <p className="auth-pill">{plan}</p> : null}
        {savingPlan ? <p className="auth-help">Your answers stay on this device until your account is created.</p> : null}
        <a className="button outline auth-main" href={`${MISTRIQ_SITE}/login`}>
          Continue with mobile number <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <div className="auth-divider">
          <span>or use email</span>
        </div>
        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid && !mutation.isPending) mutation.mutate();
          }}
        >
          {register ? (
            <label>
              Full name
              <input value={fullName} maxLength={120} autoComplete="name" required onChange={(e) => setFullName(e.target.value)} />
            </label>
          ) : null}
          <label>
            Email
            <input type="email" value={email} maxLength={200} autoComplete="email" required onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <span className="auth-password">
              <input
                type={show ? 'text' : 'password'}
                value={password}
                maxLength={200}
                minLength={register ? 8 : 1}
                autoComplete={register ? 'new-password' : 'current-password'}
                required
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow(!show)}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </span>
            {register ? <small>At least 8 characters.</small> : null}
          </label>
          {failure ? (
            <p className="api-error" role="alert">
              {failure}
            </p>
          ) : null}
          <button type="submit" className="button dark auth-main" disabled={!valid || mutation.isPending}>
            {mutation.isPending ? <LoaderCircle className="spin" size={16} aria-hidden="true" /> : null}
            {register ? 'Create account' : 'Log in'}
          </button>
        </form>
        <p className="auth-switch">
          {register ? (
            <>
              Already have an account? <Link to="/login">Log in</Link>
            </>
          ) : (
            <>
              New to MistriQ?{' '}
              <Link to="/login" search={{ mode: 'register' }}>
                Create an account
              </Link>
            </>
          )}
        </p>
        {register ? (
          <p className="auth-privacy">
            <Link to="/support/$slug" params={{ slug: 'privacy-policy' }}>
              Privacy policy
            </Link>
          </p>
        ) : null}
      </section>
      <Link className="auth-back" to="/">
        <ArrowLeft size={14} aria-hidden="true" /> Back to MistriQ home
      </Link>
    </main>
  );
}

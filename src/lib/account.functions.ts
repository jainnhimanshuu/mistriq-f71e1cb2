import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { currentUser, endSession, post, userAfterSignIn } from './account.server';
import type { AccountResult, AccountUser } from './account';

const signIn$ = z.object({ email: z.string().trim().email().max(200), password: z.string().min(1).max(200) });
const signUp$ = z.object({ fullName: z.string().trim().min(1).max(120), email: z.string().trim().email().max(200), password: z.string().min(8).max(200) });
const apiError = z.object({ error: z.object({ code: z.string().optional(), message: z.string().optional() }) });
const unreachable = 'MistriQ accounts could not be reached. Please try again in a moment.';

async function finish(response: Response, fallback: string): Promise<AccountResult> {
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const parsed = apiError.safeParse(body);
    const known = response.status === 401 || response.status === 409 || response.status === 400;
    return { ok: false, message: (known && parsed.success && parsed.data.error.message) || fallback };
  }
  const user = await userAfterSignIn(body);
  return user ? { ok: true, user } : { ok: false, message: unreachable };
}

export const signIn = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => signIn$.parse(input))
  .handler(async ({ data }): Promise<AccountResult> => {
    try {
      return await finish(await post('/auth/login', { email: data.email, password: data.password }), 'We could not log you in. Please check your details and try again.');
    } catch {
      return { ok: false, message: unreachable };
    }
  });

export const signUp = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => signUp$.parse(input))
  .handler(async ({ data }): Promise<AccountResult> => {
    try {
      return await finish(
        await post('/auth/register', { email: data.email, password: data.password, full_name: data.fullName }),
        'We could not create the account. If you already have one, log in instead.',
      );
    } catch {
      return { ok: false, message: unreachable };
    }
  });

export const getAccount = createServerFn({ method: 'GET' }).handler(async (): Promise<{ user: AccountUser | null }> => {
  setResponseHeader('Cache-Control', 'private, no-store');
  return { user: await currentUser() };
});

export const signOut = createServerFn({ method: 'POST' }).handler(async (): Promise<{ ok: true }> => {
  await endSession();
  return { ok: true };
});

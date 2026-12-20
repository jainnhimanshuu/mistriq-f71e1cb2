import { deleteCookie, getCookie, setCookie } from '@tanstack/react-start/server';
import { z } from 'zod';
import { MISTRIQ_API } from './mistriq';
import type { AccountUser } from './account';

const ACCESS = 'mq_access';
const REFRESH = 'mq_refresh';
// The preview runs in a frame, which drops SameSite=Lax cookies.
const cookie = { httpOnly: true, secure: true, sameSite: 'none', path: '/' } as const;
const tokens = z.object({ access_token: z.string().min(1), refresh_token: z.string().min(1) });
const profile = z.object({ email: z.string().nullish(), full_name: z.string().nullish(), name: z.string().nullish(), phone: z.string().nullish() });

export function storeTokens(body: unknown): boolean {
  const parsed = tokens.safeParse(body);
  if (!parsed.success) return false;
  setCookie(ACCESS, parsed.data.access_token, { ...cookie, maxAge: 60 * 60 * 24 });
  setCookie(REFRESH, parsed.data.refresh_token, { ...cookie, maxAge: 60 * 60 * 24 * 30 });
  return true;
}
export function clearTokens() {
  deleteCookie(ACCESS, cookie);
  deleteCookie(REFRESH, cookie);
}
export async function post(path: string, body: unknown, bearer?: string) {
  return fetch(`${MISTRIQ_API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
}
async function me(access: string): Promise<AccountUser | 'expired' | null> {
  const response = await fetch(`${MISTRIQ_API}/auth/me`, { headers: { Authorization: `Bearer ${access}` }, signal: AbortSignal.timeout(20000) });
  if (response.status === 401) return 'expired';
  if (!response.ok) return null;
  const parsed = profile.safeParse(await response.json());
  if (!parsed.success) return null;
  const email = parsed.data.email ?? '';
  return { email, name: parsed.data.full_name || parsed.data.name || email || parsed.data.phone || '' };
}
/** The signed-in person, verified with the original MistriQ service on every call; renews an expired session once. */
export async function currentUser(): Promise<AccountUser | null> {
  const access = getCookie(ACCESS);
  const refresh = getCookie(REFRESH);
  if (!access && !refresh) return null;
  try {
    const first = access ? await me(access) : 'expired';
    if (first !== 'expired') return first;
    if (!refresh) return null;
    const renewed = await post('/auth/refresh', { refresh_token: refresh });
    if (!renewed.ok) {
      clearTokens();
      return null;
    }
    const body: unknown = await renewed.json();
    if (!storeTokens(body)) return null;
    const again = await me(tokens.parse(body).access_token);
    return again === 'expired' ? null : again;
  } catch {
    return null;
  }
}
export async function endSession() {
  const access = getCookie(ACCESS);
  const refresh = getCookie(REFRESH);
  clearTokens();
  if (access && refresh) await post('/auth/logout', { refresh_token: refresh }, access).catch(() => undefined);
}
export async function userAfterSignIn(body: unknown): Promise<AccountUser | null> {
  const parsed = tokens.safeParse(body);
  if (!parsed.success || !storeTokens(body)) return null;
  const user = await me(parsed.data.access_token).catch(() => null);
  return user && user !== 'expired' ? user : null;
}

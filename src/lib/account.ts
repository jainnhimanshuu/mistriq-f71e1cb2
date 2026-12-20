import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { getAccount } from './account.functions';

export const signInInput = z.object({ email: z.string().trim().email().max(200), password: z.string().min(1).max(200) });
/** The original MistriQ service requires passwords of at least 8 characters. */
export const signUpInput = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  password: z.string().min(8).max(200),
});
export type AccountUser = { email: string; name: string };
export type AccountResult = { ok: true; user: AccountUser } | { ok: false; message: string };

export const accountQuery = queryOptions({ queryKey: ['account'], queryFn: () => getAccount(), staleTime: 60 * 1000 });

import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { MISTRIQ_API } from './mistriq';
export const chatInput = z.object({message:z.string().trim().min(1).max(3000), history:z.array(z.object({role:z.enum(['user','assistant']),content:z.string().max(12000)})).max(20), guestId:z.string().min(1).max(100)});
const replySchema = z.object({content:z.string().default(''),suggestions:z.array(z.object({label:z.string(),message:z.string()})).default([]),degraded:z.boolean().optional(),gate:z.unknown().optional()});
export type MistriResult = {ok:true;content:string;suggestions:{label:string;message:string}[];degraded:boolean} | {ok:false;message:string;signIn:boolean};
export const askMistri = createServerFn({method:'POST'}).inputValidator((input: unknown)=>chatInput.parse(input)).handler(async ({data}):Promise<MistriResult> => {
 try {
  const response=await fetch(`${MISTRIQ_API}/assistant/guest/chat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:data.message,history:data.history,guest_id:data.guestId}),signal:AbortSignal.timeout(45000)});
  if(!response.ok) return {ok:false,message:response.status===429?'Mistri is receiving many questions. Please try again shortly.':response.status===401||response.status===403?'Continue on MistriQ to sign in and keep planning.':'Mistri is temporarily unavailable. Please try again.',signIn:response.status===401||response.status===403};
  const parsed=replySchema.safeParse(await response.json());
  if(!parsed.success) return {ok:false,message:'Mistri returned an unexpected answer. Please try again.',signIn:false};
  if(!parsed.data.content.trim()) return {ok:false,message:'Continue on MistriQ to sign in and get more guidance.',signIn:true};
  return {ok:true,content:parsed.data.content,suggestions:parsed.data.suggestions,degraded:parsed.data.degraded??false};
 } catch {return {ok:false,message:'Mistri could not be reached. Please try again, or continue on the MistriQ website.',signIn:false};}
});

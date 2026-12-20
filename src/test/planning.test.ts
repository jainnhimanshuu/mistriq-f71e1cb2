import { describe,it,expect } from 'vitest';
import { buildPlanningPrompt } from '@/lib/planning';
import { chatInput } from '@/lib/mistri.functions';
describe('home planning guidance',()=>{
 it('passes homeowner requirements without inventing budget',()=>{const p=buildPlanningPrompt({goal:'Build a new home',city:'Nashik',area:'1500',bedrooms:'3',floors:'G+1',style:'Modern',budget:''});expect(p).toContain('Nashik');expect(p).toContain('1500 sq ft');expect(p).toContain('3 bedrooms and G+1 floors');expect(p).toContain('My budget is not decided.');});
 it('preserves provided budget',()=>{expect(buildPlanningPrompt({goal:'Renovate my home',city:'Pune',area:'1200',bedrooms:'2',floors:'Ground only',style:'Warm & natural',budget:'₹30–50 lakh'})).toContain('My budget is ₹30–50 lakh.');});
 it('rejects empty and oversized assistant requests',()=>{expect(chatInput.safeParse({message:' ',history:[],guestId:'test'}).success).toBe(false);expect(chatInput.safeParse({message:'a'.repeat(3001),history:[],guestId:'test'}).success).toBe(false);});
});

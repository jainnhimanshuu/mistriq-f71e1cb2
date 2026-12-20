import hero from '@/assets/hero.asset.json';
import blueprint from '@/assets/blueprint.asset.json';
import architect from '@/assets/architect.asset.json';
import living from '@/assets/living.asset.json';
import construction from '@/assets/construction.asset.json';
import completed from '@/assets/completed.asset.json';
export const MISTRIQ_SITE = 'https://mistriq-ai-production.up.railway.app';
export const MISTRIQ_API = 'https://backend-production-b2353.up.railway.app/api/v1';
export const images = {hero: hero.url, blueprint: blueprint.url, architect: architect.url, living: living.url, construction: construction.url, completed: completed.url};
export function pageHead(title: string, description: string, image?: string) {
 return {meta: [{title}, {name:'description',content:description}, {property:'og:title',content:title}, {property:'og:description',content:description}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}, ...(image?.startsWith('https://') ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : [])]};
}

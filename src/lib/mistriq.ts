const hero = { url: '/images/mistriq-hero.png' };
const blueprint = { url: '/images/mistriq-blueprint.png' };
const architect = { url: '/images/mistriq-architect.png' };
const living = { url: '/images/mistriq-living.png' };
const construction = { url: '/images/mistriq-construction.png' };
const completed = { url: '/images/mistriq-completed.png' };
export const MISTRIQ_SHOP = 'https://mvp.mistriq.com';
export const MISTRIQ_SITE = 'https://mistriq-ai-production.up.railway.app';
export const MISTRIQ_API = 'https://backend-production-b2353.up.railway.app/api/v1';
export const images = {hero: hero.url, blueprint: blueprint.url, architect: architect.url, living: living.url, construction: construction.url, completed: completed.url};
export function pageHead(title: string, description: string, image?: string) {
 return {meta: [{title}, {name:'description',content:description}, {property:'og:title',content:title}, {property:'og:description',content:description}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}, ...(image?.startsWith('https://') ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : [])]};
}

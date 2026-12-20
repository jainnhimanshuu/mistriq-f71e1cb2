import data from './support-data.json';

export type SupportBlock = { type: 'p'; text: string } | { type: 'table'; head: string[]; rows: string[][] };
export type SupportSection = { number: string; heading: string; blocks: SupportBlock[] };
export type SupportDoc = {
  slug: string;
  title: string;
  intro: string[];
  sections: SupportSection[];
  contact: { title: string; text: string[]; emails: string[]; related: string[] };
};

/** Help and policy pages, mirrored word for word from the original MistriQ site. */
const docs = data as Record<string, SupportDoc>;
export const supportOrder = ['help-center', 'delivery-policy', 'return-refund-policy', 'privacy-policy', 'cookie-policy'];
export function getSupportDoc(slug: string): SupportDoc | undefined {
  return docs[slug];
}
export function supportTitle(slug: string): string {
  return docs[slug]?.title ?? slug;
}

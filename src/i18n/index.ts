/**
 * Two languages, one site. English lives at /, Tamil at /ta/.
 * Content data: src/data/site.json, with Tamil overrides in src/data/site.ta.json (same shape, translated fields only).
 * Interface text: src/i18n/ui.ts. Tamil is a DRAFT until a native speaker on the client side approves it.
 */
import base from '../data/site.json';
import taOverrides from '../data/site.ta.json';
import { ui } from './ui';

export type Lang = 'en' | 'ta';
export const langs: Lang[] = ['en', 'ta'];
export const htmlLang: Record<Lang, string> = { en: 'en-IN', ta: 'ta-IN' };
export const ogLocale: Record<Lang, string> = { en: 'en_IN', ta: 'ta_IN' };

// The site may be served under a sub-path (the GitHub Pages review build). Every internal link goes through url().
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => BASE + p;
/** The path without the base, as the site sees itself. */
export const sitePath = (u: URL) => (BASE && u.pathname.startsWith(BASE + '/') ? u.pathname.slice(BASE.length) : u.pathname);

export const getLang = (u: URL): Lang => (/^\/ta(\/|$)/.test(sitePath(u)) ? 'ta' : 'en');

// Overrides win; arrays merge item by item so untranslated fields (numbers, ids, images) stay shared.
function merge(a: any, b: any): any {
  if (b === undefined || b === null) return a;
  if (Array.isArray(a)) return a.map((x, i) => merge(x, b[i]));
  if (a && typeof a === 'object') {
    const o: any = { ...a };
    for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]);
    return o;
  }
  return b;
}
const taSite = merge(base, taOverrides) as typeof base;
export const getSite = (lang: Lang): typeof base => (lang === 'ta' ? taSite : base);
export const t = (lang: Lang) => ui[lang];

/** The same page in the other language. */
export const pathFor = (u: URL, lang: Lang, withBase = true) => {
  const p = sitePath(u).replace(/^\/ta(\/|$)/, '/');
  const out = lang === 'ta' ? `/ta${p}` : p;
  return withBase ? url(out) : out;
};
/** Home-page anchors (#estimate, #close-h) stay in the visitor's language. */
export const home = (lang: Lang) => url(lang === 'ta' ? '/ta/' : '/');

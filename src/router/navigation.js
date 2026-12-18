// Tiny client-side router: a few kinds of pages (home, /projets/:slug, /lab and /lab/:slug) don't need a library.
// The URL is the source of truth; navigate() pushes a history entry and tells subscribers.
import { useSyncExternalStore } from 'react';
import { LANG_PARAM, currentLangParam } from '../i18n/languages';

const NAVIGATE_EVENT = 'app:navigate';

const subscribe = (callback) => {
  window.addEventListener('popstate', callback);
  window.addEventListener(NAVIGATE_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(NAVIGATE_EVENT, callback);
  };
};

export const usePathname = () => useSyncExternalStore(subscribe, () => window.location.pathname);

export const projectPath = (slug) => `/projets/${slug}`;

// Slug of a case study URL, or null for any other page
export const projectSlugFrom = (pathname) => pathname.match(/^\/projets\/([^/]+)\/?$/)?.[1] ?? null;

export const LAB_PATH = '/lab';
export const labPath = (slug) => `${LAB_PATH}/${slug}`;

// /lab → { slug: null }, /lab/<slug> → { slug }, any other page → null
export const labRouteFrom = (pathname) => {
  const match = pathname.match(/^\/lab(?:\/([^/]+))?\/?$/);
  return match ? { slug: match[1] ?? null } : null;
};

// Home sections load lazily, so the target may not exist yet: keep looking for a couple of seconds
export const scrollToId = (id, behavior = 'smooth') => {
  const started = performance.now();
  const tryScroll = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior, block: 'start' });
    else if (performance.now() - started < 3000) requestAnimationFrame(tryScroll);
  };
  tryScroll();
};

export const navigate = (to) => {
  const url = new URL(to, window.location.href);
  // Stay in the language the visitor is reading (links themselves carry no ?lang=)
  const lang = currentLangParam();
  if (lang && !url.searchParams.has(LANG_PARAM)) url.searchParams.set(LANG_PARAM, lang);
  const samePage = url.pathname === window.location.pathname;
  if (!samePage || url.hash !== window.location.hash) {
    window.history.pushState(null, '', url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
  }
  if (url.hash) scrollToId(url.hash.slice(1), samePage ? 'smooth' : 'instant');
  else if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
};

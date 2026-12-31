/**
 * Remembers the logo intro only until the page is reloaded: every fresh visit or refresh plays
 * it, while moving around inside the site does not replay it. Visitors who arrive on a case study
 * are already inside the site, so their links home skip it too.
 */
let introSeen = typeof window !== 'undefined' && window.location.pathname !== '/';

// Read once at load: a refresh on a case study must not make its later links home play the intro.
const homeWasRefreshed = typeof window !== 'undefined'
  && window.location.pathname === '/'
  && (window.performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'reload';

export function shouldSkipIntro() {
  // The homepage is also rendered at build time, where there is no window.
  if (typeof window === 'undefined') return false;
  if (introSeen) return true;
  // Section links such as /#contact must land on their section, unless the visitor refreshed there.
  return window.location.hash.length > 1 && !homeWasRefreshed;
}

export function rememberIntroSeen() {
  introSeen = true;
}

export function resetIntroSeen() {
  introSeen = false;
}

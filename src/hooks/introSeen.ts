/**
 * Remembers the logo intro only until the page is reloaded: every fresh visit plays it,
 * while moving back from a case study inside the site does not replay it.
 */
let introSeen = false;

export function shouldSkipIntro() {
  // Section links such as /#contact must land on their section.
  return introSeen || window.location.hash.length > 1;
}

export function rememberIntroSeen() {
  introSeen = true;
}

export function resetIntroSeen() {
  introSeen = false;
}

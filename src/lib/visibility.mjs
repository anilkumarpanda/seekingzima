// Unlisted pages remain available to anyone with their original link.
const unlisted = new Set(['/lab/kassa', '/lab/flipradar']);

/** @param {string} pathname */
export function isListed(pathname) {
  return !unlisted.has(pathname.replace(/\/$/, ''));
}

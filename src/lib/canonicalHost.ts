/**
 * Redirects the retired misspelled LECTURENEX host to the official domain.
 * Returns null for the canonical host and all unrelated/local hosts.
 */
export function getLegacyHostRedirect(currentHref: string, canonicalAppUrl: string): string | null {
  const current = new URL(currentHref);
  const canonical = new URL(canonicalAppUrl);
  const legacyHost = "lecturnex.davoniumtech.com";

  if (current.hostname.toLowerCase() !== legacyHost ||
      current.hostname.toLowerCase() === canonical.hostname.toLowerCase()) {
    return null;
  }

  canonical.pathname = current.pathname;
  canonical.search = current.search;
  canonical.hash = current.hash;
  return canonical.toString();
}

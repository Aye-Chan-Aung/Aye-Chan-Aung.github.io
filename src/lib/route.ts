/** Returns the case-study slug for /projects/<slug>/ paths, or null for the home page. */
export function projectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/)
  return match ? match[1] : null
}

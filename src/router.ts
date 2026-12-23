export type Route =
  | { screen: 'list' }
  | { screen: 'checkin'; jobId: string; variantId?: string }
  | { screen: 'result'; jobId: string; variantId?: string }

// Reads the part of the web address after the "#" and says which screen it means.
// Shapes: job/<id>[/<variant>][/result]. No variant may be called "result".
export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts[0] !== 'job' || !parts[1]) return { screen: 'list' }
  const rest = parts.slice(2)
  const screen = rest.at(-1) === 'result' ? 'result' : 'checkin'
  if (screen === 'result') rest.pop()
  if (rest.length > 1) return { screen: 'list' }
  try {
    const jobId = decodeURIComponent(parts[1])
    return rest.length ? { screen, jobId, variantId: decodeURIComponent(rest[0]) } : { screen, jobId }
  } catch {
    return { screen: 'list' } // a mangled address, like a lone "%"
  }
}

export type Route =
  | { screen: 'list' }
  | { screen: 'checkin'; jobId: string }
  | { screen: 'result'; jobId: string }

// Reads the part of the web address after the "#" and says which screen it means.
export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts[0] !== 'job' || !parts[1]) return { screen: 'list' }
  const jobId = decodeURIComponent(parts[1])
  if (parts.length === 2) return { screen: 'checkin', jobId }
  if (parts.length === 3 && parts[2] === 'result') return { screen: 'result', jobId }
  return { screen: 'list' }
}

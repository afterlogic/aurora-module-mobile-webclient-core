/**
 * Reload URL that stays on the current document and puts the Vue route in the hash.
 * Assigning the route path itself (/mail/...) asks the server for a file it does not have.
 */
export function chunkReloadUrl (locationLike, routeFullPath) {
  const pathname = (locationLike && locationLike.pathname) || '/'
  const search = (locationLike && locationLike.search) || ''
  let hash = routeFullPath || (locationLike && locationLike.hash) || '#/'
  if (hash.charAt(0) !== '#') {
    hash = '#' + (hash.charAt(0) === '/' ? hash : '/' + hash)
  }
  return pathname + search + hash
}

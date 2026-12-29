import types from 'src/utils/types'

export function getApiHost() {
  const apiHost = process.env.API
  if (types.isNonEmptyString(apiHost)) {
    return apiHost.endsWith('/') ? apiHost : apiHost + '/'
  }

  return new URL('./', window.location.href).href
}

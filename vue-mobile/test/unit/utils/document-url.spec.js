import { describe, expect, it, vi } from 'vitest'
import { getApiHost } from 'src/api/helpers'
import { chunkReloadUrl } from 'src/utils/document-url'

describe('getApiHost', () => {
  it.each([
    ['/', '/'],
    ['/mail-cx134/', '/mail-cx134/'],
    ['/mail/#/mail/1/INBOX/', '/mail/'],
    ['/mail-cx134/index.php', '/mail-cx134/'],
  ])('resolves the API base from the page URL %s', (pageUrl, expectedPath) => {
    const originalUrl = window.location.href
    const installPath = document.createElement('meta')
    installPath.name = 'aurora-install-path'
    installPath.content = '/'
    document.head.append(installPath)
    window.history.replaceState(null, '', pageUrl)
    try {
      expect(getApiHost()).toBe(window.location.origin + expectedPath)
    } finally {
      window.history.replaceState(null, '', originalUrl)
      installPath.remove()
    }
  })

  it('uses the configured development API base when present', () => {
    vi.stubEnv('API', 'https://example.test/aurora')
    try {
      expect(getApiHost()).toBe('https://example.test/aurora/')
    } finally {
      vi.unstubAllEnvs()
    }
  })
})

describe('chunkReloadUrl', () => {
  it('keeps the mobile entry and puts the route in the hash', () => {
    expect(chunkReloadUrl({
      pathname: '/',
      search: '?/mobile-version',
      hash: '',
    }, '/mail/1/INBOX/')).toBe('/?/mobile-version#/mail/1/INBOX/')
  })

  it('does not request the route path as a document', () => {
    expect(chunkReloadUrl({
      pathname: '/webmail/',
      search: '?/mobile-version',
    }, '/mail')).toBe('/webmail/?/mobile-version#/mail')
  })
})

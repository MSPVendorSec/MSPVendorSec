import {isIP} from 'node:net'

// Offline checks for common accidental disclosures. A public source and human
// review are still needed for names, incident descriptions and all other prose.
const restrictedHost = /(?:^|\.)(?:localhost|local|internal|intranet|lan|corp|home\.arpa|localdomain|onmicrosoft\.com|sharepoint\.com|chatgpt\.site)$/i
const sensitiveParameter = /^(?:access[_-]?token|api[_-]?key|auth(?:orization)?|client[_-]?secret|credential|jwt|pass(?:word|wd)?|private[_-]?key|refresh[_-]?token|session(?:id)?|sig(?:nature)?|token|x-(?:amz|goog)-(?:signature|credential|security-token))$/i
const credentials = [
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/i,
  /\b(?:github_pat_|gh[pousr]_|sk-(?:proj-)?)[a-zA-Z0-9_-]{20,}/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\b(?:authorization|oai-sites-authorization)\s*:\s*(?:basic|bearer)\s+\S+/i,
  /\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|private[_-]?key|password|[A-Z_]+_TOKEN)\s*[:=]\s*["']?[a-zA-Z0-9+/._=-]{8,}/i
]
const localData = /(?:\bfile:\/\/|\b[A-Z]:[\\/](?:Users|Documents and Settings)[\\/]|(?:^|\s)\/(?:Users|home)\/[^\s/]+\/|\bappgprj_[a-z0-9]{8,}|\b[a-z0-9-]+\.chatgpt\.site\b)/i
const contact = /\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/i
const internalContext = /\b(?:tenant[_-]?id|client[_-]?secret|customer[_-]?id|internal[_-]?notes?)\s*[:=]\s*\S/i

function reject(file, reason) {
  // Don't echo a potentially private value into the public build logs.
  throw new Error(file + ': public release blocked (' + reason + ')')
}

export function publicLink(value, file) {
  let url
  try { url = new URL(value) } catch { reject(file, 'invalid source URL') }
  const host = url.hostname.replace(/\.$/, '')
  if (url.protocol !== 'https:' || url.username || url.password || /[\s\\<>"\u0000-\u001f]/.test(value))
    reject(file, 'use an HTTPS source without embedded credentials')
  if (!host.includes('.') || isIP(host) || host.startsWith('[') || restrictedHost.test(host))
    reject(file, 'use a public source hostname')
  // Public help articles are valid citations. Support workspaces, tickets
  // and their attachments stay private, including on custom help domains.
  let path = url.pathname
  try {
    for (let i=0; i<3 && /%[a-f0-9]{2}/i.test(path); i++) path = decodeURIComponent(path)
  } catch { reject(file, 'invalid source path') }
  path = path.replaceAll('\\', '/').replace(/\/+/g, '/')
  if (/\/(?:agent\/(?:tickets|requests|users|organizations)|(?:api\/v\d+\/|hc\/(?:[^/]+\/)?)?(?:tickets|requests)\/\d+|attachments\/token|(?:hc\/)?(?:[a-z-]+\/)?article_attachments\/\d+)(?:\/|$)/i.test(path) ||
      (/(^|\.)zendesk\.com$/i.test(host) && /^\/(?:agent|access|auth|attachments|api|hc\/(?:[^/]+\/)?(?:requests|attachments))(\/|$)/i.test(path))) {
    reject(file, 'restricted support or attachment link')
  }
  for (const params of [url.searchParams, new URLSearchParams(url.hash.slice(1))]) {
    for (const key of params.keys()) if (sensitiveParameter.test(key)) reject(file, 'credential or signed URL')
  }
}

export function checkForSecrets(text, file) {
  if (credentials.some(rule => rule.test(text))) reject(file, 'possible credential')
  if (localData.test(text) || internalContext.test(text)) reject(file, 'private workspace or internal identifier')
  if (contact.test(text)) reject(file, 'use a public contact page instead of an email address')
}

export function publicText(text, file) {
  checkForSecrets(text, file)
  for (const match of text.matchAll(/\bhttps?:\/\/[^\s<>"']+/gi)) {
    const link = match[0].replace(/[.,;)\]]+$/, '')
    publicLink(link, file)
  }
}

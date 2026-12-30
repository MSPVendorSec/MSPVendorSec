import {test} from 'node:test'
import assert from 'node:assert/strict'
import {publicLink, publicText} from '../scripts/public-content.mjs'
import app from '../dist/server/index.js'

test('reject local addresses, private workspaces and signed links without logging the value', () => {
  for (const value of [
    'https://public-example.zendesk.com/agent/tickets/654',
    'https://public-example.zendesk.com/hc/en-us/requests/123',
    'https://help.example.org//agent/tickets/321',
    'https://help.example.org/agent%252Ftickets%252F42',
    'https://help.example.org/api/v2/tickets/212',
    'https://help.example.org/attachments/token/example',
    'https://example.zendesk.com/attachments/file',
    'https://localhost/help', 'http://example.org', 'https://127.1/', 'https://[::1]/',
    'https://support.local./', 'https://portal.internal/help', 'https://private.sharepoint.com/files',
    'https://user:private@example.org/', 'https://example.org/report?sig=not-a-real-secret',
    'https://example.org/report?access%5Ftoken=not-a-real-secret', 'https://example.org/#token=example'
  ]) {
    assert.throws(() => publicLink(value,'fixture'), err =>
      err.message.startsWith('fixture: public release blocked') && !err.message.includes(value))
    assert.throws(() => publicText('Source ' + value, 'fixture'), /public release blocked/)
  }
  publicLink('https://public-example.zendesk.com/hc/en-us/articles/987-public-notice','fixture')
  publicLink('https://vendor.example.org/news?id=123#timeline','fixture')
  publicText('See https://vendor.example.org/en/Home/ for the public service status.', 'fixture')
})

test('reject accidental private material while allowing public reporting on credential incidents', () => {
  for (const value of [
    'Contact someone@example.org', 'Internal_notes: confidential', 'tenant_id: example-id',
    'Source C:\\Users\\example\\local.txt', 'file:///home/example/source',
    'key ' + 'github_pat_' + 'x'.repeat(30), 'Authorization: Bearer example-placeholder',
    '-----BEGIN PRIVATE KEY-----', 'CLIENT_SECRET=' + 'x'.repeat(24)
  ]) {
    assert.throws(() => publicText(value,'fixture'), err =>
      err.message.startsWith('fixture: public release blocked') && !err.message.includes(value))
  }
  publicText('A stolen API key was revoked. The vendor published a password reset notice.', 'fixture')
})

test('the public Worker exposes only the built directory and reviewed API routes', async () => {
  for (const path of ['/.env','/.git/config','/.openai/hosting.json','/wrangler.jsonc','/archive/',
    '/content/directory.yaml','/scripts/build.mjs','/dist/server/index.js','/preview/MSP-incidents.csv']) {
    const res=await app.fetch(new Request('https://example.org'+path))
    assert.equal(res.status,404,path)
  }
  const meta=await app.fetch(new Request('https://example.org/api/v1/meta'))
  assert.equal(meta.status,200)
  assert.equal(meta.headers.get('x-directory-revision'), process.env.WORKERS_CI_COMMIT_SHA || null)
})

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, dependencies = {}) {
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
  const exports = {};
  vm.runInNewContext(source, { exports, require: name => dependencies[name] || require(name), Request, Response, URL });
  return exports;
}
const schema = load('lib/contact.ts');
const valid = { name: 'Test Visitor', phone: '+91 9000000000', email: 'visitor@example.com', practice: 'Banking & Finance', description: 'A fictional test enquiry for validation.', website: '' };
const request = (body, origin = 'https://example.com') => new Request('https://example.com/api/contact', {
  method: 'POST', headers: { 'Content-Type': 'application/json', origin }, body: typeof body === 'string' ? body : JSON.stringify(body),
});
function route(configured, deliver = async () => {}) {
  return load('app/api/contact/route.ts', { '../../../lib/contact': schema, '../../../lib/contact-mail': { mailIsConfigured: () => configured, deliverEnquiry: deliver } });
}
test('invalid and unknown-practice submissions never reach delivery', async () => {
  let calls = 0; const api = route(true, async () => calls++);
  for (const fields of [{ email: 'invalid' }, { description: 'short' }, { phone: 'abc' }, { practice: 'Unknown practice' }]) {
    assert.equal((await api.POST(request({ ...valid, ...fields }))).status, 400);
  }
  assert.equal(calls, 0);
});
test('unconfigured email returns a useful failure, never a success', async () => {
  const response = await route(false).POST(request(valid));
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /temporarily unavailable/);
});
test('success is returned only after the mail adapter resolves', async () => {
  let delivered;
  const response = await route(true, async data => { delivered = data; }).POST(request(valid));
  assert.equal(response.status, 200);
  assert.equal(delivered.email, valid.email);
  assert.equal(delivered.description, valid.description);
});
test('delivery failure is not reported as success', async () => {
  const response = await route(true, async () => { throw new Error('SMTP unavailable'); }).POST(request(valid));
  assert.equal(response.status, 502);
  assert.match((await response.json()).message, /could not be sent/);
});
test('foreign origins and bot submissions never invoke mail', async () => {
  let calls = 0; const api = route(true, async () => calls++);
  assert.equal((await api.POST(request(valid, 'https://other.example'))).status, 403);
  assert.equal((await api.POST(request({ ...valid, website: 'spam' }))).status, 400);
  assert.equal(calls, 0);
});
test('malformed and oversized payloads are rejected', async () => {
  const api = route(false);
  assert.equal((await api.POST(request('{broken'))).status, 400);
  assert.equal((await api.POST(request('x'.repeat(17000)))).status, 413);
});

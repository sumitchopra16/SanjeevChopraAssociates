const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, env = {}, dependencies = {}) {
  const exports = {};
  const result = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  vm.runInNewContext(result.outputText, { exports, URL, process: { env }, require: name => dependencies[name] || require(name) });
  return exports;
}
test('production canonical and graph use the configured origin consistently', () => {
  const site = load('lib/site.ts', { SITE_URL: 'https://www.advocatesanjeevchopra.com/ignored/path' });
  assert.equal(site.siteUrl, 'https://www.advocatesanjeevchopra.com');
  assert.equal(site.noIndex, false);
  for (const node of site.structuredData['@graph']) assert.ok(node['@id'].startsWith(site.siteUrl));
  const offices = site.structuredData['@graph'].filter(node => node['@type'] === 'LegalService');
  assert.equal(offices.length, 2);
  assert.equal(offices[0].address.postalCode, '110075');
  assert.equal(offices[1].address.postalCode, '110032');
  assert.ok(!JSON.stringify(site.structuredData).includes('aggregateRating'));
});
test('preview and demo builds cannot accidentally request search indexing', () => {
  for (const env of [{ VERCEL_ENV: 'preview' }, { SITE_NOINDEX: 'true' }, { SITE_URL: 'https://demo1.soraksh.com' }]) {
    const site = load('lib/site.ts', env);
    assert.equal(site.noIndex, true);
    const sitemap = load('app/sitemap.ts', env, { '../lib/site': site }).default();
    assert.equal(sitemap.length, 0);
    const robots = load('app/robots.ts', env, { '../lib/site': site }).default();
    assert.equal(robots.rules.allow, '/'); // Crawlers must be able to see the page's noindex tag.
    assert.equal(robots.sitemap, undefined);
  }
});
test('single-page sitemap contains only the real root, never fragment URLs', () => {
  const site = load('lib/site.ts');
  const sitemap = load('app/sitemap.ts', {}, { '../lib/site': site }).default();
  assert.equal(sitemap.length, 1);
  assert.equal(sitemap[0].url, 'https://www.advocatesanjeevchopra.com/');
  const robots = load('app/robots.ts', {}, { '../lib/site': site }).default();
  assert.equal(robots.sitemap, 'https://www.advocatesanjeevchopra.com/sitemap.xml');
});

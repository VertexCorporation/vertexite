const { test } = require('node:test');
const assert = require('node:assert/strict');
const routes = require('../_routes.json');
const origin = 'https://vertexishere.com';

test('join-us selects the localized recruitment page', async () => {
  const { default: worker } = await import('../_worker.js');
  for (const path of ['/join-us', '/join-us/', '/join-us.html']) {
    assert.ok(routes.include.includes(path));
    for (const [language, target] of [
      ['tr-TR,tr;q=0.9,en;q=0.8', '/tr/aramiza-katil'],
      ['sv, en;q=0.3, de-DE;q=0.8', '/de/join-us'],
      ['pt-BR', '/pt/join-us'],
      ['tr;q=0,sv', '/en/join-us'],
      ['', '/en/join-us'],
    ]) {
      const query = '?utm_source=story&ref=a%20b';
      const response = await worker.fetch(new Request(origin + path + query, {
        headers: { 'Accept-Language': language },
      }));
      assert.equal(response.status, 302);
      assert.equal(response.headers.get('Location'), origin + target + query);
      assert.equal(response.headers.get('Vary'), 'Accept-Language');
      assert.match(response.headers.get('Cache-Control'), /no-store/);
    }
  }
});

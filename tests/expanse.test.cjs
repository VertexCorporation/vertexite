const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const test = require('node:test');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');
const languages = ['ar', 'az', 'de', 'en', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko', 'nl', 'pt', 'ru', 'tr', 'zh'];
const worker = import('data:text/javascript;base64,' + Buffer.from(read('_worker.js')).toString('base64'));
const origin = 'https://vertexishere.com';

test('the public Research URL negotiates all Expanse languages', async () => {
  const {default: site} = await worker;
  assert.ok(JSON.parse(read('_routes.json')).include.includes('/research'));
  for (const lang of languages) {
    const response = await site.fetch(new Request(origin + '/research', {
      headers: {'Accept-Language': lang + '-XX,en;q=0.1'},
    }));
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), origin + '/' + lang + '/research');
    assert.equal(response.headers.get('vary'), 'Accept-Language');
  }

  const resolve = async (path, preferences) => {
    const response = await site.fetch(new Request(origin + path, {
      method: 'HEAD',
      headers: {'Accept-Language': preferences},
    }));
    return response.headers.get('location');
  };
  assert.equal(await resolve('/research/?lang=tr&utm_source=launch', 'de'), origin + '/tr/research?utm_source=launch');
  assert.equal(await resolve('/research.html', 'fr;q=0.4, zh-TW;q=0.9, tr;q=0'), origin + '/zh/research');
  assert.equal(await resolve('/research?lang=unsupported', 'sv,ko;q=0'), origin + '/en/research');
});

test('every Expanse locale has the booking widget and a direct booking link', () => {
  for (const lang of languages) {
    const page = read(lang + '/research.html');
    assert.match(page, /<h1 id="expanse-title">VERTEX EXPANSE<\/h1>/);
    assert.match(page, /id="expanse-calendar"/);
    assert.match(page, /src="\/js\/expanse-booking.js"/);
    assert.match(page, /href="https:\/\/cal.com\/team\/vertex\/expanse"/);
    assert.doesNotMatch(page, /<form\b/);
    const joinPage = read(lang + (lang === 'tr' ? '/aramiza-katil.html' : '/join-us.html'));
    assert.match(joinPage, new RegExp('href="/' + lang + '/research"[^>]*>[^<]*Vertex Expanse'));
  }
});

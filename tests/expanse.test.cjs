const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const test = require('node:test');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');
const languages = ['ar', 'az', 'de', 'en', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko', 'nl', 'pt', 'ru', 'tr', 'zh'];
const worker = import('data:text/javascript;base64,' + Buffer.from(read('_worker.js')).toString('base64'));
const origin = 'https://vertexishere.com';

test('the public Expanse URL negotiates all Expanse languages', async () => {
  const {default: site} = await worker;
  assert.ok(JSON.parse(read('_routes.json')).include.includes('/expanse'));
  for (const lang of languages) {
    const response = await site.fetch(new Request(origin + '/expanse', {
      headers: {'Accept-Language': lang + '-XX,en;q=0.1'},
    }));
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), origin + '/' + lang + '/expanse');
    assert.equal(response.headers.get('vary'), 'Accept-Language');
  }

  const resolve = async (path, preferences) => {
    const response = await site.fetch(new Request(origin + path, {
      method: 'HEAD',
      headers: {'Accept-Language': preferences},
    }));
    return response.headers.get('location');
  };
  assert.equal(await resolve('/expanse/?lang=tr&utm_source=launch', 'de'), origin + '/tr/expanse?utm_source=launch');
  assert.equal(await resolve('/expanse.html', 'fr;q=0.4, zh-TW;q=0.9, tr;q=0'), origin + '/zh/expanse');
  assert.equal(await resolve('/expanse?lang=unsupported', 'sv,ko;q=0'), origin + '/en/expanse');
  assert.equal(await resolve('/research?lang=tr', 'en'), origin + '/tr/expanse');
  for (const suffix of ['', '/', '.html']) {
    const legacy = await site.fetch(new Request(origin + '/tr/research' + suffix + '?utm_source=launch', {
      headers: {'Accept-Language': 'en'},
    }));
    assert.equal(legacy.status, 301);
    assert.equal(legacy.headers.get('location'), origin + '/tr/expanse?utm_source=launch');
  }
});

test('every Expanse locale has the booking widget and a direct booking link', () => {
  for (const lang of languages) {
    const page = read(lang + '/expanse.html');
    assert.match(page, /<h1 id="expanse-title">VERTEX EXPANSE<\/h1>/);
    assert.match(page, /id="expanse-calendar"/);
    const canonical = origin + '/' + lang + '/expanse';
    assert.ok(page.includes('<link rel="canonical" href="' + canonical + '">'));
    assert.ok(page.includes('<meta property="og:url" content="' + canonical + '">'));
    assert.doesNotMatch(page, /href="[^"]*\/research/);
    assert.match(page, /src="\/js\/expanse-booking.js"/);
    assert.match(page, /href="https:\/\/cal.com\/team\/vertex\/expanse"/);
    assert.doesNotMatch(page, /<form\b/);
    const joinPage = read(lang + (lang === 'tr' ? '/aramiza-katil.html' : '/join-us.html'));
    assert.match(joinPage, new RegExp('href="/' + lang + '/expanse"[^>]*>[^<]*Vertex Expanse'));
  }
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const Security = require(path.join(ROOT, 'dunya', 'src', 'security.js'));

function loadDunyaModules() {
  const sandbox = { window: { YasamDunya: { Security } } };
  const read = (f) => fs.readFileSync(path.join(ROOT, 'dunya', 'src', f), 'utf8');
  vm.runInNewContext(read('config.js'), sandbox, { filename: 'config.js' });
  vm.runInNewContext(read('chapters.js'), sandbox, { filename: 'chapters.js' });
  return sandbox.window.YasamDunya;
}

test('security.js edge cases: HTML escaping, name sanitization, hex color, and prototype pollution defense', () => {
  assert.equal(Security.escapeHtml('<script>alert("xss")</script>& me'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;&amp; me');
  assert.equal(Security.escapeHtml("it's 'test'"), 'it&#39;s &#39;test&#39;');
  assert.equal(Security.escapeHtml(null), '');
  assert.equal(Security.escapeHtml(undefined), '');
  assert.equal(Security.escapeHtml(123), '123');
  assert.equal(Security.escapeHtml(false), 'false');

  assert.equal(Security.sanitizePlayerName('  \u0000Bob\u0007  '), 'Bob');
  assert.equal(Security.sanitizePlayerName('', 'Default'), 'Default');
  assert.equal(Security.sanitizePlayerName(123, 'Fallback'), 'Fallback');
  assert.equal(Security.sanitizePlayerName('A'.repeat(30), 'Fallback', 10), 'AAAAAAAAAA');
  assert.equal(Security.sanitizePlayerName('   '), 'Gezgin');

  assert.equal(Security.sanitizeHexColor('invalid'), '#38bdf8');
  assert.equal(Security.sanitizeHexColor('#FF0000', ['#ff0000']), '#ff0000');
  assert.equal(Security.sanitizeHexColor('#123456', ['#ff0000'], '#000000'), '#000000');
  assert.equal(Security.sanitizeHexColor(123), '#38bdf8');

  const malicious = JSON.parse('{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"valid":123}');
  const cleaned = Security.stripDangerousKeys(malicious);
  assert.equal(cleaned.valid, 123);
  assert.equal(Object.prototype.polluted, undefined);
  assert.equal(cleaned.__proto__, undefined);
  assert.equal(cleaned.constructor, undefined);

  assert.equal(Security.clampNum(10, 5, 0, 20), 10);
  assert.equal(Security.clampNum(-5, 5, 0, 20), 0);
  assert.equal(Security.clampNum(25, 5, 0, 20), 20);
  assert.equal(Security.clampNum(NaN, 5, 0, 20), 5);
  assert.equal(Security.clampNum('abc', 5, 0, 20), 5);
  assert.equal(Security.clampNum(null, 5, 0, 20), 5);

  assert.equal(Security.clampInt(10.7, 5, 0, 20), 10);
  assert.equal(Security.clampInt('abc', 5, 0, 20), 5);

  const parsed = Security.safeJsonParse('{"a":1}', null);
  assert.equal(parsed.a, 1);
  assert.equal(Security.safeJsonParse('invalid json', 'fallback'), 'fallback');
  assert.equal(Security.safeJsonParse('', 'fallback'), 'fallback');
});

test('config.js and chapters.js structure and invariants', () => {
  const YD = loadDunyaModules();

  assert.ok(YD.WORLD_W > 0 && YD.WORLD_H > 0);
  assert.ok(Array.isArray(YD.SEASONS) && YD.SEASONS.length === 4);
  assert.ok(Array.isArray(YD.WEATHERS) && YD.WEATHERS.length === 4);

  assert.ok(Array.isArray(YD.CAREERS) && YD.CAREERS.length > 0);
  assert.equal(YD.getCareer(1).title, YD.CAREERS[0].title);
  assert.equal(YD.getCareer(100).title, YD.CAREERS[YD.CAREERS.length - 1].title);

  assert.ok(Array.isArray(YD.CHAPTERS) && YD.CHAPTERS.length > 0);
  assert.equal(YD.VICDAN_HEAVEN, 30);
  assert.ok(Array.isArray(YD.CHAPTER_SLOTS) && YD.CHAPTER_SLOTS.length === 6);

  YD.CHAPTERS.forEach((ch) => {
    assert.ok(ch.id && typeof ch.id === 'string');
    assert.ok(ch.name && (Array.isArray(ch.name) || typeof ch.name === 'string'));
    if (ch.biomes) {
      assert.equal(typeof ch.biomes, 'object');
    }
  });

  assert.ok(Array.isArray(YD.SHOP_ITEMS) && YD.SHOP_ITEMS.length > 0);
  YD.SHOP_ITEMS.forEach((item) => {
    assert.ok(item.id && typeof item.id === 'string');
    assert.ok(typeof item.price === 'number' && item.price >= 0);
  });
});

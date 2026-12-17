'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadI18n(storage = {}) {
  const localStorage = {
    getItem(key) { return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null; },
    setItem(key, value) { storage[key] = String(value); }
  };
  const sandbox = {
    window: { YasamDunya: { Security: { getSafeStorage: () => localStorage } }, localStorage },
    navigator: { language: 'en-US' }
  };
  const source = fs.readFileSync(path.join(__dirname, '..', 'dunya', 'src', 'i18n.js'), 'utf8');
  vm.runInNewContext(source, sandbox, { filename: 'dunya/src/i18n.js' });
  return { i18n: sandbox.window.YasamDunya.I18N, storage };
}

test('i18n defaults to English, translates known UI strings, and persists valid changes', () => {
  const { i18n, storage } = loadI18n();
  assert.equal(i18n.getLang(), 'en');
  assert.equal(i18n.tr('KARAKTER ADIN'), 'CHARACTER NAME');

  i18n.setLang('tr');
  assert.equal(i18n.getLang(), 'tr');
  assert.equal(storage.yasam_maratonu_lang_v10, 'tr');
  assert.equal(i18n.tr('KARAKTER ADIN'), 'KARAKTER ADIN');
});

test('i18n restores only supported persisted languages and rejects invalid values', () => {
  const storage = { yasam_maratonu_lang_v10: 'tr' };
  const { i18n } = loadI18n(storage);
  assert.equal(i18n.getLang(), 'tr');
  i18n.setLang('de');
  assert.equal(i18n.getLang(), 'tr');
  assert.equal(storage.yasam_maratonu_lang_v10, 'tr');
});

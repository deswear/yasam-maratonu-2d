'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const Security = require(path.join(__dirname, '..', 'dunya', 'src', 'security.js'));

test('Security.sanitizeAudioPrefs handles boundary inputs, fallback values, and station filters', () => {
  assert.equal(Security.sanitizeAudioPrefs(null, ['city']), null);
  assert.equal(Security.sanitizeAudioPrefs('invalid json', ['city']), null);
  assert.equal(Security.sanitizeAudioPrefs('[]', ['city']), null);

  const parsed = Security.sanitizeAudioPrefs(
    JSON.stringify({
      muted: true,
      musicOn: false,
      musicVol: 2.5,
      ambienceVol: -0.5,
      sfxVol: 'invalid',
      station: 'city',
      __proto__: { polluted: true }
    }),
    ['city', 'forest']
  );

  assert.equal(parsed.muted, true);
  assert.equal(parsed.musicOn, false);
  assert.equal(parsed.musicVol, 1);
  assert.equal(parsed.ambienceVol, 0);
  assert.equal(parsed.sfxVol, undefined);
  assert.equal(parsed.station, 'city');
  assert.equal(Object.prototype.polluted, undefined);

  const invalidStation = Security.sanitizeAudioPrefs({ station: 'unknown' }, ['city']);
  assert.equal(invalidStation.station, undefined);
});

test('Security.sanitizeSaveData filters safe dynamic IDs and blocks dangerous keys for photos and pets', () => {
  const dummyCfg = {
    WORLD_W: 4600,
    WORLD_H: 3600,
    CHAPTERS: [{}],
    CHAPTER_RENTS: [0],
    CITY_MARKETS: [{}],
    CHAPTER_STAT_KEYS: [],
    VICDAN_KEYS: []
  };

  const inputData = {
    playerName: 'Tester',
    photosTaken: ['photo_1', '__proto__', 'constructor', 'invalid space!', 'a'.repeat(50), 'photo_2'],
    animalFriends: ['cat_1', 'dog_2', '__proto__', 'invalid@char']
  };

  const sanitized = Security.sanitizeSaveData(JSON.stringify(inputData), dummyCfg);

  assert.ok(sanitized.photosTaken instanceof Set);
  assert.equal(sanitized.photosTaken.size, 2);
  assert.ok(sanitized.photosTaken.has('photo_1'));
  assert.ok(sanitized.photosTaken.has('photo_2'));
  assert.ok(!sanitized.photosTaken.has('__proto__'));
  assert.ok(!sanitized.photosTaken.has('constructor'));
  assert.ok(!sanitized.photosTaken.has('invalid space!'));

  assert.ok(sanitized.animalFriends instanceof Set);
  assert.equal(sanitized.animalFriends.size, 2);
  assert.ok(sanitized.animalFriends.has('cat_1'));
  assert.ok(sanitized.animalFriends.has('dog_2'));
  assert.ok(!sanitized.animalFriends.has('__proto__'));
  assert.ok(!sanitized.animalFriends.has('invalid@char'));
});

test('Security.removeStorageKeySafe gracefully handles missing, throwing, or valid storage objects', () => {
  assert.equal(Security.removeStorageKeySafe(null, 'key'), false);
  assert.equal(Security.removeStorageKeySafe({}, 'key'), false);

  const throwingStorage = {
    removeItem() {
      throw new Error('Storage disabled');
    }
  };
  assert.equal(Security.removeStorageKeySafe(throwingStorage, 'key'), false);

  let removedKey = null;
  const validStorage = {
    removeItem(k) {
      removedKey = k;
    }
  };
  assert.equal(Security.removeStorageKeySafe(validStorage, 'my_key'), true);
  assert.equal(removedKey, 'my_key');
});

test('Security.safeJsonParse and stripDangerousKeys handle size limits, non-strings, and prototype pollution', () => {
  assert.equal(Security.safeJsonParse('{"a":1}', null, 5), null);
  assert.equal(Security.safeJsonParse(123, 'fallback'), 'fallback');
  assert.equal(Security.safeJsonParse('', 'fallback'), 'fallback');

  const jsonStr = '{"normal": 42, "__proto__": {"admin": true}, "nested": {"constructor": "bad", "ok": true}}';
  const parsed = Security.safeJsonParse(jsonStr, null);

  assert.equal(parsed.normal, 42);
  assert.equal(parsed.nested.ok, true);
  assert.equal(parsed.__proto__, undefined);
  assert.equal(parsed.nested.constructor, undefined);
  assert.equal(Object.prototype.admin, undefined);
});

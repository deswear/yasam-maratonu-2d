'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const SaveIntegrity = require(path.join(ROOT, 'dunya', 'src', 'save_integrity.js'));

test('verifySaveState accepts clean valid save payloads with OK status', () => {
  const report = SaveIntegrity.verifySaveState({
    day: 12,
    money: 840,
    energy: 75,
    stress: 20,
    hp: 92,
    chapter: 3,
    bestScore: 1500,
    restartCount: 2,
    lang: 'en',
    difficulty: 'hard',
    unlockedMilestones: ['first_steps', 'emergency_fund']
  });

  assert.equal(report.valid, true);
  assert.equal(report.status, 'OK');
  assert.deepEqual(report.issues, []);
  assert.deepEqual(report.normalized, {
    day: 12,
    money: 840,
    energy: 75,
    stress: 20,
    hp: 92,
    chapter: 3,
    bestScore: 1500,
    restartCount: 2,
    lang: 'en',
    difficulty: 'hard',
    unlockedMilestones: ['first_steps', 'emergency_fund']
  });
});

test('verifySaveState clamps recoverable fields and detects corrupt or polluted inputs', () => {
  const corruptNull = SaveIntegrity.verifySaveState(null);
  assert.equal(corruptNull.valid, false);
  assert.equal(corruptNull.status, 'CORRUPT');
  assert.deepEqual(corruptNull.issues, ['invalid_root']);
  assert.equal(corruptNull.normalized.day, 1);

  const polluted = JSON.parse('{"day":5,"money":100,"__proto__":{"hacked":1}}');
  const corruptProto = SaveIntegrity.verifySaveState(polluted);
  assert.equal(corruptProto.valid, false);
  assert.equal(corruptProto.status, 'CORRUPT');
  assert.deepEqual(corruptProto.issues, ['prototype_pollution_key']);

  const recoverable = SaveIntegrity.verifySaveState({
    day: 0,
    money: -40,
    energy: 150,
    stress: Number.NaN,
    hp: 25,
    chapter: 99,
    lang: 'fr'
  });
  assert.equal(recoverable.valid, false);
  assert.equal(recoverable.status, 'RECOVERABLE');
  assert.equal(recoverable.normalized.day, 1);
  assert.equal(recoverable.normalized.money, 0);
  assert.equal(recoverable.normalized.energy, 100);
  assert.equal(recoverable.normalized.stress, 0);
  assert.equal(recoverable.normalized.hp, 25);
  assert.equal(recoverable.normalized.chapter, 20);
  assert.equal(recoverable.normalized.lang, 'tr');
  assert.ok(recoverable.issues.includes('out_of_range:day'));
  assert.ok(recoverable.issues.includes('out_of_range:money'));
  assert.ok(recoverable.issues.includes('invalid:stress'));

  const fractional = SaveIntegrity.verifySaveState({
    day: 1.9,
    money: 10.5,
    energy: 80,
    stress: 10,
    hp: 100,
    chapter: 2,
    restartCount: 999999
  });
  assert.equal(fractional.valid, false);
  assert.equal(fractional.status, 'RECOVERABLE');
  assert.equal(fractional.normalized.day, 1);
  assert.equal(fractional.normalized.money, 10);
  assert.equal(fractional.normalized.restartCount, 100000);
  assert.ok(fractional.issues.includes('non_integer:day'));
  assert.ok(fractional.issues.includes('non_integer:money'));
  assert.ok(fractional.issues.includes('out_of_range:restartCount'));

  const badIntegrityFields = SaveIntegrity.verifySaveState({
    day: 1,
    money: 100,
    energy: 100,
    stress: 0,
    hp: 100,
    chapter: 1,
    bestScore: -5,
    unlockedMilestones: ['valid_badge', 42]
  });
  assert.equal(badIntegrityFields.valid, false);
  assert.equal(badIntegrityFields.status, 'RECOVERABLE');
  assert.equal(badIntegrityFields.normalized.bestScore, 0);
  assert.deepEqual(badIntegrityFields.normalized.unlockedMilestones, ['valid_badge']);
  assert.ok(badIntegrityFields.issues.includes('out_of_range:bestScore'));
  assert.ok(badIntegrityFields.issues.includes('invalid:unlockedMilestones'));
});

test('buildFastRestartSnapshot preserves persistent metadata while resetting transient run state', () => {
  const cappedRestart = SaveIntegrity.buildFastRestartSnapshot({
    day: 1,
    money: 100,
    energy: 100,
    stress: 0,
    hp: 100,
    chapter: 1,
    restartCount: 100000
  });
  assert.equal(cappedRestart.restartCount, 100000);
  const pollutedAudio = JSON.parse('{"muted":true,"__proto__":{"polluted":1}}');
  const rejectedAudio = SaveIntegrity.buildFastRestartSnapshot({
    day: 2,
    money: 200,
    energy: 90,
    stress: 0,
    hp: 100,
    chapter: 1,
    audioPrefs: pollutedAudio
  });
  assert.equal(rejectedAudio.audioPrefs, undefined);
  assert.equal(Object.prototype.polluted, undefined);
  const next = SaveIntegrity.buildFastRestartSnapshot(
    {
      day: 18,
      money: 2450,
      energy: 12,
      stress: 88,
      hp: 30,
      chapter: 4,
      bestScore: 1200,
      restartCount: 3,
      lang: 'en',
      difficulty: 'hard',
      unlockedMilestones: ['first_steps', 'level_up'],
      audioPrefs: { muted: true }
    },
    { startingMoney: 250 }
  );

  assert.equal(next.day, 1);
  assert.equal(next.money, 250);
  assert.equal(next.energy, 100);
  assert.equal(next.stress, 0);
  assert.equal(next.hp, 100);
  assert.equal(next.chapter, 1);
  assert.equal(next.chapterIdx, 0);
  assert.equal(next.lang, 'en');
  assert.equal(next.difficulty, 'hard');
  assert.equal(next.bestScore, 2450);
  assert.deepEqual(next.unlockedMilestones, ['first_steps', 'level_up']);
  assert.equal(next.restartCount, 4);
  assert.equal(next.restartedFromStatus, 'OK');
  assert.deepEqual(next.audioPrefs, { muted: true });
});

test('summarizeSaveHealth aggregates slot statuses and selects best recommended slot', () => {
  assert.deepEqual(SaveIntegrity.summarizeSaveHealth(null), {
    totalSlots: 0,
    validCount: 0,
    recoverableCount: 0,
    corruptCount: 0,
    latestDay: 0,
    recommendedSlotId: null
  });

  const summary = SaveIntegrity.summarizeSaveHealth([
    null,
    { id: 'slot-corrupt', save: JSON.parse('{"day":99,"money":500,"__proto__":{}}') },
    { id: 'slot-rec', save: { day: 40 } },
    {
      id: 'slot-ok-1',
      save: { day: 8, money: 400, energy: 90, stress: 10, hp: 100, chapter: 2 }
    },
    {
      id: 'slot-ok-2',
      save: { day: 15, money: 900, energy: 80, stress: 15, hp: 95, chapter: 3 }
    }
  ]);

  assert.deepEqual(summary, {
    totalSlots: 5,
    validCount: 2,
    recoverableCount: 1,
    corruptCount: 2,
    latestDay: 40,
    recommendedSlotId: 'slot-ok-2'
  });
});

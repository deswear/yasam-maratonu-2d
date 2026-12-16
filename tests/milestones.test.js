'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(ROOT, 'dunya', 'src', 'milestones.js'), 'utf8');

function load() {
  const sandbox = { window: { YasamDunya: {} } };
  vm.runInNewContext(source, sandbox, { filename: 'dunya/src/milestones.js' });
  return sandbox.window.YasamDunya;
}

test('evaluates unlocked and locked career/survival milestones', () => {
  const yd = load();
  const result = yd.evaluateMilestones({ cash: 500, energy: 80, day: 3, completedJobs: 9, level: 5 });
  assert.equal(result.unlocked.map((item) => item.id).join(','), 'first_steps,emergency_fund,energy_keeper,level_up');
  assert.equal(result.locked.map((item) => item.id).join(','), 'career_builder');
  assert.equal(result.completionPct, 80);
  assert.equal(result.nextTarget.id, 'career_builder');
  assert.equal(result.nextTarget.current, 9);
});

test('uses safe defaults for missing, invalid, and negative player fields', () => {
  const result = load().evaluateMilestones({ cash: 'not-a-number', day: -4, energy: Infinity });
  assert.equal(result.completionPct, 0);
  assert.equal(result.unlocked.length, 0);
  assert.equal(result.nextTarget.current, 0);
  assert.equal(result.nextTarget.progressPct, 0);
});

test('clamps progress and reports completion when every target is met', () => {
  const result = load().evaluateMilestones({ cash: 9999, energy: 999, day: 99, completedJobs: 99, level: 99 });
  assert.equal(result.locked.length, 0);
  assert.equal(result.nextTarget, null);
  assert.equal(result.completionPct, 100);
  assert.equal(result.unlocked.find((item) => item.id === 'energy_keeper').progressPct, 100);
});

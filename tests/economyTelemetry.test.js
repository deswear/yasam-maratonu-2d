'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { summarizeEconomyTelemetry } = require('../dunya/src/economyTelemetry.js');

test('empty and invalid input is a balanced zero summary', () => {
  assert.deepEqual(summarizeEconomyTelemetry(), { chapters: [], income: 0, expenses: 0, netDelta: 0, savingsRate: 0, deficitChapters: [], health: 'balanced' });
  assert.equal(summarizeEconomyTelemetry([{ id: 'bad', income: -10, expenses: 'nope' }]).chapters[0].income, 0);
});
test('classifies surplus, balanced, and deficit at boundaries', () => {
  const result = summarizeEconomyTelemetry([{ id: 's', income: 100, expenses: 40 }, { id: 'b', income: 50, expenses: 50 }, { id: 'd', income: 40, expenses: 41 }]);
  assert.deepEqual(result.chapters.map((chapter) => chapter.health), ['surplus', 'balanced', 'deficit']);
  assert.deepEqual(result.deficitChapters, ['d']);
  assert.equal(result.chapters[0].savingsRate, 60);
  assert.equal(result.chapters[2].netDelta, -1);
});
test('aggregates turns and repeated chapters with zero-income expense edge case', () => {
  const result = summarizeEconomyTelemetry([{ chapterId: 1, turns: [{ income: 10, expenses: 2 }, { income: 5, expenses: 3 }] }, { chapterId: 1, income: 5, expenses: 5 }, { chapterId: 2, income: 0, expenses: 8 }]);
  assert.deepEqual(result.chapters, [{ id: 1, income: 20, expenses: 10, netDelta: 10, savingsRate: 50, health: 'surplus' }, { id: 2, income: 0, expenses: 8, netDelta: -8, savingsRate: 0, health: 'deficit' }]);
  assert.equal(result.income, 20);
  assert.equal(result.expenses, 18);
  assert.equal(result.netDelta, 2);
  assert.equal(result.savingsRate, 10);
});

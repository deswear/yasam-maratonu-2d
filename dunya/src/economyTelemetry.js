/* Deterministic per-chapter economy telemetry. Browser and Node compatible. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (root) {
    root.YasamDunya = root.YasamDunya || {};
    root.YasamDunya.summarizeEconomyTelemetry = api.summarizeEconomyTelemetry;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  function nonNegative(value) {
    const number = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(number) && number > 0 ? number : 0;
  }
  function add(target, entry) {
    target.income += nonNegative(entry && (entry.income ?? entry.earnings));
    target.expenses += nonNegative(entry && (entry.expenses ?? entry.expense ?? entry.costs));
  }
  function summarizeEconomyTelemetry(chapters) {
    const input = Array.isArray(chapters) ? chapters : [];
    const byChapter = new Map();
    input.forEach((chapter, index) => {
      if (!chapter || typeof chapter !== 'object') return;
      const id = chapter.chapterId ?? chapter.id ?? index + 1;
      const key = String(id);
      const total = byChapter.get(key) || { id, income: 0, expenses: 0 };
      if (Array.isArray(chapter.turns)) chapter.turns.forEach((turn) => add(total, turn));
      else add(total, chapter);
      byChapter.set(key, total);
    });
    const summaries = [...byChapter.values()].map((chapter) => {
      const netDelta = chapter.income - chapter.expenses;
      return { id: chapter.id, income: chapter.income, expenses: chapter.expenses, netDelta,
        savingsRate: chapter.income === 0 ? 0 : Math.round((netDelta / chapter.income) * 10000) / 100,
        health: netDelta > 0 ? 'surplus' : netDelta < 0 ? 'deficit' : 'balanced' };
    });
    const income = summaries.reduce((sum, chapter) => sum + chapter.income, 0);
    const expenses = summaries.reduce((sum, chapter) => sum + chapter.expenses, 0);
    const netDelta = income - expenses;
    return { chapters: summaries, income, expenses, netDelta,
      savingsRate: income === 0 ? 0 : Math.round((netDelta / income) * 10000) / 100,
      deficitChapters: summaries.filter((chapter) => chapter.health === 'deficit').map((chapter) => chapter.id),
      health: netDelta > 0 ? 'surplus' : netDelta < 0 ? 'deficit' : 'balanced' };
  }
  return { summarizeEconomyTelemetry };
});

/* Career and survival milestone evaluator. Browser and Node compatible. */
(function (root, factory) {
  'use strict';
  const api = factory(root && root.YasamDunya ? root.YasamDunya : {});
  if (root) {
    root.YasamDunya = root.YasamDunya || {};
    root.YasamDunya.MILESTONE_DEFS = api.MILESTONE_DEFS;
    root.YasamDunya.evaluateMilestones = api.evaluateMilestones;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis, function (YD) {
  'use strict';

  const DEFAULT_DEFS = [
    { id: 'first_steps', title: 'İlk Adımlar', field: 'day', target: 3 },
    { id: 'emergency_fund', title: 'Güvenli Birikim', field: 'cash', target: 500 },
    { id: 'energy_keeper', title: 'Enerji Ustası', field: 'energy', target: 80 },
    { id: 'career_builder', title: 'İş Dünyasında İlerleme', field: 'completedJobs', target: 10 },
    { id: 'level_up', title: 'Seviye Atlayan', field: 'level', target: 5 }
  ];
  const MILESTONE_DEFS = Array.isArray(YD.MILESTONE_DEFS) ? YD.MILESTONE_DEFS : DEFAULT_DEFS;

  function safeValue(state, field) {
    const value = state && typeof state === 'object' ? Number(state[field]) : 0;
    return Number.isFinite(value) && value >= 0 ? value : 0;
  }

  function evaluateMilestones(state) {
    const entries = MILESTONE_DEFS.map((definition) => {
      const current = safeValue(state, definition.field);
      const progressPct = Math.min(100, Math.round((current / definition.target) * 100));
      return Object.assign({}, definition, {
        current,
        progressPct,
        unlocked: current >= definition.target
      });
    });
    const unlocked = entries.filter((entry) => entry.unlocked);
    const locked = entries.filter((entry) => !entry.unlocked);
    const nextTarget = locked.length ? locked[0] : null;
    return {
      unlocked,
      locked,
      completionPct: entries.length ? Math.round((unlocked.length / entries.length) * 100) : 100,
      nextTarget
    };
  }

  return { MILESTONE_DEFS, evaluateMilestones };
});

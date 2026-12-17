/* Deterministic save-state integrity verification and fast-restart snapshot builder. Browser and Node compatible. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (root) {
    root.YasamDunya = root.YasamDunya || {};
    root.YasamDunya.SaveIntegrity = api;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const POLLUTION_KEYS = ['__proto__', 'constructor', 'prototype'];
  const ALLOWED_LANGS = new Set(['tr', 'en']);
  const ALLOWED_DIFFICULTIES = new Set(['easy', 'normal', 'hard']);
  const DEFAULT_MONEY = 160;
  const MAX_MONEY = 99999999;
  const MAX_DAY = 99999;
  const MAX_CHAPTER = 20;
  const MAX_RESTART_COUNT = 100000;

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function hasPollutionKeys(obj) {
    for (let i = 0; i < POLLUTION_KEYS.length; i += 1) {
      if (hasOwn(obj, POLLUTION_KEYS[i])) return true;
    }
    return false;
  }

  function clampNumber(value, fallback, minVal, maxVal, integerOnly, issues, label) {
    if (value === undefined || value === null) {
      issues.push(`missing:${label}`);
      return fallback;
    }
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      issues.push(`invalid:${label}`);
      return fallback;
    }
    if (integerOnly && !Number.isInteger(value)) {
      issues.push(`non_integer:${label}`);
    }
    const base = integerOnly ? Math.trunc(value) : value;
    if (base < minVal || base > maxVal) {
      issues.push(`out_of_range:${label}`);
      return Math.max(minVal, Math.min(maxVal, base));
    }
    return base;
  }

  function filterStringList(rawList, issues, label) {
    if (!Array.isArray(rawList)) {
      if (issues && label) issues.push(`invalid:${label}`);
      return [];
    }
    const seen = new Set();
    const out = [];
    let flagged = false;
    for (let i = 0; i < rawList.length; i += 1) {
      if (out.length >= 64) {
        if (!flagged && issues && label) {
          issues.push(`out_of_range:${label}`);
          flagged = true;
        }
        break;
      }
      const item = rawList[i];
      if (typeof item !== 'string') {
        if (!flagged && issues && label) {
          issues.push(`invalid:${label}`);
          flagged = true;
        }
        continue;
      }
      const trimmed = item.trim();
      if (!trimmed || trimmed.length > 64) {
        if (!flagged && issues && label) {
          issues.push(`invalid:${label}`);
          flagged = true;
        }
        continue;
      }
      if (seen.has(trimmed)) continue;
      seen.add(trimmed);
      out.push(trimmed);
    }
    return out;
  }

  function sanitizeBestScore(rawValue) {
    if (typeof rawValue !== 'number' || !Number.isFinite(rawValue) || rawValue < 0) return 0;
    return Math.min(MAX_MONEY, Math.trunc(rawValue));
  }

  function buildDefaultNormalized() {
    return {
      day: 1,
      money: DEFAULT_MONEY,
      energy: 100,
      stress: 0,
      hp: 100,
      chapter: 1,
      bestScore: 0,
      restartCount: 0,
      lang: 'tr',
      difficulty: 'normal',
      unlockedMilestones: []
    };
  }

  function verifySaveState(rawSave) {
    if (!rawSave || typeof rawSave !== 'object' || Array.isArray(rawSave)) {
      return {
        valid: false,
        status: 'CORRUPT',
        issues: ['invalid_root'],
        normalized: buildDefaultNormalized()
      };
    }

    if (hasPollutionKeys(rawSave)) {
      return {
        valid: false,
        status: 'CORRUPT',
        issues: ['prototype_pollution_key'],
        normalized: buildDefaultNormalized()
      };
    }

    const issues = [];
    const day = clampNumber(rawSave.day, 1, 1, MAX_DAY, true, issues, 'day');
    const money = clampNumber(rawSave.money, DEFAULT_MONEY, 0, MAX_MONEY, true, issues, 'money');
    const energy = clampNumber(rawSave.energy, 100, 0, 100, false, issues, 'energy');
    const stressSource = hasOwn(rawSave, 'stress') ? rawSave.stress : (rawSave.rentStress === true ? 75 : 0);
    const stress = clampNumber(stressSource, 0, 0, 100, false, issues, 'stress');
    const hpSource = hasOwn(rawSave, 'hp') ? rawSave.hp : rawSave.health;
    const hp = clampNumber(hpSource, 100, 0, 100, false, issues, 'hp');
    const chapterSource = hasOwn(rawSave, 'chapter')
      ? rawSave.chapter
      : (typeof rawSave.chapterIdx === 'number' ? rawSave.chapterIdx + 1 : undefined);
    const chapter = clampNumber(chapterSource, 1, 1, MAX_CHAPTER, true, issues, 'chapter');

    const langRaw = typeof rawSave.lang === 'string' ? rawSave.lang.trim().toLowerCase() : 'tr';
    const lang = ALLOWED_LANGS.has(langRaw) ? langRaw : 'tr';
    if (hasOwn(rawSave, 'lang') && !ALLOWED_LANGS.has(langRaw)) {
      issues.push('invalid:lang');
    }

    const diffRaw = typeof rawSave.difficulty === 'string' ? rawSave.difficulty.trim().toLowerCase() : 'normal';
    const difficulty = ALLOWED_DIFFICULTIES.has(diffRaw) ? diffRaw : 'normal';
    if (hasOwn(rawSave, 'difficulty') && !ALLOWED_DIFFICULTIES.has(diffRaw)) {
      issues.push('invalid:difficulty');
    }

    const restartCount = hasOwn(rawSave, 'restartCount')
      ? clampNumber(rawSave.restartCount, 0, 0, MAX_RESTART_COUNT, true, issues, 'restartCount')
      : 0;
    const bestScore = hasOwn(rawSave, 'bestScore')
      ? clampNumber(rawSave.bestScore, 0, 0, MAX_MONEY, true, issues, 'bestScore')
      : 0;
    const hasMilestonesKey = hasOwn(rawSave, 'unlockedMilestones');
    const hasAchKey = hasOwn(rawSave, 'achievements');
    const unlockedMilestones = hasMilestonesKey
      ? filterStringList(rawSave.unlockedMilestones, issues, 'unlockedMilestones')
      : (hasAchKey ? filterStringList(rawSave.achievements, issues, 'unlockedMilestones') : []);

    const status = issues.length === 0 ? 'OK' : 'RECOVERABLE';
    return {
      valid: status === 'OK',
      status,
      issues,
      normalized: {
        day,
        money,
        energy,
        stress,
        hp,
        chapter,
        bestScore,
        restartCount,
        lang,
        difficulty,
        unlockedMilestones
      }
    };
  }

  function buildFastRestartSnapshot(previousSave, options) {
    const opts = options && typeof options === 'object' ? options : {};
    const verified = verifySaveState(previousSave);
    const prevNorm = verified.normalized;
    const startingMoney =
      typeof opts.startingMoney === 'number' && Number.isFinite(opts.startingMoney) && opts.startingMoney >= 0
        ? Math.min(MAX_MONEY, Math.trunc(opts.startingMoney))
        : DEFAULT_MONEY;

    const reqLang = typeof opts.lang === 'string' ? opts.lang.trim().toLowerCase() : '';
    const lang = ALLOWED_LANGS.has(reqLang) ? reqLang : prevNorm.lang;
    const prevCashCandidate =
      previousSave && typeof previousSave === 'object' && !Array.isArray(previousSave)
        ? sanitizeBestScore(previousSave.money)
        : 0;
    const bestScore = Math.max(prevNorm.bestScore, prevCashCandidate);

    let cleanAudioPrefs = null;
    if (
      previousSave &&
      typeof previousSave === 'object' &&
      previousSave.audioPrefs &&
      typeof previousSave.audioPrefs === 'object' &&
      !Array.isArray(previousSave.audioPrefs) &&
      !hasPollutionKeys(previousSave.audioPrefs)
    ) {
      const cloned = {};
      const keys = Object.keys(previousSave.audioPrefs);
      for (let i = 0; i < keys.length; i += 1) {
        const key = keys[i];
        if (!POLLUTION_KEYS.includes(key)) {
          cloned[key] = previousSave.audioPrefs[key];
        }
      }
      cleanAudioPrefs = cloned;
    }

    const snapshot = {
      day: 1,
      money: startingMoney,
      energy: 100,
      stress: 0,
      hp: 100,
      chapter: 1,
      chapterIdx: 0,
      lang,
      difficulty: prevNorm.difficulty,
      bestScore,
      unlockedMilestones: prevNorm.unlockedMilestones.slice(),
      restartCount: Math.min(MAX_RESTART_COUNT, prevNorm.restartCount + 1),
      restartedFromStatus: verified.status
    };

    if (cleanAudioPrefs) {
      snapshot.audioPrefs = cleanAudioPrefs;
    }

    return snapshot;
  }

  function summarizeSaveHealth(slots) {
    const list = Array.isArray(slots) ? slots : [];
    let totalSlots = 0;
    let validCount = 0;
    let recoverableCount = 0;
    let corruptCount = 0;
    let latestDay = 0;
    let recommendedSlotId = null;
    let bestCandidateDay = -1;
    let bestCandidatePriority = -1;

    for (let i = 0; i < list.length; i += 1) {
      const entry = list[i];
      if (!entry || typeof entry !== 'object') {
        totalSlots += 1;
        corruptCount += 1;
        continue;
      }

      const slotId = typeof entry.id === 'string' && entry.id.trim()
        ? entry.id.trim()
        : (typeof entry.slotId === 'string' && entry.slotId.trim() ? entry.slotId.trim() : `slot-${i + 1}`);
      const payload = hasOwn(entry, 'save') ? entry.save : (hasOwn(entry, 'data') ? entry.data : entry);
      const report = verifySaveState(payload);
      totalSlots += 1;

      let priority = 0;
      if (report.status === 'OK') {
        validCount += 1;
        priority = 2;
      } else if (report.status === 'RECOVERABLE') {
        recoverableCount += 1;
        priority = 1;
      } else {
        corruptCount += 1;
        priority = 0;
      }

      if (report.status !== 'CORRUPT') {
        if (report.normalized.day > latestDay) {
          latestDay = report.normalized.day;
        }
        if (
          priority > bestCandidatePriority ||
          (priority === bestCandidatePriority && report.normalized.day > bestCandidateDay)
        ) {
          bestCandidatePriority = priority;
          bestCandidateDay = report.normalized.day;
          recommendedSlotId = slotId;
        }
      }
    }

    return {
      totalSlots,
      validCount,
      recoverableCount,
      corruptCount,
      latestDay,
      recommendedSlotId
    };
  }

  return {
    DEFAULT_MONEY,
    MAX_MONEY,
    MAX_DAY,
    MAX_CHAPTER,
    verifySaveState,
    buildFastRestartSnapshot,
    summarizeSaveHealth
  };
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const Security = require(path.join(ROOT, 'dunya', 'src', 'security.js'));

const read = (...parts) => fs.readFileSync(path.join(ROOT, ...parts), 'utf8');

function loadDunyaConfigWithChapters() {
  const sandbox = { window: { YasamDunya: {} } };
  vm.runInNewContext(read('dunya', 'src', 'config.js'), sandbox, { filename: 'dunya/src/config.js' });
  vm.runInNewContext(read('dunya', 'src', 'chapters.js'), sandbox, { filename: 'dunya/src/chapters.js' });
  return sandbox.window.YasamDunya;
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.ok(buf.length >= 24 && buf.subarray(0, 8).equals(sig), `${path.basename(filePath)} must be a valid PNG`);
  assert.equal(buf.subarray(12, 16).toString('ascii'), 'IHDR', `${path.basename(filePath)} missing IHDR chunk`);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

test('all JS modules in dunya/src/ pass Node syntax check', () => {
  const srcDir = path.join(ROOT, 'dunya', 'src');
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js')).sort();
  assert.ok(files.length >= 8, 'expected all dunya/src/*.js modules including security.js & chapters.js');
  for (const file of files) {
    execFileSync(process.execPath, ['--check', path.join(srcDir, file)], { stdio: 'pipe' });
  }
});

test('index.html and dunya.html stay in sync, enforce Referrer-Policy & strict CSP, and load security.js first', () => {
  const indexHtml = read('index.html');
  const dunyaHtml = read('dunya.html');
  assert.equal(indexHtml, dunyaHtml, 'index.html and dunya.html must stay identical');

  for (const [name, html] of [['index.html', indexHtml], ['dunya.html', dunyaHtml]]) {
    assert.match(html, /<meta\s+name="referrer"\s+content="no-referrer"\s*\/?>/i, `${name} missing Referrer-Policy`);
    const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
    assert.ok(cspMatch, `${name} missing CSP meta tag`);
    const csp = cspMatch[1];
    assert.match(csp, /default-src 'self'/, `${name} default-src must be 'self'`);
    assert.match(csp, /script-src 'self'/, `${name} script-src must be 'self'`);
    assert.doesNotMatch(csp, /script-src[^;]*'unsafe-inline'/, `${name} script-src must not allow unsafe-inline`);
    assert.doesNotMatch(csp, /script-src[^;]*'unsafe-eval'/, `${name} script-src must not allow unsafe-eval`);
    assert.match(csp, /object-src 'none'/, `${name} must block object-src`);

    const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter((m) => !/\bsrc\s*=/i.test(m[1]));
    assert.equal(inlineScripts.length, 0, `${name} must have zero inline <script> blocks`);

    const markupOnly = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script></script>')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style></style>');
    assert.doesNotMatch(markupOnly, /\son[a-z]+\s*=/i, `${name} must not contain inline on* attributes`);
    assert.doesNotMatch(markupOnly, /\sstyle\s*=/i, `${name} must not contain inline style= attributes`);

    const secPos = html.indexOf('src="dunya/src/security.js');
    const gamePos = html.indexOf('src="dunya/src/game.js');
    assert.ok(secPos > -1 && gamePos > secPos, `${name} must load security.js before game.js`);
  }
});

test('no unsafe innerHTML/eval/Function sinks exist in dunya/src/*.js and raw localStorage is confined to security.js', () => {
  const srcDir = path.join(ROOT, 'dunya', 'src');
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js'));
  for (const f of files) {
    const code = read('dunya', 'src', f)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
    assert.doesNotMatch(code, /\.(innerHTML|outerHTML)\s*=/, `${f} must not assign innerHTML/outerHTML`);
    assert.doesNotMatch(code, /\.insertAdjacentHTML\s*\(/, `${f} must not call insertAdjacentHTML`);
    assert.doesNotMatch(code, /document\.write\s*\(/, `${f} must not call document.write`);
    assert.doesNotMatch(code, /\beval\s*\(/, `${f} must not call eval`);
    assert.doesNotMatch(code, /\bnew\s+Function\s*\(/, `${f} must not use new Function`);
    if (f !== 'security.js') {
      assert.doesNotMatch(code, /\blocalStorage\b/, `${f} must use YD.Security.getSafeStorage() instead of raw localStorage`);
    }
  }
});

test('manifest.json is valid JSON and declared icons match exact PNG dimensions', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.equal(manifest.start_url, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const iconPath = path.join(ROOT, icon.src);
    assert.ok(fs.existsSync(iconPath), `missing icon ${icon.src}`);
    const dims = readPngDimensions(iconPath);
    assert.equal(`${dims.width}x${dims.height}`, icon.sizes, `icon ${icon.src} size mismatch`);
  }
});

test('Security.sanitizePlayerName and escapeHtml defend against XSS and control chars', () => {
  assert.equal(Security.escapeHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
  assert.equal(Security.sanitizePlayerName('   \u0000\u0007\n\t   ', 'Gezgin', 16), 'Gezgin');
  assert.equal(Security.sanitizePlayerName('Ali\u0000Veli', 'Gezgin', 16), 'AliVeli');
  assert.equal(Security.sanitizePlayerName('a'.repeat(50), 'Gezgin', 16).length, 16);
});

test('Security.sanitizeAudioPrefs clamps volumes, blocks NaN and prototype station lookups', () => {
  const bad = Security.sanitizeAudioPrefs('{"musicVol":9,"ambienceVol":-3,"sfxVol":"NaN","station":"__proto__"}', ['city', 'forest']);
  assert.equal(bad.musicVol, 1);
  assert.equal(bad.ambienceVol, 0);
  assert.equal(bad.sfxVol, undefined);
  assert.equal(bad.station, undefined);

  const ok = Security.sanitizeAudioPrefs('{"station":"forest","sfxVol":0.5,"muted":true}', ['city', 'forest']);
  assert.equal(ok.station, 'forest');
  assert.equal(ok.sfxVol, 0.5);
  assert.equal(ok.muted, true);
});

test('Security.sanitizeSaveData clamps v12 bounds, blocks prototype pollution, and sanitizes Life Chapters & Vicdan fields', () => {
  const cfg = loadDunyaConfigWithChapters();
  const raw = JSON.stringify({
    __proto__: { polluted: true },
    constructor: { prototype: { hacked: true } },
    playerName: '  <svg onload=1>extra_long_name  ',
    color: 'red;background:url(javascript:alert(1))',
    day: -50,
    age: 999999,
    seasonIdx: 99,
    weatherIdx: -4,
    dailyEventIdx: 42,
    timeMinutes: 99999,
    money: -100,
    bankBalance: 9999999999,
    carBattery: 250,
    health: 500,
    energy: -20,
    hunger: null,
    happiness: 1e309,
    xp: -5,
    level: 0,
    ownsCafe: 1,
    cafeTotalEarned: 999999999999,
    gardenPlots: [
      { crop: 'tomato', growth: 5.5, watered: 1 },
      { crop: '__proto__', growth: -2, watered: 0 }
    ],
    inventory: ['bike', 'evil_item', '__proto__'],
    homeDecor: ['pc_desk', 'not_real'],
    uniCerts: ['cert_fin', 'fake_cert'],
    photosTaken: ['ph_summit', 'bad<script>', '__proto__'],
    animalFriends: ['pond_ducks', 'cat_1', 'bad space!'],
    bag: { berry: 999999, __proto__: { x: 1 }, hackedItem: 50, fish: -10 },
    achievements: ['ach_rich', 'fake_ach'],
    npcHearts: { 'Ayşe': 4, 'Köfteci Rıza Usta': 500, '__proto__': 99, 'Evil NPC': 10 },
    questProgress: { q_work: 50000, constructor: 99, unknown: 3 },
    questDone: ['q_work', 'fake_q'],
    starterDone: ['st_home', 'fake_st'],
    chapterIdx: 99,
    chapterStats: { q_fish: 3, q_dilemma: 4, reunions: 999999, evilStat: 5, __proto__: 9 },
    vicdan: 42,
    vicdanLog: { friend: 12, gift: 6, selfish: -8, neglect: -6, hacked: 999 },
    reunited: ['1:Ayşe', '2:Kuzen Mert', '99:Evil', '__proto__'],
    ending: 'heaven',
    dilemmasResolved: 999999,
    giftsGiven: -15,
    seenDilemmas: ['dl_wallet', 'dl_fake_xss', '__proto__'],
    px: 999999,
    py: -999
  });

  const clean = Security.sanitizeSaveData(raw, cfg);
  assert.ok(clean);
  assert.equal(Object.prototype.polluted, undefined);
  assert.equal(Object.prototype.hacked, undefined);

  assert.equal(clean.chapterIdx, cfg.CHAPTERS.length - 1);
  assert.equal(clean.chapterStats.q_fish, 3);
  assert.equal(clean.chapterStats.q_dilemma, 4);
  assert.equal(clean.chapterStats.reunions, 9999);
  assert.equal(clean.chapterStats.evilStat, undefined);
  assert.equal(clean.vicdan, 42);
  assert.equal(clean.vicdanLog.friend, 12);
  assert.equal(clean.vicdanLog.gift, 6);
  assert.equal(clean.vicdanLog.selfish, -8);
  assert.equal(clean.vicdanLog.neglect, -6);
  assert.equal(clean.vicdanLog.hacked, undefined);
  assert.equal(clean.dilemmasResolved, 9999);
  assert.equal(clean.giftsGiven, 0);
  assert.deepEqual([...clean.seenDilemmas], ['dl_wallet']);
  assert.deepEqual([...clean.reunited], ['1:Ayşe', '2:Kuzen Mert']);
  assert.equal(clean.ending, 'heaven');
  assert.equal(clean.npcHearts['Ayşe'], 4);
  assert.equal(clean.npcHearts['Köfteci Rıza Usta'], 100);
  assert.equal(clean.npcHearts['Evil NPC'], undefined);
  assert.deepEqual([...clean.starterDone], ['st_home']);

  const badEnding = Security.sanitizeSaveData(JSON.stringify({ ending: 'purgatory', vicdan: -50000 }), cfg);
  assert.equal(badEnding.ending, null);
  assert.equal(badEnding.vicdan, -9999);
});

test('v13 Kader Kavşağı dilemmas & Dost İkramı gift tables have valid bilingual entries and Vicdan keys', () => {
  const cfg = loadDunyaConfigWithChapters();
  assert.ok(Array.isArray(cfg.DILEMMAS) && cfg.DILEMMAS.length >= 8, 'expected >= 8 moral crossroads dilemmas');
  const validVicdan = new Set(cfg.VICDAN_KEYS);
  const validBag = new Set(Object.keys(cfg.BAG_ITEMS));
  for (const dl of cfg.DILEMMAS) {
    assert.match(dl.id, /^dl_[a-z0-9_]+$/);
    assert.equal(dl.title.length, 2, `${dl.id} title must be [tr, en]`);
    assert.equal(dl.desc.length, 2, `${dl.id} desc must be [tr, en]`);
    assert.equal(dl.choices.length, 3, `${dl.id} must offer 3 choices`);
    for (const ch of dl.choices) {
      assert.equal(ch.label.length, 2);
      assert.equal(ch.note.length, 2);
      assert.ok(validVicdan.has(ch.vicdanKey), `${dl.id} uses unknown vicdanKey ${ch.vicdanKey}`);
      if (ch.bagAdd) assert.ok(validBag.has(ch.bagAdd), `${dl.id} references unknown bagAdd ${ch.bagAdd}`);
    }
  }
  assert.ok(cfg.GIFT_VALUES && Object.keys(cfg.GIFT_VALUES).length >= 10);
  for (const [k, gv] of Object.entries(cfg.GIFT_VALUES)) {
    assert.ok(validBag.has(k), `GIFT_VALUES key ${k} must exist in BAG_ITEMS`);
    assert.ok(gv.hearts >= 1 && gv.vicdan >= 1 && gv.xp > 0);
  }
});

test('v14 Layer 1: Difficulty modes, 3-day city-scaled Rent/Stress, and Live City Market sanitize & scale properly', () => {
  const cfg = loadDunyaConfigWithChapters();
  assert.equal(Security.sanitizeDifficulty('hard'), 'hard');
  assert.equal(Security.sanitizeDifficulty('normal'), 'normal');
  assert.equal(Security.sanitizeDifficulty('<script>alert(1)</script>'), 'normal');
  assert.equal(Security.sanitizeDifficulty('__proto__'), 'normal');

  assert.ok(cfg.DIFFICULTIES && cfg.DIFFICULTIES.normal && cfg.DIFFICULTIES.hard);
  assert.ok(cfg.DIFFICULTIES.hard.rentMult > cfg.DIFFICULTIES.normal.rentMult, 'hard mode must increase rent pressure');
  assert.ok(cfg.DIFFICULTIES.hard.needDrainMult > cfg.DIFFICULTIES.normal.needDrainMult, 'hard mode must drain needs faster');
  assert.ok(cfg.DIFFICULTIES.hard.skillGoldHalf < cfg.DIFFICULTIES.normal.skillGoldHalf, 'hard mode must narrow gold reflex window');
  assert.equal(cfg.RENT_CYCLE_DAYS, 3);
  assert.equal(cfg.RENT_STRESS_ENERGY_CAP, 72);

  // City rent scaling: Tekirdağ < İstanbul < Berlin < New York, Retirement lower, Afterlife 0
  assert.equal(cfg.CHAPTER_RENTS.length, cfg.CHAPTERS.length);
  assert.ok(cfg.CHAPTER_RENTS[0] < cfg.CHAPTER_RENTS[1]);
  assert.ok(cfg.CHAPTER_RENTS[1] < cfg.CHAPTER_RENTS[2]);
  assert.ok(cfg.CHAPTER_RENTS[2] < cfg.CHAPTER_RENTS[3]);
  assert.equal(cfg.CHAPTER_RENTS[cfg.CHAPTER_RENTS.length - 1], 0);

  // Live City Market: >= 6 fluctuating states with both 📈 1.6 surges and 📉 0.75 gluts
  assert.ok(Array.isArray(cfg.CITY_MARKETS) && cfg.CITY_MARKETS.length >= 6);
  let hasSurge = false;
  let hasGlut = false;
  for (const m of cfg.CITY_MARKETS) {
    assert.equal(m.badge.length, 2, `${m.id} badge must be [tr, en]`);
    assert.equal(m.desc.length, 2, `${m.id} desc must be [tr, en]`);
    for (const cat of ['fish', 'sell', 'work', 'courier']) {
      assert.ok(Number.isFinite(m.mults[cat]) && m.mults[cat] > 0);
      if (m.mults[cat] >= 1.6) hasSurge = true;
      if (m.mults[cat] <= 0.75) hasGlut = true;
    }
  }
  assert.ok(hasSurge && hasGlut, 'CITY_MARKETS must include x1.6 opportunity surges and x0.75 gluts');

  // Save data sanitization for v14 fields (including rentStress energy cap & Ledger NPC hearts)
  const stressedSave = Security.sanitizeSaveData(JSON.stringify({
    difficulty: 'hard',
    marketIdx: 999,
    rentStreak: 4,
    rentStress: true,
    rentDebt: 480,
    energy: 100,
    masteryStreak: 99,
    rushDone: 12,
    ledgerStage: 9,
    npcHearts: { 'Kemal Usta': 5, 'Rüstem Reis': 3, 'Ayşe Teyze': 4 }
  }), cfg);
  assert.equal(stressedSave.difficulty, 'hard');
  assert.equal(stressedSave.marketIdx, cfg.CITY_MARKETS.length - 1);
  assert.equal(stressedSave.rentStreak, 4);
  assert.equal(stressedSave.rentStress, true);
  assert.equal(stressedSave.rentDebt, 480);
  assert.equal(stressedSave.energy, 72, 'rentStress must clamp restored energy to RENT_STRESS_ENERGY_CAP (72)');
  assert.equal(stressedSave.masteryStreak, 5);
  assert.equal(stressedSave.rushDone, 12);
  assert.equal(stressedSave.ledgerStage, 3);
  assert.equal(stressedSave.npcHearts['Kemal Usta'], 5);
  assert.equal(stressedSave.npcHearts['Rüstem Reis'], 3);
  assert.equal(stressedSave.npcHearts['Ayşe Teyze'], 4);
});

test('v14 Layer 2: Mastery Skill-Check Timing Bar evaluates Gold (x1.75), Green (x1.15), and Red (x0.55 + fatigue) zones accurately', () => {
  const cfg = loadDunyaConfigWithChapters();
  assert.equal(typeof cfg.evaluateSkillBar, 'function');

  const center = 0.5;
  const goldHalf = 0.08;
  const greenHalf = 0.22;

  const goldHit = cfg.evaluateSkillBar(0.53, center, goldHalf, greenHalf);
  assert.equal(goldHit.id, 'gold');
  assert.equal(goldHit.mult, 1.75);
  assert.equal(goldHit.extraFatigue, 0);

  const greenHit = cfg.evaluateSkillBar(0.66, center, goldHalf, greenHalf);
  assert.equal(greenHit.id, 'green');
  assert.equal(greenHit.mult, 1.15);
  assert.equal(greenHit.extraFatigue, 0);

  const redMiss = cfg.evaluateSkillBar(0.08, center, goldHalf, greenHalf);
  assert.equal(redMiss.id, 'red');
  assert.equal(redMiss.mult, 0.55);
  assert.ok(redMiss.extraFatigue >= 8, 'fumble in red zone must apply extra fatigue');
});

test('v14 Layer 3 & I18N: Timed Rush Courier (~35-45s) and 3-Stage Master\'s Lost Ledger chain are valid and bilingual', () => {
  const sandbox = { window: { YasamDunya: { Security } } };
  vm.runInNewContext(read('dunya', 'src', 'config.js'), sandbox, { filename: 'dunya/src/config.js' });
  vm.runInNewContext(read('dunya', 'src', 'i18n.js'), sandbox, { filename: 'dunya/src/i18n.js' });
  vm.runInNewContext(read('dunya', 'src', 'chapters.js'), sandbox, { filename: 'dunya/src/chapters.js' });
  const YD = sandbox.window.YasamDunya;

  // Rush Courier timers ~35-45s & valid pickup spots
  assert.ok(YD.DIFFICULTIES.normal.rushTimeSec >= 35 && YD.DIFFICULTIES.normal.rushTimeSec <= 45);
  assert.ok(YD.DIFFICULTIES.hard.rushTimeSec >= 35 && YD.DIFFICULTIES.hard.rushTimeSec <= 45);
  assert.ok(Array.isArray(YD.RUSH_PICKUP_SPOTS) && YD.RUSH_PICKUP_SPOTS.length >= 3);

  // 3-Stage Side Story: Kemal Usta -> Rüstem Reis -> Ayşe Teyze -> Master's Seal
  assert.equal(YD.LEDGER_NPCS.length, 3);
  assert.deepEqual(
    [...YD.LEDGER_NPCS.map((n) => n.name)],
    ['Kemal Usta', 'Rüstem Reis', 'Ayşe Teyze']
  );
  assert.equal(YD.LOST_LEDGER_STAGES.length, 3);
  const validBag = new Set(Object.keys(YD.BAG_ITEMS));
  YD.LOST_LEDGER_STAGES.forEach((st, idx) => {
    assert.equal(st.npcName, YD.LEDGER_NPCS[idx].name);
    assert.equal(st.title.length, 2);
    assert.equal(st.desc.length, 2);
    for (const itemKey of st.reqItems) {
      assert.ok(validBag.has(itemKey), `stage ${st.stage} references unknown item ${itemKey}`);
    }
  });
  assert.ok(YD.MASTER_SEAL_BONUS.incomeMult > 1.1 && YD.MASTER_SEAL_BONUS.goldZoneMult > 1.1 && YD.MASTER_SEAL_BONUS.rentDiscount < 1.0);

  // Bilingual I18N check
  YD.I18N.setLang('en');
  assert.equal(YD.I18N.getLang(), 'en');
  assert.match(YD.tr('🔥 Zorlu Maraton'), /Hard Marathon/);
  assert.match(YD.tr('📜 Kayıp Usta Defteri'), /Lost Ledger/);
});

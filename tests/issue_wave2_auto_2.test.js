'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadConfig() {
  const sandbox = { window: { YasamDunya: {} } };
  const configPath = path.join(ROOT, 'dunya', 'src', 'config.js');
  const code = fs.readFileSync(configPath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: 'config.js' });
  return sandbox.window.YasamDunya;
}

test('YD.clampWorldCoords function exists and clamps world coordinates correctly', () => {
  const YD = loadConfig();

  assert.equal(typeof YD.clampWorldCoords, 'function', 'YD.clampWorldCoords should be a function');

  // Standard valid coordinates inside bounds
  const inBounds = YD.clampWorldCoords(100, 200);
  assert.deepEqual({ ...inBounds }, { x: 100, y: 200, clamped: false });

  // Boundary minimums
  const minBounds = YD.clampWorldCoords(0, 0);
  assert.deepEqual({ ...minBounds }, { x: 0, y: 0, clamped: false });

  // Boundary maximums
  const maxBounds = YD.clampWorldCoords(YD.WORLD_W, YD.WORLD_H);
  assert.deepEqual({ ...maxBounds }, { x: YD.WORLD_W, y: YD.WORLD_H, clamped: false });

  // Negative values
  const negX = YD.clampWorldCoords(-10, 500);
  assert.deepEqual({ ...negX }, { x: 0, y: 500, clamped: true });

  const negY = YD.clampWorldCoords(500, -25);
  assert.deepEqual({ ...negY }, { x: 500, y: 0, clamped: true });

  // Over maximum values
  const overX = YD.clampWorldCoords(YD.WORLD_W + 50, 500);
  assert.deepEqual({ ...overX }, { x: YD.WORLD_W, y: 500, clamped: true });

  const overY = YD.clampWorldCoords(500, YD.WORLD_H + 100);
  assert.deepEqual({ ...overY }, { x: 500, y: YD.WORLD_H, clamped: true });

  // Both out of bounds
  const bothOver = YD.clampWorldCoords(-100, YD.WORLD_H + 500);
  assert.deepEqual({ ...bothOver }, { x: 0, y: YD.WORLD_H, clamped: true });

  // Non-finite values
  const nanX = YD.clampWorldCoords(NaN, 300);
  assert.deepEqual({ ...nanX }, { x: 0, y: 300, clamped: true });

  const infY = YD.clampWorldCoords(300, Infinity);
  assert.deepEqual({ ...infY }, { x: 300, y: 0, clamped: true });

  const negInfBoth = YD.clampWorldCoords(-Infinity, -Infinity);
  assert.deepEqual({ ...negInfBoth }, { x: 0, y: 0, clamped: true });

  const nonNumeric = YD.clampWorldCoords('invalid', null);
  assert.deepEqual({ ...nonNumeric }, { x: 0, y: 0, clamped: true });
});

test('YD.clampWorldCoords dynamically uses YD.WORLD_W and YD.WORLD_H', () => {
  const YD = loadConfig();
  const origW = YD.WORLD_W;
  const origH = YD.WORLD_H;

  try {
    YD.WORLD_W = 1000;
    YD.WORLD_H = 800;

    const res = YD.clampWorldCoords(1200, 900);
    assert.deepEqual({ ...res }, { x: 1000, y: 800, clamped: true });
  } finally {
    YD.WORLD_W = origW;
    YD.WORLD_H = origH;
  }
});

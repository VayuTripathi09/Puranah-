// Run with node --experimental-strip-types --test scripts/test-tour.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advance, first, last, end, pose } from '../src/features/tour/path.ts';

test('stalls, rapid scroll, reversal, and arrival settle without another scroll', () => {
  let state = advance(0, 0, last, 5);
  assert.ok(state.position <= 0.24);
  for (const target of [last, 4.22, 4.21, 4.19, 4.2, end]) {
    for (let frame = 0; frame < 240; frame++) {
      state = advance(state.position, state.velocity, target, 1 / 60);
    }
    assert.equal(state.position, target);
  }
});

test('damping over the same elapsed time matches at different refresh rates', () => {
  const travel = (fps) => {
    let s = {position: 4, velocity: 0};
    for (let i = 0; i < fps / 4; i++) s = advance(s.position, s.velocity, 4.25, 1 / fps);
    return s.position;
  };
  assert.ok(Math.abs(travel(60) - travel(120)) < 1e-8);
});

test('all displays fit and the aisle is continuous at the thresholds', () => {
  for (const aspect of [0.42, 0.65, 1, 1.78, 2.1]) {
    for (let i = first; i <= last; i++) {
      const view = pose(i, aspect);
      const distance = Math.abs((i % 2 === 0 ? 5 : -5) - view.x);
      const fraction = 3.56 / (2 * Math.tan(view.fov * Math.PI / 360) * distance);
      assert.ok(fraction / aspect / 2 + Math.abs(view.offsetX) < 0.5);
      assert.ok(fraction / 2 + Math.abs(view.offsetY) < 0.5);
      for (const delta of [-1e-5, 0, 1e-5]) {
        const threshold = pose(i + 0.5 + delta, aspect);
        assert.equal(Math.abs(threshold.yaw), 0);
        assert.ok(Math.abs(threshold.z + 12 * (i - first + 1)) < 1e-5);
      }
    }
  }
});

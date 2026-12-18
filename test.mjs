import test from "node:test";
import assert from "node:assert/strict";
import {
  projectedForeEdgeWidthCm,
  centerStartingPage,
  validateFoldability,
  inkSaverRatio,
} from "./geometry.mjs";

test("projectedForeEdgeWidthCm scales accurately across display angles", () => {
  assert.equal(projectedForeEdgeWidthCm({ bookHeightCm: 20, openAngleDeg: 90 }), 19.23);
  assert.equal(projectedForeEdgeWidthCm({ bookHeightCm: 20, openAngleDeg: 120 }), 23.56);
  assert.equal(projectedForeEdgeWidthCm({ bookHeightCm: 20, openAngleDeg: 180 }), 27.2);
});

test("centerStartingPage centers required sheets cleanly", () => {
  const res = centerStartingPage({ firstUsablePage: 5, lastUsablePage: 344, requiredSheets: 130 });
  assert.equal(res.fits, true);
  assert.equal(res.availableSheets, 170);
  assert.equal(res.paddingSheetsEachSide, 20);
  assert.equal(res.startPage, 45);
  assert.equal(res.endPage, 304);
});

test("validateFoldability catches sub-2mm gaps and sub-5mm cut-and-fold strips", () => {
  const bad = validateFoldability([[20, 23.5], [24.8, 60]], "cutfold");
  assert.equal(bad.foldable, false);
  assert.equal(bad.warnings.length, 2);

  const good = validateFoldability([[20, 32], [38, 60]], "cutfold");
  assert.equal(good.foldable, true);
});

test("inkSaverRatio computes color ink savings for ±2.6mm fore-edge wrap", () => {
  assert.equal(inkSaverRatio({ totalStripWidthMm: 18, printedBandHalfWidthMm: 2.6 }), 71.1);
});

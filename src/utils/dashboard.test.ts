import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLibraryStats,
  computeSpecialtyBreakdown,
  computeUploadTimeline,
} from './dashboard';
import { SEED_FILES } from '../data/seedFiles';
import { enrichFiles, mergeAiTiers } from './guides';

test('computeSpecialtyBreakdown sums accurately across all 87 guides and tracks AI tiers', () => {
  const enriched = enrichFiles(SEED_FILES);
  const guides = mergeAiTiers(enriched, {
    [enriched[0].id]: 'Emergency',
    [enriched[1].id]: 'Core',
  });
  const rows = computeSpecialtyBreakdown(guides);
  assert.ok(rows.length >= 10);
  const total = rows.reduce((sum, r) => sum + r.total, 0);
  const emergency = rows.reduce((sum, r) => sum + r.emergency, 0);
  const core = rows.reduce((sum, r) => sum + r.core, 0);
  const unclassified = rows.reduce((sum, r) => sum + r.unclassified, 0);
  assert.equal(total, 87);
  assert.equal(emergency, 1);
  assert.equal(core, 1);
  assert.equal(unclassified, 85);
  assert.ok(rows[0].total >= rows[1].total);
});

test('computeUploadTimeline groups guides chronologically by UTC date with AI tier counts', () => {
  const enriched = enrichFiles(SEED_FILES);
  const guides = mergeAiTiers(enriched, { [enriched[0].id]: 'Emergency' });
  const points = computeUploadTimeline(guides);
  assert.ok(points.length > 0);
  const total = points.reduce((sum, p) => sum + p.count, 0);
  const emergencyTotal = points.reduce((sum, p) => sum + p.emergency, 0);
  assert.equal(total, 87);
  assert.equal(emergencyTotal, 1);
  for (let i = 1; i < points.length; i++) {
    assert.ok(points[i - 1].dateKey <= points[i].dateKey);
  }
});

test('computeLibraryStats computes AI tier shares and clamps saved count', () => {
  const enriched = enrichFiles(SEED_FILES);
  const guides = mergeAiTiers(enriched, {
    [enriched[0].id]: 'Emergency',
    [enriched[1].id]: 'Emergency',
    [enriched[2].id]: 'Core',
  });
  const stats = computeLibraryStats(guides, 9);
  assert.equal(stats.totalGuides, 87);
  assert.equal(stats.emergencyGuides, 2);
  assert.equal(stats.coreGuides, 1);
  assert.equal(stats.classifiedCount, 3);
  assert.equal(stats.emergencyPercent, 67);
  assert.equal(stats.corePercent, 33);
  assert.equal(stats.savedCount, 9);
  assert.equal(stats.savedPercent, Math.round((9 / 87) * 100));

  const emptyStats = computeLibraryStats([], 5);
  assert.equal(emptyStats.totalGuides, 0);
  assert.equal(emptyStats.emergencyGuides, 0);
  assert.equal(emptyStats.coreGuides, 0);
  assert.equal(emptyStats.savedCount, 0);
  assert.equal(emptyStats.savedPercent, 0);
});

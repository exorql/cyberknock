import test from 'node:test';
import assert from 'node:assert/strict';
import { combineLighthouseAttempts, median, targetFailures, labTargets, lcpGoalMs, lcpWarnings, lcpRegressionFailure } from '../scripts/lighthouse-stats.mjs';

const targets = labTargets;
function run(attempt, performance = 98, tbt = 70, lcp = 2200) {
  return {
    attempt, stage: 'after', page: 'home', pathname: '/', status: 'measured',
    scores: { performance, accessibility: 100, 'best-practices': 100, seo: 100 },
    metrics: { lcpMs: lcp, cls: 0, tbtMs: tbt, fcpMs: 1000, inpMs: null },
    auditErrors: [], targetFailures: performance < 90 ? ['performance'] : [],
    files: { json: `after/home${attempt === 1 ? '' : '-attempt-' + attempt}.report.json` },
  };
}

test('median rejects missing or invalid values instead of silently ignoring them', () => {
  assert.equal(median([84, 98, 99]), 98);
  assert.equal(median([98, 84, 99]), 98);
  assert.equal(median([70, 560, 1204]), 560);
  assert.equal(median([]), null);
  assert.equal(median([99, null, 98]), null);
});

test('one noisy low performance sample does not fail a passing median', () => {
  const result = combineLighthouseAttempts([run(1,84,560),run(2,98,71),run(3,99,65)], targets);
  assert.equal(result.scores.performance, 98);
  assert.equal(result.metrics.tbtMs, 71);
  assert.equal(result.attemptCount, 3);
  assert.equal(result.attempts[0].scores.performance, 84);
  assert.equal(result.attempts[2].files.json, 'after/home-attempt-3.report.json');
  assert.equal(result.meetsLabTargets, true);
});

test('two measured failures still fail at the original 90-point target', () => {
  const result = combineLighthouseAttempts([run(1,74,1204),run(2,84,560),run(3,98,71)], targets);
  assert.equal(result.scores.performance, 84);
  assert.equal(result.meetsLabTargets, false);
  assert.deepEqual(result.targetFailures, ['performance: 84 (target 90)']);
});

test('LCP and SEO are gated independently, while preview noindex SEO is excluded', () => {
  const slow = combineLighthouseAttempts([run(1,98,70,2700),run(2,99,70,2600),run(3,99,70,2200)], targets);
  assert.equal(slow.meetsLabTargets, true);
  assert.match(lcpWarnings(slow)[0], /2600ms/);
  assert.equal(lcpGoalMs, 2500);
  assert.deepEqual(lcpWarnings(run(1, 98, 70, 2500)), []);
  assert.equal(targetFailures(run(1, 98, 70, 3000), targets).length, 0);
  assert.ok(targetFailures(run(1, 98, 70, 3000.001), targets).some(v => v.includes('lcpMs:')));
  assert.ok(targetFailures(run(1, 98, 70, NaN), targets).some(v => v.includes('not measured')));
  const preview = { ...run(1), stage: 'preview', scores: { ...run(1).scores, seo: 0 } };
  assert.deepEqual(targetFailures(preview, targets), []);
});

test('unavailable navigation is not hidden by other good scores', () => {
  const missing = { ...run(2), status: 'unavailable', error: 'Chrome failed' };
  const result = combineLighthouseAttempts([run(1),missing,run(3)], targets);
  assert.equal(result.status, 'unavailable');
  assert.equal(result.meetsLabTargets, false);
  assert.ok(result.targetFailures.includes('measurement unavailable'));
});

test('audit errors remain surfaced even when the sampled median passes', () => {
  const bad = { ...run(1), auditErrors: [{ id: 'runtime', errorMessage: 'failed audit' }] };
  const result = combineLighthouseAttempts([bad,run(2),run(3)], targets);
  assert.equal(result.meetsLabTargets, false);
  assert.equal(result.auditErrors[0].attempt, 1);
});

test('material LCP regression requires both 500ms and 25 percent deterioration', () => {
  assert.equal(lcpRegressionFailure(run(1, 98, 70, 2499), 2000), null);
  assert.equal(lcpRegressionFailure(run(1, 98, 70, 2500), 2000), null);
  assert.match(lcpRegressionFailure(run(1, 98, 70, 2501), 2000), /regression/);
  assert.equal(lcpRegressionFailure(run(1, 98, 70, 2900), 2350), null);
  assert.equal(lcpRegressionFailure(run(1, 98, 70, 2700), undefined), null);
  assert.ok(targetFailures({ ...run(1, 98, 70, 2600), metrics: { lcpMs: 2600, cls: 0.101 } }, targets).some(v => v.startsWith('cls:')));
  assert.ok(targetFailures({ ...run(1, 98, 70, 2600), scores: { ...run(1).scores, seo: 94 } }, targets).some(v => v.startsWith('seo:')));
});

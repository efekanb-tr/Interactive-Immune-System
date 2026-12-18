import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASELINE_PARAMETERS,
  runImmuneSimulation,
  sanitizeOdeParameters,
} from './immuneOdeSolver';

test('sanitizeOdeParameters safely clamps out-of-range and NaN inputs', () => {
  const clamped = sanitizeOdeParameters({
    r_p: 9.9,
    k_inn: -5,
    k_adap: Number.NaN,
    u_reg: 0.01,
  });

  assert.equal(clamped.r_p, 0.45);
  assert.equal(clamped.k_inn, 0.05);
  assert.equal(clamped.k_adap, BASELINE_PARAMETERS.k_adap);
  assert.equal(clamped.u_reg, 0.10);
});

test('Baseline scenario resolves acute infection cleanly within 168 hours', () => {
  const res = runImmuneSimulation(BASELINE_PARAMETERS);
  assert.equal(res.series.length, 85); // 0 to 168h every 2h
  assert.equal(res.metrics.regimeStatus, 'Cleared');
  assert.ok(res.metrics.timeToClearance !== null && res.metrics.timeToClearance < 140);
  assert.ok(res.metrics.finalPathogenLoad < 1.0);
  assert.ok(res.metrics.peakPathogenLoad > BASELINE_PARAMETERS.P0);
});

test('Immunodeficiency scenario leads to Chronic-Uncontrolled regime', () => {
  const res = runImmuneSimulation({
    r_p: 0.24,
    k_inn: 0.07,
    k_adap: 0.03,
    u_reg: 0.60,
  });
  assert.equal(res.metrics.regimeStatus, 'Chronic-Uncontrolled');
  assert.equal(res.metrics.timeToClearance, null);
  assert.ok(res.metrics.finalPathogenLoad > 50);
});

test('Cytokine storm scenario (low u_reg) triggers Hyper-Inflammatory regime with elevated tissue damage', () => {
  const base = runImmuneSimulation(BASELINE_PARAMETERS);
  const storm = runImmuneSimulation({
    r_p: 0.22,
    k_inn: 0.22,
    k_adap: 0.14,
    u_reg: 0.12,
  });
  assert.equal(storm.metrics.regimeStatus, 'Hyper-Inflammatory');
  assert.ok(storm.metrics.peakCytokineLevel > base.metrics.peakCytokineLevel * 1.8);
  assert.ok(storm.metrics.peakTissueDamage > base.metrics.peakTissueDamage * 2.0);
});

test('Primed / Vaccinated scenario clears infection faster and with less damage than baseline', () => {
  const base = runImmuneSimulation(BASELINE_PARAMETERS);
  const primed = runImmuneSimulation({
    r_p: 0.18,
    k_inn: 0.20,
    k_adap: 0.26,
    u_reg: 0.68,
    A0: 0.55,
  });

  assert.equal(primed.metrics.regimeStatus, 'Cleared');
  assert.ok(
    primed.metrics.timeToClearance !== null &&
      base.metrics.timeToClearance !== null &&
      primed.metrics.timeToClearance < base.metrics.timeToClearance
  );
  assert.ok(primed.metrics.peakPathogenLoad < base.metrics.peakPathogenLoad);
  assert.ok(primed.metrics.peakTissueDamage < base.metrics.peakTissueDamage);
});

import {
  IMMUNE_CENTERS,
  EXPERIMENTAL_SCENARIOS,
  ASSESSMENT_QUESTIONS,
  ACADEMIC_REFERENCES,
} from '../data/immuneData';

test('Scientific dataset contains all 7 centers, 4 scenarios, 6 assessment challenges (including Thymic 2% selection & FBR loop), and 10 verified references', () => {
  assert.equal(IMMUNE_CENTERS.length, 7);
  assert.equal(EXPERIMENTAL_SCENARIOS.length, 4);
  assert.equal(ASSESSMENT_QUESTIONS.length, 6);
  assert.equal(ACADEMIC_REFERENCES.length, 10);

  // Verify Thymus mentions thymosin, thymopoietin, thymulin and 98% / 2%
  const thymus = IMMUNE_CENTERS.find((c) => c.id === 'thymus');
  assert.ok(thymus && thymus.whatItIs.includes('thymosin'));
  assert.ok(thymus && thymus.normalRole.includes('98%'));

  // Verify FBR assessment question and Thymic selection autoimmunity question exist
  assert.ok(ASSESSMENT_QUESTIONS.some((q) => q.id === 'q3-thymic-selection-autoimmunity'));
  assert.ok(ASSESSMENT_QUESTIONS.some((q) => q.id === 'q6-fbr-biomechanical-loop'));
});


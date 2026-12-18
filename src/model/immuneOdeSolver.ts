export interface OdeParameters {
  /** Pathogen Replication Rate (h^-1), valid range: 0.05 - 0.45 */
  r_p: number;
  /** Innate Clearance Efficiency (mL/(unit*h)), valid range: 0.05 - 0.40 */
  k_inn: number;
  /** Adaptive Activation Gain (h^-1), valid range: 0.02 - 0.30 */
  k_adap: number;
  /** Anti-Inflammatory / Regulatory Brake (dimensionless), valid range: 0.10 - 1.00 */
  u_reg: number;
  /** Initial Pathogen Inoculum P(0) (CFU-eq/mL), default 15 */
  P0?: number;
  /** Initial Adaptive Memory A(0) (normalized units), default 0.04 */
  A0?: number;
}

export interface TimePointData {
  time: number;
  /** Pathogen Load P(t) (CFU-eq/mL) */
  P: number;
  /** Innate Immune Activity I(t) (normalized units) */
  I: number;
  /** Adaptive Immune Response A(t) (normalized units) */
  A: number;
  /** Pro-inflammatory Cytokine Level C(t) (pg/mL-eq) */
  C: number;
  /** Tissue Damage / Stress Index D(t) (0-100 scale) */
  D: number;
  /** Effective Regulatory Damping Signal R_reg(t) (normalized units) */
  regDamping: number;
  /** Baseline comparison fields */
  P_base?: number;
  I_base?: number;
  A_base?: number;
  C_base?: number;
  D_base?: number;
}

export type RegimeStatus = 'Cleared' | 'Chronic-Uncontrolled' | 'Hyper-Inflammatory';

export interface SimulationMetrics {
  peakPathogenLoad: number;
  peakPathogenTime: number;
  timeToClearance: number | null;
  finalPathogenLoad: number;
  peakCytokineLevel: number;
  peakCytokineTime: number;
  peakInnateActivity: number;
  peakAdaptiveActivity: number;
  peakTissueDamage: number;
  cumulativeTissueDamageIndex: number;
  clearanceThresholdRatio: number;
  regimeStatus: RegimeStatus;
  regimeDescription: string;
}

export interface SimulationResult {
  params: Required<OdeParameters>;
  series: TimePointData[];
  metrics: SimulationMetrics;
}

export const BASELINE_PARAMETERS: Required<OdeParameters> = {
  r_p: 0.18,
  k_inn: 0.18,
  k_adap: 0.12,
  u_reg: 0.60,
  P0: 15.0,
  A0: 0.04,
};

export const PARAMETER_BOUNDS = {
  r_p: {
    min: 0.05,
    max: 0.45,
    step: 0.01,
    unit: 'h⁻¹',
    symbol: 'r_p',
    name: 'Pathogen Replication Rate',
    description: 'How quickly the invading microbe multiplies before hitting tissue limits.',
    mechanism: 'Higher r_p creates a steeper initial surge, testing whether fast innate defense can hold the line until adaptive cells expand.',
  },
  k_inn: {
    min: 0.05,
    max: 0.40,
    step: 0.01,
    unit: 'mL/(unit·h)',
    symbol: 'k_inn',
    name: 'Innate Clearance Efficiency',
    description: 'How effectively first-responder white blood cells (neutrophils and macrophages) destroy microbes.',
    mechanism: 'Controls early containment during hours 0–48. Low k_inn models weakened first-line defense, allowing rapid pathogen growth.',
  },
  k_adap: {
    min: 0.02,
    max: 0.30,
    step: 0.01,
    unit: 'h⁻¹',
    symbol: 'k_adap',
    name: 'Adaptive Activation Gain',
    description: 'How quickly specialized T cells and antibody-producing B cells ramp up after detecting a threat.',
    mechanism: 'Drives targeted clearance during hours 48–168. Low k_adap models a weakened or delayed adaptive immune response.',
  },
  u_reg: {
    min: 0.10,
    max: 1.00,
    step: 0.02,
    unit: 'dimensionless',
    symbol: 'u_reg',
    name: 'Anti-Inflammatory Brake',
    description: 'Strength of the negative-feedback brake (regulatory T cells, anti-inflammatory signals, and cortisol) that dials down inflammation.',
    mechanism: 'Prevents runaway cytokine spikes and supports tissue repair. Low u_reg (< 0.25) triggers a damaging cytokine storm.',
  },
} as const;

/**
 * Fixed illustrative physiological model constants (educational lumped-parameter values)
 */
export const MODEL_CONSTANTS = {
  /** Pathogen carrying capacity K_p (CFU-eq/mL) */
  K_p: 1000.0,
  /** Adaptive effector killing efficiency k_kill_A (mL/(unit*h)) */
  k_kill_A: 0.28,
  /** Basal innate surveillance activity I_basal (normalized units) */
  I_basal: 0.10,
  /** Basal cytokine tone C_basal (pg/mL-eq) */
  C_basal: 2.0,
  /** Half-saturation pathogen density for innate PRR/TLR activation (CFU-eq/mL) */
  K_half_P: 35.0,
  /** Half-saturation cytokine concentration for positive innate recruitment (pg/mL-eq) */
  K_half_C: 90.0,
  /** Half-saturation antigen load for APC presentation (CFU-eq/mL) */
  K_half_A: 25.0,
  /** Max innate recruitment rate by PAMPs alpha_I (unit/h) */
  alpha_I: 0.16,
  /** Cytokine-driven positive feedback gain on innate recruitment beta_C (unit/h) */
  beta_C: 0.22,
  /** Innate natural apoptosis/resolution rate d_I (h^-1) */
  d_I: 0.065,
  /** Adaptive clonal proliferation capacity A_max (normalized units) */
  A_max: 4.5,
  /** Adaptive contraction rate d_A (h^-1) */
  d_A: 0.015,
  /** Cytokine secretion rate per active innate/PAMP complex alpha_C (pg/(mL*h)) */
  alpha_C: 48.0,
  /** Regulatory inhibition strength on cytokine transcription eta_reg (dimensionless) */
  eta_reg: 2.4,
  /** Cytokine clearance/degradation rate d_C (h^-1) */
  d_C: 0.11,
  /** Direct pathogen cytotoxicity weight omega_P (index/h) */
  omega_P: 0.85,
  /** Bystander inflammatory cytokine toxicity weight omega_C (index/(pg/mL * h)) */
  omega_C: 0.013,
  /** Safe cytokine threshold before bystander endothelial damage C_thresh (pg/mL-eq) */
  C_thresh: 45.0,
  /** Tissue regeneration and resolution rate constant r_repair (h^-1) */
  r_repair: 0.018,
};

export function clampParameter(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, value));
}

export function sanitizeOdeParameters(input: Partial<OdeParameters>): Required<OdeParameters> {
  return {
    r_p: clampParameter(
      input.r_p ?? BASELINE_PARAMETERS.r_p,
      PARAMETER_BOUNDS.r_p.min,
      PARAMETER_BOUNDS.r_p.max,
      BASELINE_PARAMETERS.r_p
    ),
    k_inn: clampParameter(
      input.k_inn ?? BASELINE_PARAMETERS.k_inn,
      PARAMETER_BOUNDS.k_inn.min,
      PARAMETER_BOUNDS.k_inn.max,
      BASELINE_PARAMETERS.k_inn
    ),
    k_adap: clampParameter(
      input.k_adap ?? BASELINE_PARAMETERS.k_adap,
      PARAMETER_BOUNDS.k_adap.min,
      PARAMETER_BOUNDS.k_adap.max,
      BASELINE_PARAMETERS.k_adap
    ),
    u_reg: clampParameter(
      input.u_reg ?? BASELINE_PARAMETERS.u_reg,
      PARAMETER_BOUNDS.u_reg.min,
      PARAMETER_BOUNDS.u_reg.max,
      BASELINE_PARAMETERS.u_reg
    ),
    P0: clampParameter(input.P0 ?? BASELINE_PARAMETERS.P0, 0.1, 500, BASELINE_PARAMETERS.P0),
    A0: clampParameter(input.A0 ?? BASELINE_PARAMETERS.A0, 0.01, 2.5, BASELINE_PARAMETERS.A0),
  };
}

interface StateVector {
  P: number;
  I: number;
  A: number;
  C: number;
  D: number;
}

function computeDerivatives(state: StateVector, p: Required<OdeParameters>): StateVector {
  const {
    K_p,
    k_kill_A,
    I_basal,
    C_basal,
    K_half_P,
    K_half_C,
    K_half_A,
    alpha_I,
    beta_C,
    d_I,
    A_max,
    d_A,
    alpha_C,
    eta_reg,
    d_C,
    omega_P,
    omega_C,
    C_thresh,
    r_repair,
  } = MODEL_CONSTANTS;

  const P = Math.max(0, state.P);
  const I = Math.max(0, state.I);
  const A = Math.max(0, state.A);
  const C = Math.max(0, state.C);
  const D = Math.min(100, Math.max(0, state.D));

  // 1. Pathogen dynamics: Logistic growth minus innate phagocytosis and adaptive clearance
  // Small threshold extinction below 0.02 CFU-eq/mL represents complete sterilizing clearance
  const growthFactor = P < 0.02 ? 0 : p.r_p * P * (1 - P / K_p);
  const dP = growthFactor - p.k_inn * I * P - k_kill_A * A * P;

  // 2. Innate Immune Activity: PAMP-TLR recruitment + cytokine positive feedback - regulated apoptosis
  const innateCompetency = Math.min(1.25, 0.35 + 3.6 * p.k_inn);
  const pampSignal = P / (P + K_half_P);
  const cytokineFeedback = (C / (C + K_half_C)) * (1 - 0.55 * p.u_reg);
  const dI =
    innateCompetency * (alpha_I * pampSignal + beta_C * cytokineFeedback * (I / (I + 0.35))) -
    d_I * (1 + 0.65 * p.u_reg) * (I - I_basal);

  // 3. Adaptive Immune Response: APC-driven activation + clonal expansion - contraction
  const antigenPresentation = (P / (P + K_half_A)) * I;
  const clonalAmplification = 1 + 1.45 * A;
  const logisticCap = Math.max(0, 1 - A / A_max);
  const dA =
    p.k_adap * antigenPresentation * clonalAmplification * logisticCap -
    d_A * Math.max(0, A - p.A0);

  // 4. Pro-inflammatory Cytokine Level: PAMP + autocrine amplification damped by u_reg (IL-10/cortisol)
  const autocrineLoop = (0.42 * I * I * (C / (C + 65.0))) / (1 + eta_reg * p.u_reg * p.u_reg);
  const primarySecretion = (alpha_C * I * pampSignal) / (1 + 0.9 * p.u_reg);
  const dC =
    primarySecretion +
    alpha_C * autocrineLoop -
    d_C * (0.55 + 1.15 * p.u_reg) * (C - C_basal);

  // 5. Tissue Damage / Stress Index: Direct pathogen cytotoxicity + bystander cytokine injury - repair
  const excessCytokine = Math.max(0, C - C_thresh);
  const damageRate = (omega_P * (P / K_p) * 18.0 + omega_C * excessCytokine) * (1 - D / 100.0);
  const repairRate = r_repair * (0.4 + 0.9 * p.u_reg) * D;
  const dD = damageRate - repairRate;

  return { dP, dI, dA, dC, dD } as unknown as StateVector;
}

function rk4Step(state: StateVector, dt: number, p: Required<OdeParameters>): StateVector {
  const k1 = computeDerivatives(state, p) as unknown as {
    dP: number;
    dI: number;
    dA: number;
    dC: number;
    dD: number;
  };

  const s2: StateVector = {
    P: Math.max(0, state.P + 0.5 * dt * k1.dP),
    I: Math.max(0, state.I + 0.5 * dt * k1.dI),
    A: Math.max(0, state.A + 0.5 * dt * k1.dA),
    C: Math.max(0, state.C + 0.5 * dt * k1.dC),
    D: Math.min(100, Math.max(0, state.D + 0.5 * dt * k1.dD)),
  };
  const k2 = computeDerivatives(s2, p) as unknown as typeof k1;

  const s3: StateVector = {
    P: Math.max(0, state.P + 0.5 * dt * k2.dP),
    I: Math.max(0, state.I + 0.5 * dt * k2.dI),
    A: Math.max(0, state.A + 0.5 * dt * k2.dA),
    C: Math.max(0, state.C + 0.5 * dt * k2.dC),
    D: Math.min(100, Math.max(0, state.D + 0.5 * dt * k2.dD)),
  };
  const k3 = computeDerivatives(s3, p) as unknown as typeof k1;

  const s4: StateVector = {
    P: Math.max(0, state.P + dt * k3.dP),
    I: Math.max(0, state.I + dt * k3.dI),
    A: Math.max(0, state.A + dt * k3.dA),
    C: Math.max(0, state.C + dt * k3.dC),
    D: Math.min(100, Math.max(0, state.D + dt * k3.dD)),
  };
  const k4 = computeDerivatives(s4, p) as unknown as typeof k1;

  const nextP = Math.max(0, state.P + (dt / 6) * (k1.dP + 2 * k2.dP + 2 * k3.dP + k4.dP));
  return {
    P: nextP < 0.01 ? 0 : nextP,
    I: Math.max(0, state.I + (dt / 6) * (k1.dI + 2 * k2.dI + 2 * k3.dI + k4.dI)),
    A: Math.max(0, state.A + (dt / 6) * (k1.dA + 2 * k2.dA + 2 * k3.dA + k4.dA)),
    C: Math.max(0, state.C + (dt / 6) * (k1.dC + 2 * k2.dC + 2 * k3.dC + k4.dC)),
    D: Math.min(100, Math.max(0, state.D + (dt / 6) * (k1.dD + 2 * k2.dD + 2 * k3.dD + k4.dD))),
  };
}

/**
 * Solves the 5-state coupled ODE immune response system over [0, 168] hours using 4th-order Runge-Kutta (RK4).
 */
export function runImmuneSimulation(
  rawParams: Partial<OdeParameters>,
  includeBaselineOverlay = true
): SimulationResult {
  const params = sanitizeOdeParameters(rawParams);
  const dt = 0.25; // 15-minute numerical integration step for high RK4 accuracy
  const totalHours = 168;
  const totalSteps = Math.round(totalHours / dt);

  let baselineSeries: TimePointData[] | null = null;
  if (includeBaselineOverlay) {
    baselineSeries = runImmuneSimulation(BASELINE_PARAMETERS, false).series;
  }

  let state: StateVector = {
    P: params.P0,
    I: MODEL_CONSTANTS.I_basal,
    A: params.A0,
    C: MODEL_CONSTANTS.C_basal,
    D: 0.0,
  };

  const series: TimePointData[] = [];

  let peakPathogenLoad = state.P;
  let peakPathogenTime = 0;
  let timeToClearance: number | null = null;
  let hasSurgedOrStarted = state.P >= 1.0;

  let peakCytokineLevel = state.C;
  let peakCytokineTime = 0;
  let peakInnateActivity = state.I;
  let peakAdaptiveActivity = state.A;
  let peakTissueDamage = state.D;
  let damageIntegral = 0;

  for (let step = 0; step <= totalSteps; step++) {
    const t = step * dt;

    if (state.P > peakPathogenLoad) {
      peakPathogenLoad = state.P;
      peakPathogenTime = t;
    }
    if (state.C > peakCytokineLevel) {
      peakCytokineLevel = state.C;
      peakCytokineTime = t;
    }
    if (state.I > peakInnateActivity) {
      peakInnateActivity = state.I;
    }
    if (state.A > peakAdaptiveActivity) {
      peakAdaptiveActivity = state.A;
    }
    if (state.D > peakTissueDamage) {
      peakTissueDamage = state.D;
    }

    if (hasSurgedOrStarted && t > 2 && state.P < 1.0 && timeToClearance === null) {
      timeToClearance = Number(t.toFixed(1));
    }
    if (state.P >= 1.0 && timeToClearance !== null) {
      // If pathogen rebounds above 1.0, reset clearance time
      timeToClearance = null;
    }

    // Record data point every 2 hours for clean, responsive scientific plotting (85 points over 168h)
    if (step % 8 === 0) {
      const idx = series.length;
      const basePt = baselineSeries ? baselineSeries[idx] : undefined;
      // Effective regulatory damping metric (IL-10 / cortisol suppression effort)
      const regDamping = Number(
        (params.u_reg * (0.35 * state.I + 0.008 * state.C) * 18.0).toFixed(2)
      );

      series.push({
        time: t,
        P: Number(state.P.toFixed(2)),
        I: Number(state.I.toFixed(3)),
        A: Number(state.A.toFixed(3)),
        C: Number(state.C.toFixed(2)),
        D: Number(state.D.toFixed(2)),
        regDamping: Math.min(100, regDamping),
        ...(basePt
          ? {
              P_base: basePt.P,
              I_base: basePt.I,
              A_base: basePt.A,
              C_base: basePt.C,
              D_base: basePt.D,
            }
          : {}),
      });
    }

    if (step < totalSteps) {
      const nextState = rk4Step(state, dt, params);
      damageIntegral += 0.5 * (state.D + nextState.D) * dt;
      state = nextState;
    }
  }

  const finalPathogenLoad = Number(state.P.toFixed(2));
  const cumulativeTissueDamageIndex = Number(
    Math.min(100, damageIntegral / totalHours).toFixed(2)
  );

  // Characteristic clearance ratio R_eff = r_p / (k_inn * I_char + k_kill_A * A_char)
  const characteristicClearanceRate =
    params.k_inn * Math.max(0.45, 0.55 * peakInnateActivity) +
    MODEL_CONSTANTS.k_kill_A * Math.max(0.25, 0.45 * peakAdaptiveActivity);
  const clearanceThresholdRatio = Number(
    (params.r_p / Math.max(0.01, characteristicClearanceRate)).toFixed(2)
  );

  let regimeStatus: RegimeStatus = 'Cleared';
  let regimeDescription =
    'Coordinated innate containment and adaptive clonal expansion eliminate the pathogen with bounded cytokine stress and tissue recovery.';

  const isHyperInflammatory =
    peakCytokineLevel >= 175 ||
    (params.u_reg <= 0.32 && peakCytokineLevel >= 120);
  const isUncontrolled = finalPathogenLoad >= 5.0 || timeToClearance === null;

  if (isHyperInflammatory && params.u_reg <= 0.38) {
    regimeStatus = 'Hyper-Inflammatory';
    regimeDescription =
      'Insufficient regulatory damping (u_reg) enables positive autocrine cytokine amplification, causing excessive bystander tissue damage.';
  } else if (isUncontrolled) {
    regimeStatus = 'Chronic-Uncontrolled';
    regimeDescription =
      'Pathogen replication outpaces combined innate and adaptive clearance capacity, resulting in persistent infection and sustained antigenic load.';
  } else if (isHyperInflammatory) {
    regimeStatus = 'Hyper-Inflammatory';
    regimeDescription =
      'Elevated pro-inflammatory cytokine surge causes excessive bystander tissue stress despite eventual pathogen clearance.';
  }

  return {
    params,
    series,
    metrics: {
      peakPathogenLoad: Number(peakPathogenLoad.toFixed(2)),
      peakPathogenTime: Number(peakPathogenTime.toFixed(1)),
      timeToClearance,
      finalPathogenLoad,
      peakCytokineLevel: Number(peakCytokineLevel.toFixed(2)),
      peakCytokineTime: Number(peakCytokineTime.toFixed(1)),
      peakInnateActivity: Number(peakInnateActivity.toFixed(2)),
      peakAdaptiveActivity: Number(peakAdaptiveActivity.toFixed(2)),
      peakTissueDamage: Number(peakTissueDamage.toFixed(2)),
      cumulativeTissueDamageIndex,
      clearanceThresholdRatio,
      regimeStatus,
      regimeDescription,
    },
  };
}

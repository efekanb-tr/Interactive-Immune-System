import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import {
  BASELINE_PARAMETERS,
  OdeParameters,
  PARAMETER_BOUNDS,
  runImmuneSimulation,
  sanitizeOdeParameters,
} from '../model/immuneOdeSolver';
import { EXPERIMENTAL_SCENARIOS, ExperimentalScenario } from '../data/immuneData';
import { MathText, MVar } from './MathText';
import {
  RotateCcw,
  Sliders,
  Activity,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
} from 'lucide-react';

interface QuantitativeSimulatorViewProps {
  params: Required<OdeParameters>;
  onChangeParams: (next: Required<OdeParameters>) => void;
  activeScenarioId: string;
  onSelectScenario: (scenario: ExperimentalScenario) => void;
  mode: 'simulator' | 'scenarios';
  onSwitchMode: (mode: 'simulator' | 'scenarios') => void;
}

const PARAM_RENDER_META: Record<
  'r_p' | 'k_inn' | 'k_adap' | 'u_reg',
  { base: string; sub: string; unitNode: React.ReactNode }
> = {
  r_p: {
    base: 'r',
    sub: 'p',
    unitNode: (
      <span>
        h<sup>&minus;1</sup>
      </span>
    ),
  },
  k_inn: {
    base: 'k',
    sub: 'inn',
    unitNode: <span>mL/(unit&middot;h)</span>,
  },
  k_adap: {
    base: 'k',
    sub: 'adap',
    unitNode: (
      <span>
        h<sup>&minus;1</sup>
      </span>
    ),
  },
  u_reg: {
    base: 'u',
    sub: 'reg',
    unitNode: <span>dimensionless</span>,
  },
};

export const QuantitativeSimulatorView: React.FC<QuantitativeSimulatorViewProps> = ({
  params,
  onChangeParams,
  activeScenarioId,
  onSelectScenario,
  mode,
  onSwitchMode,
}) => {
  const [showBaselineOverlay, setShowBaselineOverlay] = useState<boolean>(true);
  const [draftInputs, setDraftInputs] = useState<Record<string, string>>({
    r_p: params.r_p.toFixed(2),
    k_inn: params.k_inn.toFixed(2),
    k_adap: params.k_adap.toFixed(2),
    u_reg: params.u_reg.toFixed(2),
  });

  React.useEffect(() => {
    setDraftInputs({
      r_p: params.r_p.toFixed(2),
      k_inn: params.k_inn.toFixed(2),
      k_adap: params.k_adap.toFixed(2),
      u_reg: params.u_reg.toFixed(2),
    });
  }, [params.r_p, params.k_inn, params.k_adap, params.u_reg]);

  const simResult = useMemo(() => runImmuneSimulation(params, true), [params]);
  const baselineResult = useMemo(() => runImmuneSimulation(BASELINE_PARAMETERS, false), []);

  const handleSliderChange = (key: 'r_p' | 'k_inn' | 'k_adap' | 'u_reg', rawVal: number) => {
    const next = sanitizeOdeParameters({ ...params, [key]: rawVal });
    onChangeParams(next);
  };

  const handleNumericInputChange = (key: 'r_p' | 'k_inn' | 'k_adap' | 'u_reg', rawText: string) => {
    setDraftInputs((prev) => ({ ...prev, [key]: rawText }));
    const parsed = Number.parseFloat(rawText);
    if (!Number.isNaN(parsed)) {
      const next = sanitizeOdeParameters({ ...params, [key]: parsed });
      onChangeParams(next);
    }
  };

  const handleNumericBlur = (key: 'r_p' | 'k_inn' | 'k_adap' | 'u_reg') => {
    const parsed = Number.parseFloat(draftInputs[key]);
    const next = sanitizeOdeParameters({ ...params, [key]: parsed });
    onChangeParams(next);
    setDraftInputs((prev) => ({ ...prev, [key]: next[key].toFixed(2) }));
  };

  const handleResetToBaseline = () => {
    onSelectScenario(EXPERIMENTAL_SCENARIOS[0]);
  };

  const { metrics, series } = simResult;
  const baseMetrics = baselineResult.metrics;

  const renderRegimeIndicator = (status: typeof metrics.regimeStatus) => {
    if (status === 'Cleared') {
      return (
        <div className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Cleared (Homeostatic Recovery)</span>
        </div>
      );
    }
    if (status === 'Hyper-Inflammatory') {
      return (
        <div className="inline-flex items-center gap-1.5 text-rose-700 font-semibold text-sm">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
          <span>Hyper-Inflammatory (Cytokine Storm)</span>
        </div>
      );
    }
    return (
      <div className="inline-flex items-center gap-1.5 text-amber-700 font-semibold text-sm">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>Chronic-Uncontrolled (Persistent Load)</span>
      </div>
    );
  };

  const activeScenario =
    EXPERIMENTAL_SCENARIOS.find((s) => s.id === activeScenarioId) || EXPERIMENTAL_SCENARIOS[0];

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#09318D]">
            {mode === 'simulator'
              ? '4th-Order Runge-Kutta (RK4) Coupled ODE Simulator'
              : 'Experimental "What-If" Scenarios Lab'}
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
            {mode === 'simulator'
              ? 'Immune Response Dynamics (0 – 168 Hours)'
              : 'Experimental Scenarios & Baseline Comparison'}
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 p-1 bg-[#F4F7FB] border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => onSwitchMode('simulator')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'simulator'
                  ? 'bg-[#09318D] text-white'
                  : 'text-slate-700 hover:text-[#09318D]'
              }`}
            >
              ODE Simulator
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('scenarios')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'scenarios'
                  ? 'bg-[#09318D] text-white'
                  : 'text-slate-700 hover:text-[#09318D]'
              }`}
            >
              Scenarios Lab
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetToBaseline}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#09318D] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Baseline</span>
          </button>
        </div>
      </div>

      {/* Illustrative Educational Parameters Scope Note */}
      <div
        data-testid="illustrative-parameters-note"
        className="bg-[#F4F7FB] border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700"
      >
        <div>
          <strong className="text-[#09318D]">Illustrative Educational Parameters:</strong> The rate
          constants (<MVar base="r" sub="p" />, <MVar base="k" sub="inn" />,{' '}
          <MVar base="k" sub="adap" />, <MVar base="u" sub="reg" />) reproduce established
          biological timescales—fast innate defense in <strong>hours</strong>, targeted adaptive
          immunity over <strong>days</strong>, and active recovery via{' '}
          <strong>regulatory T cells, IL-10, TGF-&beta;, and omega-3 pro-resolving lipids</strong>.
        </div>
        <span className="font-mono text-[11px] text-[#09318D] whitespace-nowrap shrink-0">
          RK4 Step: &Delta;<span className="math-var">t</span> = 0.25 h
        </span>
      </div>

      {/* Screen 6 Scenario Preset Cards */}
      {mode === 'scenarios' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXPERIMENTAL_SCENARIOS.map((scenario) => {
              const isSelected = activeScenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onSelectScenario(scenario)}
                  className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#09318D] text-white border-[#09318D] shadow-sm'
                      : 'bg-[#F4F7FB] text-[#0F172A] border-slate-200 hover:border-[#09318D]/50'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-mono ${
                        isSelected ? 'text-[#FD91CC]' : 'text-[#09318D]'
                      }`}
                    >
                      Scenario 0{scenario.number} · {scenario.badgeLabel}
                    </div>
                    <h3 className="text-sm font-bold mt-1 leading-snug">{scenario.title}</h3>
                  </div>
                  <div
                    className={`mt-3 pt-2.5 border-t text-xs flex items-center justify-between ${
                      isSelected
                        ? 'border-white/15 text-[#0EA5E9]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <span>
                      <MVar base="r" sub="p" /> = {scenario.parameters.r_p} ·{' '}
                      <MVar base="k" sub="inn" /> = {scenario.parameters.k_inn}
                    </span>
                    <span>
                      <MVar base="u" sub="reg" /> = {scenario.parameters.u_reg}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Scenario Breakdown + Side-by-Side Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F4F7FB] border border-slate-200 rounded-xl p-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#09318D]">
                <FlaskConical className="w-4 h-4 text-[#FD91CC]" />
                <span>ACTIVE EXPERIMENTAL PROTOCOL · SCENARIO 0{activeScenario.number}</span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">{activeScenario.title}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                  <div className="text-xs font-semibold text-[#09318D] mb-1">
                    1. Initial Conditions
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <MathText text={activeScenario.initialConditionsSummary} />
                  </p>
                </div>
                <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                  <div className="text-xs font-semibold text-[#09318D] mb-1">
                    2. Manipulated Variables
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <MathText text={activeScenario.manipulatedVariablesSummary} />
                  </p>
                </div>
                <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                  <div className="text-xs font-semibold text-[#09318D] mb-1">
                    3. Expected Physiological Response
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <MathText text={activeScenario.expectedPhysiologicalResponse} />
                  </p>
                </div>
                <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                  <div className="text-xs font-semibold text-[#09318D] mb-1">
                    4. Underlying Cellular &amp; Control Mechanism
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <MathText text={activeScenario.underlyingMechanism} />
                  </p>
                </div>
              </div>

              {activeScenario.clinicalTranslationNote && (
                <div className="bg-white p-3.5 rounded-lg border border-[#09318D]/30 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#09318D]">
                    Clinical &amp; Bioengineering Translation:
                  </strong>{' '}
                  <MathText text={activeScenario.clinicalTranslationNote} />
                </div>
              )}
            </div>

            {/* Side-by-Side Quantitative Comparison Table against Baseline */}
            <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-4 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#09318D] mb-1">
                  SIDE-BY-SIDE BENCHMARK VS. BASELINE
                </div>
                <h4 className="text-sm font-bold text-[#0F172A] mb-3">
                  Perturbed Response vs. Normal Homeostatic Baseline
                </h4>

                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 text-left">
                      <th className="py-2 font-medium">Metric</th>
                      <th className="py-2 font-mono text-right">Baseline</th>
                      <th className="py-2 font-mono text-right text-[#09318D]">Current Run</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    <tr>
                      <td className="py-2 font-sans text-slate-700">
                        Peak Pathogen <MVar base="P" sub="max" />
                      </td>
                      <td className="py-2 text-right text-slate-500">
                        {baseMetrics.peakPathogenLoad.toFixed(1)} CFU-eq/mL
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0F172A]">
                        {metrics.peakPathogenLoad.toFixed(1)} CFU-eq/mL
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-700">Time to Clearance</td>
                      <td className="py-2 text-right text-slate-500">
                        {baseMetrics.timeToClearance
                          ? `${baseMetrics.timeToClearance} h`
                          : 'Unresolved'}
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0F172A]">
                        {metrics.timeToClearance
                          ? `${metrics.timeToClearance} h`
                          : 'Not Cleared (>168 h)'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-700">
                        Peak Cytokine <MVar base="C" sub="max" />
                      </td>
                      <td className="py-2 text-right text-slate-500">
                        {baseMetrics.peakCytokineLevel.toFixed(1)} pg/mL-eq
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0F172A]">
                        {metrics.peakCytokineLevel.toFixed(1)} pg/mL-eq
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-700">
                        Peak Tissue Damage <MVar base="D" sub="max" />
                      </td>
                      <td className="py-2 text-right text-slate-500">
                        {baseMetrics.peakTissueDamage.toFixed(1)} / 100
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0F172A]">
                        {metrics.peakTissueDamage.toFixed(1)} / 100
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-700">Cumulative Damage Index</td>
                      <td className="py-2 text-right text-slate-500">
                        {baseMetrics.cumulativeTissueDamageIndex.toFixed(1)} / 100
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0F172A]">
                        {metrics.cumulativeTissueDamageIndex.toFixed(1)} / 100
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans text-slate-700">System Regime</td>
                      <td className="py-2 text-right text-emerald-700 font-sans">
                        {baseMetrics.regimeStatus}
                      </td>
                      <td className="py-2 text-right font-semibold font-sans text-[#09318D]">
                        {metrics.regimeStatus}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <strong className="text-[#0F172A]">Regime Diagnosis:</strong>{' '}
                <MathText text={metrics.regimeDescription} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Derived Quantitative Metrics Strip (5 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            Peak Pathogen Load (<MVar base="P" sub="max" />)
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              data-testid="metric-peak-pathogen"
              className="text-2xl font-bold font-mono tabular-nums text-[#0F172A]"
            >
              {metrics.peakPathogenLoad.toFixed(1)}
            </span>
            <span className="text-xs font-mono text-slate-500">CFU-eq/mL</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            At <span className="math-var">t</span> = {metrics.peakPathogenTime} h (Base:{' '}
            {baseMetrics.peakPathogenLoad.toFixed(1)})
          </div>
        </div>

        <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            Time to Clearance (<span className="math-var">P</span> &lt; 1)
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              data-testid="metric-clearance-time"
              className="text-2xl font-bold font-mono tabular-nums text-[#09318D]"
            >
              {metrics.timeToClearance !== null ? `${metrics.timeToClearance}` : '> 168'}
            </span>
            <span className="text-xs font-mono text-slate-500">hours</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Final <span className="math-var">P</span>(168 h):{' '}
            {metrics.finalPathogenLoad.toFixed(2)} CFU-eq/mL
          </div>
        </div>

        <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            Peak Cytokine Level (<MVar base="C" sub="max" />)
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              data-testid="metric-peak-cytokine"
              className="text-2xl font-bold font-mono tabular-nums text-[#0F172A]"
            >
              {metrics.peakCytokineLevel.toFixed(1)}
            </span>
            <span className="text-xs font-mono text-slate-500">pg/mL-eq</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            At <span className="math-var">t</span> = {metrics.peakCytokineTime} h (Base:{' '}
            {baseMetrics.peakCytokineLevel.toFixed(1)})
          </div>
        </div>

        <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">Cumulative Tissue Damage</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              data-testid="metric-tissue-damage"
              className="text-2xl font-bold font-mono tabular-nums text-[#0F172A]"
            >
              {metrics.cumulativeTissueDamageIndex.toFixed(1)}
            </span>
            <span className="text-xs font-mono text-slate-500">/ 100 AUC</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Peak <MVar base="D" sub="max" />: {metrics.peakTissueDamage.toFixed(1)} / 100
          </div>
        </div>

        <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
          <div className="text-xs text-slate-500 font-medium">System Regime Status</div>
          <div data-testid="metric-regime-status" className="mt-1">
            {renderRegimeIndicator(metrics.regimeStatus)}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Threshold <MVar base="R" sub="eff" /> = {metrics.clearanceThresholdRatio}
          </div>
        </div>
      </div>

      {/* Main Two-Column Scientific Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 4 Interactive Parameter Controls */}
        <div className="lg:col-span-4 bg-[#F4F7FB] border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#09318D]" />
              <h3 className="text-sm font-bold text-[#0F172A]">
                ODE Parameter Controls (RK4 Live)
              </h3>
            </div>
            <span className="text-xs text-[#09318D]">
              &Delta;<span className="math-var">t</span> = 0.25 h
            </span>
          </div>

          {(['r_p', 'k_inn', 'k_adap', 'u_reg'] as const).map((key) => {
            const meta = PARAMETER_BOUNDS[key];
            const renderMeta = PARAM_RENDER_META[key];
            const val = params[key];
            const baseVal = BASELINE_PARAMETERS[key];

            return (
              <div
                key={key}
                className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <label
                      htmlFor={`input-${key}`}
                      className="text-xs font-bold text-[#0F172A] block"
                    >
                      {meta.name} (<MVar base={renderMeta.base} sub={renderMeta.sub} />)
                    </label>
                    <div className="text-[11px] text-slate-500">
                      Range: [{meta.min.toFixed(2)} – {meta.max.toFixed(2)}] {renderMeta.unitNode} ·
                      Base: {baseVal.toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <input
                      id={`input-${key}`}
                      type="number"
                      min={meta.min}
                      max={meta.max}
                      step={meta.step}
                      value={draftInputs[key]}
                      onChange={(e) => handleNumericInputChange(key, e.target.value)}
                      onBlur={() => handleNumericBlur(key)}
                      aria-label={`${meta.name} numeric input`}
                      className="w-20 px-2 py-1 text-xs font-mono font-semibold text-right text-[#09318D] bg-[#F4F7FB] border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-[#09318D]"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  min={meta.min}
                  max={meta.max}
                  step={meta.step}
                  value={val}
                  onChange={(e) => handleSliderChange(key, Number.parseFloat(e.target.value))}
                  aria-label={`${meta.name} slider`}
                  className="w-full accent-[#09318D] cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />

                <p className="text-xs text-slate-600 leading-relaxed">
                  <MathText text={meta.description} />
                </p>
                <div className="text-[11px] text-[#09318D] bg-[#F4F7FB] px-2.5 py-1.5 rounded border border-slate-200/80">
                  <strong>Physiological Mechanism:</strong> <MathText text={meta.mechanism} />
                </div>
              </div>
            );
          })}

          {/* Initial Memory A(0) Indicator */}
          <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex items-center justify-between text-xs">
            <div>
              <span className="font-semibold text-[#0F172A]">
                Initial Adaptive Memory <span className="math-var">A</span>(0):
              </span>
              <span className="ml-1.5 font-mono text-[#09318D] font-bold">
                {params.A0.toFixed(2)} units
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onChangeParams(
                  sanitizeOdeParameters({
                    ...params,
                    A0: params.A0 > 0.1 ? 0.04 : 0.55,
                  })
                )
              }
              className="px-2.5 py-1 text-xs font-medium text-[#09318D] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-300 rounded transition-colors cursor-pointer"
            >
              {params.A0 > 0.1 ? (
                <span>
                  Switch to Naive <span className="math-var">A</span>(0) = 0.04
                </span>
              ) : (
                <span>
                  Prime Memory <span className="math-var">A</span>(0) = 0.55
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Dynamic Scientific Visualizations */}
        <div className="lg:col-span-8 space-y-5">
          {/* Plot Controls Bar */}
          <div className="flex items-center justify-between gap-4 bg-[#F4F7FB] border border-slate-200 rounded-xl px-4 py-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0F172A]">
              <Activity className="w-4 h-4 text-[#0EA5E9]" />
              <span>
                Solid Curves = Current RK4 Solution · Dashed Curves = Normal Baseline Reference
              </span>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#09318D] cursor-pointer">
              <input
                type="checkbox"
                checked={showBaselineOverlay}
                onChange={(e) => setShowBaselineOverlay(e.target.checked)}
                className="accent-[#09318D] rounded"
              />
              <span>Show Baseline Comparison Overlay (Dashed)</span>
            </label>
          </div>

          {/* Chart 1: Pathogen Load P(t) & Pro-Inflammatory Cytokine Level C(t) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">
                  1. Pathogen Load <span className="math-var">P</span>(
                  <span className="math-var">t</span>) &amp; Pro-Inflammatory Cytokine Dynamics{' '}
                  <span className="math-var">C</span>(<span className="math-var">t</span>) [0 – 168 h]
                </h4>
                <p className="text-xs text-slate-500">
                  Left Axis: Pathogen Load <span className="math-var">P</span>(
                  <span className="math-var">t</span>) (CFU-eq/mL) · Right Axis: Pro-inflammatory
                  Cytokines <span className="math-var">C</span>(<span className="math-var">t</span>)
                  (pg/mL-eq)
                </p>
              </div>
              <span className="text-xs text-slate-500">
                Clearance threshold: <span className="math-var">P</span> &lt; 1.0 CFU-eq/mL
              </span>
            </div>

            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 10, right: 24, left: 8, bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Time Post-Infection t (hours)',
                      position: 'insideBottom',
                      offset: -10,
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fontSize: 11, fill: '#09318D' }}
                    label={{
                      value: 'P(t) [CFU-eq/mL]',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#09318D',
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 11, fill: '#DB2777' }}
                    label={{
                      value: 'C(t) [pg/mL-eq]',
                      angle: 90,
                      position: 'insideRight',
                      fontSize: 11,
                      fill: '#DB2777',
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      border: '1px solid #334155',
                      fontSize: '12px',
                      fontFamily: 'IBM Plex Mono, monospace',
                    }}
                    labelFormatter={(val) => `Time: t = ${val} hours`}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />

                  {showBaselineOverlay && (
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="P_base"
                      name="Baseline P(t) [CFU-eq/mL]"
                      stroke="#94A3B8"
                      strokeWidth={1.5}
                      strokeDasharray="5 5"
                      dot={false}
                      isAnimationActive={false}
                    />
                  )}
                  {showBaselineOverlay && (
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="C_base"
                      name="Baseline C(t) [pg/mL-eq]"
                      stroke="#F472B6"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      dot={false}
                      isAnimationActive={false}
                    />
                  )}

                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="P"
                    name="Pathogen Load P(t) [CFU-eq/mL]"
                    stroke="#09318D"
                    strokeWidth={2.75}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="C"
                    name="Cytokine Level C(t) [pg/mL-eq]"
                    stroke="#FD91CC"
                    strokeWidth={2.75}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Innate I(t) vs. Adaptive A(t) Immune Effector Kinetics */}
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">
                  2. Innate <span className="math-var">I</span>(<span className="math-var">t</span>)
                  &amp; Adaptive <span className="math-var">A</span>(
                  <span className="math-var">t</span>) Effector Response Kinetics [0 – 168 h]
                </h4>
                <p className="text-xs text-slate-500">
                  Normalized Activity Units · Rapid innate first-line activation vs. delayed
                  adaptive clonal expansion
                </p>
              </div>
              <span className="text-xs text-[#0EA5E9] font-medium">
                Peak <span className="math-var">I</span> = {metrics.peakInnateActivity} · Peak{' '}
                <span className="math-var">A</span> = {metrics.peakAdaptiveActivity}
              </span>
            </div>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 10, right: 24, left: 8, bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Time Post-Infection t (hours)',
                      position: 'insideBottom',
                      offset: -10,
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#0F172A' }}
                    label={{
                      value: 'Effector Activity (norm. units)',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#0F172A',
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      border: '1px solid #334155',
                      fontSize: '12px',
                      fontFamily: 'IBM Plex Mono, monospace',
                    }}
                    labelFormatter={(val) => `Time: t = ${val} hours`}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />

                  {showBaselineOverlay && (
                    <Line
                      type="monotone"
                      dataKey="I_base"
                      name="Baseline Innate I(t)"
                      stroke="#7DD3FC"
                      strokeWidth={1.5}
                      strokeDasharray="5 5"
                      dot={false}
                      isAnimationActive={false}
                    />
                  )}
                  {showBaselineOverlay && (
                    <Line
                      type="monotone"
                      dataKey="A_base"
                      name="Baseline Adaptive A(t)"
                      stroke="#93C5FD"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      dot={false}
                      isAnimationActive={false}
                    />
                  )}

                  <Line
                    type="monotone"
                    dataKey="I"
                    name="Innate Activity I(t) [Macrophage/Neutrophil]"
                    stroke="#0EA5E9"
                    strokeWidth={2.75}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="A"
                    name="Adaptive Response A(t) [T & B Effector/Antibody]"
                    stroke="#09318D"
                    strokeWidth={2.75}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Tissue Damage / Stress Index D(t) vs. Regulatory Damping Feedback */}
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#0F172A]">
                  3. Tissue Damage / Stress Index <span className="math-var">D</span>(
                  <span className="math-var">t</span>) &amp; Regulatory Negative Feedback [0 – 168 h]
                </h4>
                <p className="text-xs text-slate-500">
                  0 – 100 Scale · Collateral inflammatory injury vs. IL-10 / Cortisol / Treg damping
                  effort
                </p>
              </div>
              <span className="text-xs text-rose-600 font-medium">
                Hyper-Inflammatory Injury Threshold: <span className="math-var">D</span> &ge; 38
              </span>
            </div>

            <div className="w-full h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 10, right: 24, left: 8, bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Time Post-Infection t (hours)',
                      position: 'insideBottom',
                      offset: -10,
                      fontSize: 11,
                      fill: '#334155',
                    }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#0F172A' }}
                    label={{
                      value: 'Index (0 – 100 scale)',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#0F172A',
                    }}
                  />
                  <ReferenceLine
                    y={38}
                    stroke="#E11D48"
                    strokeDasharray="3 3"
                    label={{
                      value: 'Severe Tissue Stress Threshold (38)',
                      position: 'insideTopRight',
                      fill: '#E11D48',
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      border: '1px solid #334155',
                      fontSize: '12px',
                      fontFamily: 'IBM Plex Mono, monospace',
                    }}
                    labelFormatter={(val) => `Time: t = ${val} hours`}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />

                  {showBaselineOverlay && (
                    <Line
                      type="monotone"
                      dataKey="D_base"
                      name="Baseline Tissue Damage D(t)"
                      stroke="#94A3B8"
                      strokeWidth={1.5}
                      strokeDasharray="5 5"
                      dot={false}
                      isAnimationActive={false}
                    />
                  )}
                  <Line
                    type="monotone"
                    dataKey="D"
                    name="Tissue Damage Index D(t) [0–100]"
                    stroke="#E11D48"
                    strokeWidth={2.75}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="regDamping"
                    name="Regulatory Braking Effort [IL-10/Treg/Cortisol]"
                    stroke="#0EA5E9"
                    strokeWidth={2.25}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

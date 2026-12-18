import React from 'react';
import { MODEL_CONSTANTS, OdeParameters } from '../model/immuneOdeSolver';
import { MVar, MFrac } from './MathText';
import { Cpu, Scale, Activity, Gauge, ShieldAlert, ArrowRight } from 'lucide-react';

interface EngineeringValidationViewProps {
  currentParams: Required<OdeParameters>;
  onLaunchSimulator: () => void;
}

export const EngineeringValidationView: React.FC<EngineeringValidationViewProps> = ({
  currentParams,
  onLaunchSimulator,
}) => {
  const initialClearanceRate =
    currentParams.k_inn * MODEL_CONSTANTS.I_basal +
    MODEL_CONSTANTS.k_kill_A * currentParams.A0;
  const initialNetGrowthRate = currentParams.r_p - initialClearanceRate;

  const peakEffectorClearanceEstimate =
    currentParams.k_inn * 0.85 + MODEL_CONSTANTS.k_kill_A * (0.4 + 4.5 * currentParams.k_adap);
  const netPeakClearanceMargin = peakEffectorClearanceEstimate - currentParams.r_p;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#09318D]">
            Control Systems Engineering &amp; Model Validation
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
            Feedback Control, Governing Equations &amp; Biomaterials FBR Loop
          </h2>
        </div>
        <button
          type="button"
          onClick={onLaunchSimulator}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#09318D] hover:bg-[#0c3eb0] rounded-lg transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
        >
          <span>Return to Live ODE Simulator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Section 1: Closed-Loop Control Architecture (Moved cleanly from Screen 1) */}
      <section className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#09318D]">
          <Cpu className="w-4 h-4 text-[#0EA5E9]" />
          <span>1. Closed-Loop Immune Control Architecture</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-lg font-bold text-[#0F172A]">
              Positive vs. Negative Feedback &amp; Homeostatic Recovery
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Viewed as an engineering system, the immune response is a{' '}
              <strong>closed-loop feedback controller</strong> designed to reject a growing
              disturbance (pathogen load <span className="math-var">P</span>(
              <span className="math-var">t</span>)) while limiting wear on the plant (collateral
              tissue damage <span className="math-var">D</span>(<span className="math-var">t</span>
              )).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                <div className="text-xs font-semibold text-[#0EA5E9]">
                  Fast Loop (&tau; &approx; 1–12 h)
                </div>
                <h4 className="text-xs font-bold text-[#0F172A] mt-1">Innate First Responders</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Macrophages and neutrophils act as a rapid proportional brake (<MVar base="k" sub="inn" />{' '}
                  &middot; <span className="math-var">I</span> &middot;{' '}
                  <span className="math-var">P</span>) to buy time while adaptive cells ramp up.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                <div className="text-xs font-semibold text-[#FD91CC]">Positive Feedback</div>
                <h4 className="text-xs font-bold text-[#0F172A] mt-1">Signal Amplification</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Cytokines recruit more cells and drive rapid T/B-cell expansion (1 + 1.45 &middot;{' '}
                  <span className="math-var">A</span>) to overpower fast-dividing threats.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                <div className="text-xs font-semibold text-[#09318D]">
                  Negative Feedback (<MVar base="u" sub="reg" />)
                </div>
                <h4 className="text-xs font-bold text-[#0F172A] mt-1">Regulatory Braking</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Regulatory T cells, anti-inflammatory signals (IL-10, TGF-&beta;), and cortisol
                  stabilize the loop and restore tissue balance.
                </p>
              </div>
            </div>
          </div>

          {/* Control Mapping Block (Moved from Screen 1) */}
          <div className="lg:col-span-5 bg-[#061539] text-white rounded-xl p-5 border border-[#0EA5E9]/30 space-y-3">
            <div className="text-xs font-medium text-[#0EA5E9]">
              Control System Signal Mapping
            </div>
            <h4 className="text-sm font-bold text-white">
              Disturbance Rejection vs. Tissue Protection
            </h4>
            <div className="space-y-2 text-xs text-slate-200">
              <div className="p-2.5 rounded bg-[#09318D]/80 border border-white/10 flex justify-between gap-2">
                <span>Plant Disturbance:</span>
                <span className="text-[#FD91CC]">
                  Pathogen <span className="math-var">P</span>(<span className="math-var">t</span>) [
                  <MVar base="r" sub="p" />]
                </span>
              </div>
              <div className="p-2.5 rounded bg-[#09318D]/80 border border-white/10 flex justify-between gap-2">
                <span>Fast Controller (0–48 h):</span>
                <span className="text-[#0EA5E9]">
                  Innate <span className="math-var">I</span>(<span className="math-var">t</span>) [
                  <MVar base="k" sub="inn" />]
                </span>
              </div>
              <div className="p-2.5 rounded bg-[#09318D]/80 border border-white/10 flex justify-between gap-2">
                <span>High-Gain Integrator (48–168 h):</span>
                <span className="text-[#0EA5E9]">
                  Adaptive <span className="math-var">A</span>(<span className="math-var">t</span>) [
                  <MVar base="k" sub="adap" />]
                </span>
              </div>
              <div className="p-2.5 rounded bg-[#09318D]/80 border border-white/10 flex justify-between gap-2">
                <span>Negative Feedback Brake:</span>
                <span className="text-emerald-300">
                  Tregs / IL-10 / Cortisol [<MVar base="u" sub="reg" />]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Governing Coupled ODEs in Styled HTML/CSS Math */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#09318D]">
          <Scale className="w-4 h-4 text-[#09318D]" />
          <span>2. Governing 5-State Coupled ODE System</span>
        </div>
        <h3 className="text-lg font-bold text-[#0F172A]">
          Real-Time 4th-Order Runge-Kutta (RK4) Numerical Model
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          The simulator solves these five coupled differential equations over{' '}
          <span className="math-var">t</span> &isin; [0, 168] hours using a fixed RK4 step size of
          &Delta;<span className="math-var">t</span> = 0.25 h:
        </p>

        <div className="space-y-3.5">
          {/* Equation 1: dP/dt */}
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-4 overflow-x-auto">
            <div className="text-xs font-semibold text-[#09318D] mb-1.5">
              Equation (1) — Pathogen Load Balance [CFU-eq / (mL &middot; h)]
            </div>
            <div className="text-sm md:text-base text-[#0F172A] font-serif flex items-center flex-wrap gap-1.5">
              <MFrac
                num={
                  <>
                    d<span className="math-var">P</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />
              <span>=</span>
              <span>
                <MVar base="r" sub="p" /> <span className="math-var">P</span>
              </span>
              <span>
                (1 &minus;{' '}
                <MFrac
                  num={<span className="math-var">P</span>}
                  den={<MVar base="K" sub="p" />}
                />
                )
              </span>
              <span>&minus;</span>
              <span>
                <MVar base="k" sub="inn" /> <span className="math-var">I</span>(
                <span className="math-var">t</span>) <span className="math-var">P</span>
              </span>
              <span>&minus;</span>
              <span>
                <MVar base="k" sub="kill,A" /> <span className="math-var">A</span>(
                <span className="math-var">t</span>) <span className="math-var">P</span>
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1.5">
              Logistic pathogen growth capped at carrying capacity <MVar base="K" sub="p" />, minus
              killing by innate first responders and adaptive T/B effectors.
            </div>
          </div>

          {/* Equation 2: dI/dt */}
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-4 overflow-x-auto">
            <div className="text-xs font-semibold text-[#09318D] mb-1.5">
              Equation (2) — Innate Activity Recruitment [norm. unit / h]
            </div>
            <div className="text-sm md:text-base text-[#0F172A] font-serif flex items-center flex-wrap gap-1.5">
              <MFrac
                num={
                  <>
                    d<span className="math-var">I</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />
              <span>=</span>
              <span>
                <span className="math-var">&Phi;</span>(<MVar base="k" sub="inn" />) &middot; [
              </span>
              <span>
                <MVar base="α" sub="I" />
                <MFrac
                  num={<span className="math-var">P</span>}
                  den={
                    <>
                      <span className="math-var">P</span> + <MVar base="K" sub="half,P" />
                    </>
                  }
                />
              </span>
              <span>+</span>
              <span>
                <MVar base="β" sub="C" />
                <MFrac
                  num={<span className="math-var">C</span>}
                  den={
                    <>
                      <span className="math-var">C</span> + <MVar base="K" sub="half,C" />
                    </>
                  }
                />
                (1 &minus; 0.55 <MVar base="u" sub="reg" />)
                <MFrac
                  num={<span className="math-var">I</span>}
                  den={
                    <>
                      <span className="math-var">I</span> + 0.35
                    </>
                  }
                />
                ]
              </span>
              <span>&minus;</span>
              <span>
                <MVar base="d" sub="I" /> (1 + 0.65 <MVar base="u" sub="reg" />)(
                <span className="math-var">I</span> &minus; <MVar base="I" sub="basal" />)
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1.5">
              Fast recruitment triggered by pathogen sensors and cytokines, balanced by regulated
              return toward resting baseline <MVar base="I" sub="basal" />.
            </div>
          </div>

          {/* Equation 3: dA/dt */}
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-4 overflow-x-auto">
            <div className="text-xs font-semibold text-[#09318D] mb-1.5">
              Equation (3) — Adaptive Clonal Expansion [norm. unit / h]
            </div>
            <div className="text-sm md:text-base text-[#0F172A] font-serif flex items-center flex-wrap gap-1.5">
              <MFrac
                num={
                  <>
                    d<span className="math-var">A</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />
              <span>=</span>
              <span>
                <MVar base="k" sub="adap" />
              </span>
              <MFrac
                num={
                  <>
                    <span className="math-var">P</span> &middot; <span className="math-var">I</span>
                  </>
                }
                den={
                  <>
                    <span className="math-var">P</span> + <MVar base="K" sub="half,A" />
                  </>
                }
              />
              <span>
                (1 + 1.45 <span className="math-var">A</span>)
              </span>
              <span>
                (1 &minus;{' '}
                <MFrac
                  num={<span className="math-var">A</span>}
                  den={<MVar base="A" sub="max" />}
                />
                )
              </span>
              <span>&minus;</span>
              <span>
                <MVar base="d" sub="A" /> (<span className="math-var">A</span> &minus;{' '}
                <span className="math-var">A</span>(0))
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1.5">
              Antigen presentation (<span className="math-var">P</span> &middot;{' '}
              <span className="math-var">I</span>) triggers T- and B-cell proliferation up to{' '}
              <MVar base="A" sub="max" />, then contracts back toward memory{' '}
              <span className="math-var">A</span>(0).
            </div>
          </div>

          {/* Equation 4: dC/dt */}
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-4 overflow-x-auto">
            <div className="text-xs font-semibold text-[#09318D] mb-1.5">
              Equation (4) — Inflammatory Cytokine Balance [pg / (mL &middot; h)]
            </div>
            <div className="text-sm md:text-base text-[#0F172A] font-serif flex items-center flex-wrap gap-1.5">
              <MFrac
                num={
                  <>
                    d<span className="math-var">C</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />
              <span>=</span>
              <MFrac
                num={
                  <>
                    <MVar base="α" sub="C" /> <span className="math-var">I</span> &middot;{' '}
                    <MFrac
                      num={<span className="math-var">P</span>}
                      den={
                        <>
                          <span className="math-var">P</span> + <MVar base="K" sub="half,P" />
                        </>
                      }
                    />
                  </>
                }
                den={
                  <>
                    1 + 0.9 <MVar base="u" sub="reg" />
                  </>
                }
              />
              <span>+</span>
              <MFrac
                num={
                  <>
                    0.42 <MVar base="α" sub="C" /> <span className="math-var">I</span>
                    <sup>2</sup> &middot;{' '}
                    <MFrac
                      num={<span className="math-var">C</span>}
                      den={
                        <>
                          <span className="math-var">C</span> + 65
                        </>
                      }
                    />
                  </>
                }
                den={
                  <>
                    1 + <MVar base="η" sub="reg" /> <MVar base="u" sub="reg" sup="2" />
                  </>
                }
              />
              <span>&minus;</span>
              <span>
                <MVar base="d" sub="C" /> (0.55 + 1.15 <MVar base="u" sub="reg" />)(
                <span className="math-var">C</span> &minus; <MVar base="C" sub="basal" />)
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1.5">
              Primary alarm release plus self-amplifying feedback (<span className="math-var">I</span>
              <sup>2</sup>), damped in the denominator by regulatory brake{' '}
              <MVar base="u" sub="reg" sup="2" />.
            </div>
          </div>

          {/* Equation 5: dD/dt */}
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-4 overflow-x-auto">
            <div className="text-xs font-semibold text-[#09318D] mb-1.5">
              Equation (5) — Tissue Damage &amp; Repair [index / h]
            </div>
            <div className="text-sm md:text-base text-[#0F172A] font-serif flex items-center flex-wrap gap-1.5">
              <MFrac
                num={
                  <>
                    d<span className="math-var">D</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />
              <span>=</span>
              <span>
                [18 <MVar base="ω" sub="P" />
                <MFrac
                  num={<span className="math-var">P</span>}
                  den={<MVar base="K" sub="p" />}
                />
                + <MVar base="ω" sub="C" /> max(0, <span className="math-var">C</span> &minus;{' '}
                <MVar base="C" sub="thresh" />)] &middot; (1 &minus;{' '}
                <MFrac num={<span className="math-var">D</span>} den="100" />)
              </span>
              <span>&minus;</span>
              <span>
                <MVar base="r" sub="repair" /> (0.4 + 0.9 <MVar base="u" sub="reg" />){' '}
                <span className="math-var">D</span>
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1.5">
              Combines direct pathogen harm and excessive cytokine wear (above{' '}
              <MVar base="C" sub="thresh" /> = 45 pg/mL-eq), offset by regulated tissue repair.
            </div>
          </div>
        </div>

        {/* Parameter Dictionary Table */}
        <div className="pt-2 overflow-x-auto">
          <h4 className="text-sm font-bold text-[#0F172A] mb-2">
            Parameter Dictionary &amp; Unit Consistency
          </h4>
          <table className="w-full text-xs border-collapse border border-slate-200">
            <thead>
              <tr className="bg-[#F4F7FB] text-slate-700 border-b border-slate-200 text-left">
                <th className="p-2.5 font-semibold">Symbol</th>
                <th className="p-2.5 font-semibold">Parameter</th>
                <th className="p-2.5 font-semibold font-mono">Range / Value</th>
                <th className="p-2.5 font-semibold">Units</th>
                <th className="p-2.5 font-semibold">Model Basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="r" sub="p" />
                </td>
                <td className="p-2.5">Pathogen Replication Rate</td>
                <td className="p-2.5 font-mono">0.05 – 0.45 (Base 0.18)</td>
                <td className="p-2.5">
                  h<sup>&minus;1</sup>
                </td>
                <td className="p-2.5 text-[#09318D] font-medium">
                  Established timescale (doubling time{' '}
                  <MFrac num="ln(2)" den={<MVar base="r" sub="p" />} /> &approx; 1.5–14 h)
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="k" sub="inn" />
                </td>
                <td className="p-2.5">Innate Clearance Efficiency</td>
                <td className="p-2.5 font-mono">0.05 – 0.40 (Base 0.18)</td>
                <td className="p-2.5">mL / (unit &middot; h)</td>
                <td className="p-2.5 text-slate-700">
                  Illustrative educational rate constant (first-line killing)
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="k" sub="adap" />
                </td>
                <td className="p-2.5">Adaptive Activation Gain</td>
                <td className="p-2.5 font-mono">0.02 – 0.30 (Base 0.12)</td>
                <td className="p-2.5">
                  h<sup>&minus;1</sup>
                </td>
                <td className="p-2.5 text-slate-700">
                  Illustrative educational rate constant (48–96 h adaptive lag)
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="u" sub="reg" />
                </td>
                <td className="p-2.5">Anti-Inflammatory Brake</td>
                <td className="p-2.5 font-mono">0.10 – 1.00 (Base 0.60)</td>
                <td className="p-2.5">dimensionless</td>
                <td className="p-2.5 text-[#09318D] font-medium">
                  Established principle (Treg / IL-10 / cortisol negative feedback)
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="K" sub="p" />
                </td>
                <td className="p-2.5">Tissue Carrying Capacity</td>
                <td className="p-2.5 font-mono">1000.0</td>
                <td className="p-2.5">CFU-eq / mL</td>
                <td className="p-2.5 text-slate-700">Illustrative compartment ceiling</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="k" sub="kill,A" />
                </td>
                <td className="p-2.5">Adaptive Killing Rate</td>
                <td className="p-2.5 font-mono">0.28</td>
                <td className="p-2.5">mL / (unit &middot; h)</td>
                <td className="p-2.5 text-slate-700">
                  Illustrative educational constant (T<sub>C</sub> + antibody clearance)
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">
                  <MVar base="α" sub="C" />, <MVar base="d" sub="C" />
                </td>
                <td className="p-2.5">Cytokine Synthesis &amp; Decay</td>
                <td className="p-2.5 font-mono">48.0, 0.11</td>
                <td className="p-2.5">
                  pg/(mL&middot;h), h<sup>&minus;1</sup>
                </td>
                <td className="p-2.5 text-[#09318D] font-medium">
                  Established timescale (serum cytokine half-life ~2–6 h)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Stability & Clearance Thresholds */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#09318D]">
            <Activity className="w-4 h-4 text-[#FD91CC]" />
            <span>3. Stability &amp; Clearance Thresholds</span>
          </div>
          <h3 className="text-lg font-bold text-[#0F172A]">
            When Does the Immune System Clear an Infection?
          </h3>
          <p className="text-xs text-slate-700 leading-relaxed">
            Factoring <span className="math-var">P</span>(<span className="math-var">t</span>) from
            Equation (1) gives the instantaneous net growth rate{' '}
            <span className="math-var">&lambda;</span>(<span className="math-var">t</span>):
          </p>

          <div className="bg-white border border-slate-200 rounded-lg p-4 font-serif text-sm md:text-base text-[#0F172A] flex items-center flex-wrap gap-1.5">
            <MFrac num="1" den={<span className="math-var">P</span>} />
            <MFrac
              num={
                <>
                  d<span className="math-var">P</span>
                </>
              }
              den={
                <>
                  d<span className="math-var">t</span>
                </>
              }
            />
            <span> = </span>
            <span>
              <span className="math-var">&lambda;</span>(<span className="math-var">t</span>)
            </span>
            <span> = </span>
            <span>
              <MVar base="r" sub="p" /> (1 &minus;{' '}
              <MFrac
                num={<span className="math-var">P</span>}
                den={<MVar base="K" sub="p" />}
              />
              ) &minus; [<MVar base="k" sub="inn" /> <span className="math-var">I</span>(
              <span className="math-var">t</span>) + <MVar base="k" sub="kill,A" />{' '}
              <span className="math-var">A</span>(<span className="math-var">t</span>)]
            </span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
            <div>
              <strong>Clearance Condition:</strong> Pathogen load reverses and clears (
              <MFrac
                num={
                  <>
                    d<span className="math-var">P</span>
                  </>
                }
                den={
                  <>
                    d<span className="math-var">t</span>
                  </>
                }
              />{' '}
              &lt; 0) once combined immune killing exceeds replication rate:
            </div>
            <div className="bg-[#09318D] text-white px-4 py-2.5 rounded-lg text-sm font-serif">
              <MVar base="k" sub="inn" /> &middot; <span className="math-var">I</span>(
              <span className="math-var">t</span>) + <MVar base="k" sub="kill,A" /> &middot;{' '}
              <span className="math-var">A</span>(<span className="math-var">t</span>) &gt;{' '}
              <MVar base="r" sub="p" />
            </div>
            <p>
              <strong>Chronic Failure:</strong> If immune capacity stays below{' '}
              <MVar base="r" sub="p" />, the infection settles at a persistent high load (
              <span className="math-var">P</span>
              <sup>*</sup> &gt; 0).
            </p>
            <p>
              <strong>Cytokine Storm Instability:</strong> When <MVar base="u" sub="reg" /> drops
              below ~0.25, positive cytokine feedback outpaces clearance, driving severe collateral
              tissue damage.
            </p>
          </div>
        </div>

        {/* Live Threshold Diagnostic */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <p className="text-xs font-medium text-[#09318D]">Live Stability Readout</p>
            <h4 className="text-base font-bold text-[#0F172A] mt-0.5">
              Current Simulator Parameters
            </h4>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 bg-[#F4F7FB] rounded-lg border border-slate-200 flex justify-between">
                <span className="text-slate-600">
                  Pathogen Growth Rate <MVar base="r" sub="p" />:
                </span>
                <span className="font-bold font-mono text-[#0F172A]">
                  {currentParams.r_p.toFixed(3)} h<sup>&minus;1</sup>
                </span>
              </div>
              <div className="p-3 bg-[#F4F7FB] rounded-lg border border-slate-200 flex justify-between">
                <span className="text-slate-600">
                  Initial Clearance (<span className="math-var">t</span> = 0):
                </span>
                <span className="font-bold font-mono text-[#09318D]">
                  {initialClearanceRate.toFixed(3)} h<sup>&minus;1</sup>
                </span>
              </div>
              <div className="p-3 bg-[#F4F7FB] rounded-lg border border-slate-200 flex justify-between">
                <span className="text-slate-600">
                  Initial Net Rate <span className="math-var">&lambda;</span>(0):
                </span>
                <span
                  className={`font-bold font-mono ${
                    initialNetGrowthRate > 0 ? 'text-amber-700' : 'text-emerald-700'
                  }`}
                >
                  {initialNetGrowthRate > 0 ? '+' : ''}
                  {initialNetGrowthRate.toFixed(3)} h<sup>&minus;1</sup>
                </span>
              </div>
              <div className="p-3 bg-[#F4F7FB] rounded-lg border border-slate-200 flex justify-between">
                <span className="text-slate-600">Recruited Clearance Margin:</span>
                <span
                  className={`font-bold font-mono ${
                    netPeakClearanceMargin > 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {netPeakClearanceMargin > 0 ? '+' : ''}
                  {netPeakClearanceMargin.toFixed(3)} h<sup>&minus;1</sup>
                </span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#F4F7FB] border border-slate-200 text-xs text-slate-700">
            <strong>Takeaway:</strong>{' '}
            {netPeakClearanceMargin > 0 ? (
              <span>
                Recruited immune cells exceed <MVar base="r" sub="p" />, ensuring{' '}
                <MFrac
                  num={
                    <>
                      d<span className="math-var">P</span>
                    </>
                  }
                  den={
                    <>
                      d<span className="math-var">t</span>
                    </>
                  }
                />{' '}
                flips negative and clears the infection.
              </span>
            ) : (
              <span>
                Warning: Recruited clearance struggles to beat <MVar base="r" sub="p" />, pushing
                the system toward chronic uncontrolled infection.
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Section 4: Biomarker Latency & Model Limitations */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#09318D]">
            <Gauge className="w-4 h-4 text-[#0EA5E9]" />
            <span>4. Measurement Lag &amp; Sensitivity</span>
          </div>
          <h3 className="text-base font-bold text-[#0F172A]">
            Real-World Sensing Constraints
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
            <li>
              <strong>High Sensitivity Near Thresholds:</strong> Small changes in{' '}
              <MVar base="r" sub="p" /> or <MVar base="u" sub="reg" /> near stability boundaries
              cause large jumps in peak load and tissue damage.
            </li>
            <li>
              <strong>Biomarker Delay:</strong> Tissue cytokines (like IL-6) spike hours before
              standard lab markers like <strong>C-Reactive Protein (CRP)</strong> rise (~12–24 h
              lag).
            </li>
            <li>
              <strong>Discrete Sampling:</strong> Periodic blood draws (every 12–24 h) can miss fast
              cytokine peaks and reflect venous spillover rather than local tissue levels.
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <span>5. Model Assumptions &amp; Scope</span>
          </div>
          <h3 className="text-base font-bold text-[#0F172A]">
            Educational Lumped-Parameter Boundaries
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-4">
            <li>
              <strong>Lumped Compartments:</strong> Groups tissue, lymphatics, and blood into 5
              time-only ODEs rather than spatial PDEs.
            </li>
            <li>
              <strong>Grouped Cell Types:</strong> <span className="math-var">I</span>(
              <span className="math-var">t</span>) represents overall innate cells;{' '}
              <span className="math-var">A</span>(<span className="math-var">t</span>) represents
              combined T-cell and antibody defenses.
            </li>
            <li>
              <strong>Teaching Scope Only:</strong> Calibrated for 0–168 hour engineering
              exploration and not intended for clinical diagnosis or dosing.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 6: Biomaterials & Foreign Body Reaction (FBR): Biomechanical Design Loop */}
      <section
        data-testid="fbr-biomechanical-section"
        className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <p className="text-xs font-medium text-[#09318D]">
              6. Immune-Implant Interface Engineering · Ward (2008), Klink (2011) &amp; Balabiyev
              (2021)
            </p>
            <h3 className="text-lg font-bold text-[#0F172A] mt-0.5">
              Biomaterials &amp; Foreign Body Reaction (FBR): Biomechanical Design Loop
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Timescale: 0.005 s &rarr; Weeks
          </span>
        </div>

        {/* Visual Horizontal Flow Diagram */}
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-semibold text-[#09318D] mb-3">
            Multi-Timescale FBR Cascade (Input &rarr; Output)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-[#09318D] font-bold">Stage 1 · Input</div>
              <div className="text-xs font-bold text-[#0F172A] mt-1">Polymer Selection</div>
              <div className="text-[11px] text-slate-600 mt-1">
                Surface chemistry &amp; pore geometry (e.g., PP vs. inert PVDF)
              </div>
            </div>

            <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-[#0EA5E9] font-bold">
                Stage 2 · <span className="math-var">T</span> = 0.005 s
              </div>
              <div className="text-xs font-bold text-[#0F172A] mt-1">
                Protein Adsorption Kinetics
              </div>
              <div className="text-[11px] text-slate-600 mt-1">
                Blood proteins coat and unfold on the implant surface in milliseconds
              </div>
            </div>

            <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-[#FD91CC] font-bold">
                Stage 3 · <span className="math-var">T</span> = min–hrs
              </div>
              <div className="text-xs font-bold text-[#0F172A] mt-1">
                Macrophage Activation Intensity
              </div>
              <div className="text-[11px] text-slate-600 mt-1">
                Macrophages react to unfolded proteins, releasing H<sub>2</sub>O<sub>2</sub>/O
                <sub>2</sub>
                <sup>&minus;</sup> and fusing into giant cells
              </div>
            </div>

            <div className="bg-[#F4F7FB] border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-amber-700 font-bold">
                Stage 4 · <span className="math-var">T</span> = days–weeks
              </div>
              <div className="text-xs font-bold text-[#0F172A] mt-1">
                Fibroblast Capsule Thickness
              </div>
              <div className="text-[11px] text-slate-600 mt-1">
                Fibroblasts build collagen scar layers around the implant fibers
              </div>
            </div>

            <div className="bg-[#09318D] text-white rounded-lg p-3 flex flex-col justify-between">
              <div className="text-[11px] font-mono text-[#0EA5E9] font-bold">Stage 5 · Output</div>
              <div className="text-xs font-bold text-white mt-1">Final Structural Flexibility</div>
              <div className="text-[11px] text-slate-200 mt-1">
                Flexible tissue integration vs. stiff fibrotic bridging
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table (PP vs. Inert PVDF) + Reference Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <h4 className="text-sm font-bold text-[#0F172A] mb-2.5">
              Surgical Mesh Comparison: Polypropylene (PP) vs. Inert PVDF
            </h4>
            <table className="w-full text-xs border-collapse border border-slate-200">
              <thead>
                <tr className="bg-[#F4F7FB] text-slate-700 border-b border-slate-200 text-left">
                  <th className="p-2.5 font-semibold">Material</th>
                  <th className="p-2.5 font-semibold">Macrophage Response</th>
                  <th className="p-2.5 font-semibold">Pore &amp; Capsule Structure</th>
                  <th className="p-2.5 font-semibold">Mechanical Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-2.5 font-bold text-rose-700">Polypropylene (PP)</td>
                  <td className="p-2.5 text-slate-700">
                    Chronic macrophage activation and persistent foreign body giant cells
                  </td>
                  <td className="p-2.5 text-slate-700">
                    <strong>Cicatricial bridging</strong> across pores &amp;{' '}
                    <strong>thick, rigid fibrotic capsule</strong>
                  </td>
                  <td className="p-2.5 text-slate-700">
                    Loss of compliance, shrinkage, and stiffness mismatch
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-[#09318D]">Inert PVDF</td>
                  <td className="p-2.5 text-slate-700">
                    Minimal protein unfolding (<span className="math-var">T</span> = 0.005 s) and
                    low macrophage activation
                  </td>
                  <td className="p-2.5 text-slate-700">
                    <strong>Open pores</strong> (no bridging) &amp; <strong>thin capsule</strong>
                  </td>
                  <td className="p-2.5 text-slate-700">
                    Preserved structural flexibility and tissue compliance
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#09318D]">Reference Mesh Specifications</p>
              <h4 className="text-sm font-bold text-[#0F172A] mt-0.5 mb-3">
                Target Structural Envelope
              </h4>

              <dl className="space-y-2 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <dt className="text-slate-600 font-sans">Effective Pore Size:</dt>
                  <dd className="font-bold text-[#09318D]">150 &plusmn; 5 &micro;m</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <dt className="text-slate-600 font-sans">Longitudinal Tensile Strength:</dt>
                  <dd className="font-bold text-[#0F172A]">&ge; 50 MPa</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <dt className="text-slate-600 font-sans">Transverse Tensile Strength:</dt>
                  <dd className="font-bold text-[#0F172A]">&ge; 30 MPa</dd>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <dt className="text-slate-600 font-sans">Mesh Thickness:</dt>
                  <dd className="font-bold text-[#0F172A]">0.45 mm</dd>
                </div>
                <div className="flex justify-between py-1.5">
                  <dt className="text-slate-600 font-sans">Filament Diameter:</dt>
                  <dd className="font-bold text-[#0F172A]">80 &micro;m</dd>
                </div>
              </dl>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-600 leading-snug">
              Keeping pores near 150 &plusmn; 5 &micro;m with 80 &micro;m inert filaments prevents
              neighboring scar capsules from merging into rigid plates.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

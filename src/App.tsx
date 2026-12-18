/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  IMMUNE_CENTERS,
  ImmuneCenter,
  ExperimentalScenario,
} from './data/immuneData';
import { BASELINE_PARAMETERS, OdeParameters } from './model/immuneOdeSolver';
import { HumanImmune3DViewport } from './components/HumanImmune3DViewport';
import { OrganDetailSchematic } from './components/OrganDetailSchematic';
import { QuantitativeSimulatorView } from './components/QuantitativeSimulatorView';
import { EngineeringValidationView } from './components/EngineeringValidationView';
import { AssessmentView, ReferencesView } from './components/AssessmentAndReferencesView';
import { TechnicalReportView } from './components/TechnicalReportView';
import { MathText } from './components/MathText';
import {
  ArrowRight,
  Activity,
  Microscope,
} from 'lucide-react';

export type ScreenId =
  | 'screen1-overview'
  | 'screen2-3d-hero'
  | 'screen3-centers-map'
  | 'screen4-center-detail'
  | 'screen5-ode-simulator'
  | 'screen6-scenarios'
  | 'screen7-engineering'
  | 'screen8-assessment'
  | 'screen8b-report'
  | 'screen9-references';

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'screen1-overview', label: 'Overview' },
  { id: 'screen2-3d-hero', label: '3D Model' },
  { id: 'screen3-centers-map', label: 'Body Map' },
  { id: 'screen4-center-detail', label: 'Organ Detail' },
  { id: 'screen5-ode-simulator', label: 'ODE Simulator' },
  { id: 'screen6-scenarios', label: 'Scenarios' },
  { id: 'screen7-engineering', label: 'Engineering' },
  { id: 'screen8-assessment', label: 'Assessment' },
  { id: 'screen8b-report', label: 'Report' },
  { id: 'screen9-references', label: 'References' },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('autostart=1')) {
      return 'screen5-ode-simulator';
    }
    return 'screen1-overview';
  });

  const [selectedCenter, setSelectedCenter] = useState<ImmuneCenter>(IMMUNE_CENTERS[0]);
  const [odeParams, setOdeParams] = useState<Required<OdeParameters>>({ ...BASELINE_PARAMETERS });
  const [activeScenarioId, setActiveScenarioId] = useState<string>('baseline');

  const handleSelectImmuneCenter = (center: ImmuneCenter) => {
    setSelectedCenter(center);
    setActiveScreen('screen4-center-detail');
  };

  const handleSelectScenario = (scenario: ExperimentalScenario) => {
    setActiveScenarioId(scenario.id);
    setOdeParams({ ...scenario.parameters });
  };

  const handleCustomParamChange = (next: Required<OdeParameters>) => {
    setOdeParams(next);
    setActiveScenarioId('custom');
  };

  const is3DViewportScreen =
    activeScreen === 'screen2-3d-hero' || activeScreen === 'screen3-centers-map';

  return (
    <div
      data-state={activeScreen}
      className="min-h-screen bg-white text-[#0F172A] flex flex-col justify-between"
    >
      {/* Single-Row Minimalist Navigation Bar (#09318D Active State) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 overflow-x-auto">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              setActiveScreen('screen1-overview');
            }}
            className="text-base font-bold tracking-tight text-[#09318D] whitespace-nowrap shrink-0"
          >
            Immune System Simulator
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveScreen(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#09318D] text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-[#09318D] hover:bg-[#F4F7FB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        {/* =====================================================================
            SCREEN 1 — LANDING / INTRODUCTION ("Overview")
           ===================================================================== */}
        {activeScreen === 'screen1-overview' && (
          <div className="space-y-10">
            {/* Clean, Spacious Hero Section */}
            <section className="bg-[#F4F7FB] border border-slate-200 rounded-2xl p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl space-y-5">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#09318D]">
                      Physiology for Engineers · Interactive Learning Module
                    </p>
                    <h1
                      className="text-3xl md:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight"
                      style={{ textWrap: 'balance' }}
                    >
                      Interactive Human Physiology Simulator: The Immune System
                    </h1>
                    <p className="text-base text-slate-600 leading-relaxed">
                      Explore how the human immune system detects threats, responds to infection,
                      and restores balance through interactive 3D anatomy and live mathematical
                      simulations. Connect major immune organs to feedback-control behavior by
                      testing how infection speed, immune strength, and anti-inflammatory braking
                      shape recovery.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveScreen('screen2-3d-hero')}
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#09318D] hover:bg-[#0c3eb0] rounded-xl transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Explore 3D Model</span>
                      <ArrowRight className="w-4 h-4 text-[#FD91CC]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreen('screen5-ode-simulator')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#09318D] bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors cursor-pointer"
                    >
                      <Activity className="w-4 h-4 text-[#0EA5E9]" />
                      <span>Open ODE Simulator</span>
                    </button>
                  </div>
                </div>

                {/* Compact Bottom-Right Assignment Card */}
                <div
                  data-testid="assignment-metadata-card"
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs w-full lg:w-80 shrink-0"
                >
                  <div className="text-xs font-semibold text-[#09318D] pb-2 mb-2 border-b border-slate-100">
                    Physiology for Engineers — Term Assignment
                  </div>
                  <div className="space-y-1 text-xs text-slate-600">
                    <div>
                      Student: <strong className="text-[#0F172A]">Efekan Bilen</strong>
                    </div>
                    <div>
                      Email:{' '}
                      <a
                        href="mailto:efekanbilenn@gmail.com"
                        className="font-mono text-[#09318D] hover:underline"
                      >
                        efekanbilenn@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Baseline Physiological Snapshot — 4 Clean Minimalist Stat Tiles */}
            <section
              data-testid="baseline-physiological-snapshot"
              className="space-y-4"
            >
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Baseline Physiological Snapshot
                </h2>
                <span className="text-xs text-slate-500">
                  Reference values in a healthy adult
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">
                    White Blood Cells
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#09318D] mt-1.5">
                    ~7,000 / &micro;L
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">
                    Mostly neutrophils (50–70%) and lymphocytes (20–35%).
                  </p>
                </div>

                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">
                    Total Lymphocyte Pool
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#09318D] mt-1.5">
                    ~1 &times; 10<sup>12</sup> cells
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">
                    95% stationed in lymphoid organs; 5% in blood.
                  </p>
                </div>

                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">
                    Thymic T-Cell Screening
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#09318D] mt-1.5">
                    ~2% Survival
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">
                    98% are filtered out to prevent attacking healthy tissue.
                  </p>
                </div>

                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-5">
                  <div className="text-xs font-medium text-slate-500">
                    Lymphatic Fluid Return
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#09318D] mt-1.5">
                    ~3 L / day
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">
                    Recovers ~15% of capillary fluid through one-way flaps.
                  </p>
                </div>
              </div>
            </section>

            {/* 4 Core Concepts — Concise, Plain-English 2-Sentence Cards */}
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">
                How the Immune System Works
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                  <h3 className="text-base font-bold text-[#09318D]">
                    Innate vs. Adaptive Defense
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Innate immunity acts within minutes as a fast, general first line of defense to
                    slow invaders down. Adaptive immunity builds over days using specialized T and B
                    cells that target specific threats and form lasting memory.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                  <h3 className="text-base font-bold text-[#09318D]">
                    Homeostasis &amp; Self-Tolerance
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Beyond fighting microbes, the immune system handles normal cell cleanup every
                    day without harming healthy tissue. Strict screening in the bone marrow and
                    thymus—backed by regulatory T cells that act as a brake—prevents self-attack.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                  <h3 className="text-base font-bold text-[#09318D]">
                    Acute vs. Chronic Inflammation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Acute inflammation is a short, targeted response that brings immune cells and
                    fluid to an injury site, then switches off once cleared. When a trigger never
                    resolves, chronic inflammation can slowly damage tissue and cause scarring.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
                  <h3 className="text-base font-bold text-[#09318D]">
                    System Crosstalk
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    The immune system coordinates continuously with the nervous, endocrine, and
                    circulatory systems. Brain signals and stress hormones dial inflammation up or
                    down, while blood and lymph vessels transport cells across the body.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* =====================================================================
            SCREEN 2 (3D HUMAN MODEL HERO) & SCREEN 3 (INTERACTIVE BODY MAP)
           ===================================================================== */}
        {is3DViewportScreen && (
          <div className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#09318D]">
                  {activeScreen === 'screen2-3d-hero'
                    ? 'Interactive 3D Anatomy · 360° View'
                    : 'Interactive Body Map · 7 Major Immune Centers'}
                </p>
                <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
                  {activeScreen === 'screen2-3d-hero'
                    ? '3D Human Body Model'
                    : 'Explore Major Immune System Centers'}
                </h2>
              </div>

              {activeScreen === 'screen3-centers-map' && (
                <button
                  type="button"
                  onClick={() => setActiveScreen('screen5-ode-simulator')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#09318D] hover:bg-[#0c3eb0] rounded-lg transition-colors cursor-pointer self-start md:self-auto"
                >
                  <span>Open ODE Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FD91CC]" />
                </button>
              )}
            </div>

            <div className="w-full h-[640px]">
              <HumanImmune3DViewport
                mode={activeScreen === 'screen2-3d-hero' ? 'hero' : 'map'}
                selectedCenter={selectedCenter}
                onStartFromHero={() => setActiveScreen('screen3-centers-map')}
                onSelectCenter={handleSelectImmuneCenter}
              />
            </div>
          </div>
        )}

        {/* =====================================================================
            SCREEN 4 — FULL-PAGE IMMUNE CENTER DETAIL PAGE
           ===================================================================== */}
        {activeScreen === 'screen4-center-detail' && (
          <div className="space-y-6">
            {/* Top Navigation Header with "← Back to Body Map" button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#09318D]">
                  Immune Center Detail · {selectedCenter.classification}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A]">
                  {selectedCenter.number}. {selectedCenter.fullTitle}
                </h2>
                <p className="text-xs text-slate-500">{selectedCenter.anatomicalRegion}</p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setActiveScreen('screen3-centers-map')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#09318D] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                >
                  <span>&larr; Back to Body Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScreen('screen5-ode-simulator')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#09318D] hover:bg-[#0c3eb0] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Open ODE Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FD91CC]" />
                </button>
              </div>
            </div>

            {/* Quick Switcher across the 7 Immune Centers */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {IMMUNE_CENTERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCenter(c)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCenter.id === c.id
                      ? 'bg-[#09318D] text-white font-semibold'
                      : 'bg-[#F4F7FB] text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  {c.number}. {c.nameEn}
                </button>
              ))}
            </div>

            {/* Main Hero Grid: Left = Frameless White Photo Card, Right = What It Is & Normal Role */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <OrganDetailSchematic center={selectedCenter} />

                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold text-[#09318D] mb-1.5 flex items-center gap-1.5">
                    <Microscope className="w-3.5 h-3.5 text-[#0EA5E9]" />
                    <span>Key Cells</span>
                  </div>
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <MathText text={selectedCenter.keyCellPopulations.join(' · ')} />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-2 flex-1">
                  <h3 className="text-base font-bold text-[#09318D]">What It Is</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <MathText text={selectedCenter.whatItIs} />
                  </p>
                </div>

                <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-2 flex-1">
                  <h3 className="text-base font-bold text-[#09318D]">Normal Role</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <MathText text={selectedCenter.normalRole} />
                  </p>
                </div>
              </div>
            </div>

            {/* Remaining Info Cards: Role During Danger, How It Works, Everyday Life Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-2">
                <h3 className="text-base font-bold text-[#09318D]">Role During Danger</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={selectedCenter.dangerRole} />
                </p>
              </div>

              <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-2">
                <h3 className="text-base font-bold text-[#09318D]">How It Works</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={selectedCenter.howItWorks} />
                </p>
              </div>

              <div className="md:col-span-2 bg-[#09318D] text-white rounded-xl p-6 space-y-2">
                <div className="text-xs font-medium text-[#FD91CC]">Everyday Life Analogy</div>
                <h3 className="text-lg font-bold text-white">
                  {selectedCenter.everydayAnalogyTitle}
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  <MathText text={selectedCenter.everydayAnalogy} />
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            SCREEN 5 (QUANTITATIVE ODE SIMULATOR) & SCREEN 6 (WHAT-IF SCENARIOS)
           ===================================================================== */}
        {(activeScreen === 'screen5-ode-simulator' || activeScreen === 'screen6-scenarios') && (
          <QuantitativeSimulatorView
            params={odeParams}
            onChangeParams={handleCustomParamChange}
            activeScenarioId={activeScenarioId}
            onSelectScenario={handleSelectScenario}
            mode={activeScreen === 'screen6-scenarios' ? 'scenarios' : 'simulator'}
            onSwitchMode={(m) =>
              setActiveScreen(m === 'scenarios' ? 'screen6-scenarios' : 'screen5-ode-simulator')
            }
          />
        )}

        {/* =====================================================================
            SCREEN 7 — ENGINEERING PERSPECTIVE & MODEL VALIDATION
           ===================================================================== */}
        {activeScreen === 'screen7-engineering' && (
          <EngineeringValidationView
            currentParams={odeParams}
            onLaunchSimulator={() => setActiveScreen('screen5-ode-simulator')}
          />
        )}

        {/* =====================================================================
            SCREEN 8 — INTERACTIVE LEARNING & ASSESSMENT
           ===================================================================== */}
        {activeScreen === 'screen8-assessment' && <AssessmentView />}

        {/* =====================================================================
            SCREEN 8B — TECHNICAL REPORT PDF VIEWER
           ===================================================================== */}
        {activeScreen === 'screen8b-report' && <TechnicalReportView />}

        {/* =====================================================================
            SCREEN 9 — REFERENCES & LIMITATIONS
           ===================================================================== */}
        {activeScreen === 'screen9-references' && <ReferencesView />}
      </main>

      {/* Clean Academic Footer */}
      <footer className="bg-[#F4F7FB] border-t border-slate-200 px-6 py-4 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <strong>Immune System Physiology Simulator</strong> · Physiology for Engineers Term
            Assignment · Efekan Bilen (efekanbilenn@gmail.com)
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveScreen('screen7-engineering')}
              className="hover:text-[#09318D] underline cursor-pointer"
            >
              ODE Equations &amp; Validation
            </button>
            <button
              type="button"
              onClick={() => setActiveScreen('screen9-references')}
              className="hover:text-[#09318D] underline cursor-pointer"
            >
              References &amp; Scope
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

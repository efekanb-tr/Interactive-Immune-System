import React, { useState } from 'react';
import { ACADEMIC_REFERENCES, ASSESSMENT_QUESTIONS } from '../data/immuneData';
import { MathText } from './MathText';
import { CheckCircle2, XCircle, RotateCcw, BookOpen, ShieldAlert, Award } from 'lucide-react';

export const AssessmentView: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = ASSESSMENT_QUESTIONS.reduce((acc, q) => {
    const pick = selectedAnswers[q.id];
    const opt = q.options.find((o) => o.id === pick);
    return acc + (opt?.isCorrect ? 1 : 0);
  }, 0);

  const handleSelectOption = (questionId: string, optionId: 'A' | 'B' | 'C' | 'D') => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  return (
    <div className="space-y-6">
      {/* Header & Score Summary Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#09318D]">
            Interactive Knowledge Check
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
            Parameter Prediction, Phase Lag &amp; Control Reasoning
          </h2>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-3">
            <Award className="w-5 h-5 text-[#09318D]" />
            <div>
              <div className="text-[11px] text-slate-500 font-medium">Current Assessment Score</div>
              <div
                data-testid="assessment-score-summary"
                className="text-sm font-bold font-mono text-[#0F172A]"
              >
                {correctCount} / {totalQuestions} Correct ({answeredCount} Answered)
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#09318D] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Assessment</span>
          </button>
        </div>
      </div>

      {/* 6 Graduate-Level Reasoning Challenges */}
      <div className="space-y-5">
        {ASSESSMENT_QUESTIONS.map((q) => {
          const userPick = selectedAnswers[q.id];
          const pickedOption = q.options.find((o) => o.id === userPick);

          return (
            <div
              key={q.id}
              className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-mono font-semibold text-[#09318D]">
                  Challenge 0{q.number} · {q.category}
                </span>
                {pickedOption && (
                  <span
                    className={`text-xs font-semibold inline-flex items-center gap-1 ${
                      pickedOption.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {pickedOption.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Verified Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <span>Review Mathematical &amp; Physiological Mechanism</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  <MathText text={q.title} />
                </h3>
                <p className="text-xs md:text-sm text-slate-700 mt-1.5 leading-relaxed">
                  <MathText text={q.scenarioPrompt} />
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const isPicked = userPick === opt.id;
                  let btnStyle =
                    'bg-white text-[#0F172A] border-slate-200 hover:border-[#09318D]';

                  if (isPicked) {
                    btnStyle = opt.isCorrect
                      ? 'bg-emerald-50 text-emerald-950 border-emerald-600 ring-1 ring-emerald-600'
                      : 'bg-rose-50 text-rose-950 border-rose-600 ring-1 ring-rose-600';
                  } else if (userPick && opt.isCorrect) {
                    btnStyle = 'bg-emerald-50/60 text-emerald-950 border-emerald-400';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(q.id, opt.id)}
                      className={`text-left p-3.5 rounded-lg border transition-colors flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
                    >
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-100 text-[#09318D] shrink-0">
                        {opt.id}
                      </span>
                      <span className="text-xs leading-relaxed">
                        <MathText text={opt.label} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Immediate Explanatory Feedback Box */}
              {pickedOption && (
                <div
                  className={`p-4 rounded-lg border text-xs space-y-2 ${
                    pickedOption.isCorrect
                      ? 'bg-white border-emerald-300 text-slate-800'
                      : 'bg-white border-rose-300 text-slate-800'
                  }`}
                >
                  <div>
                    <strong
                      className={
                        pickedOption.isCorrect ? 'text-emerald-700' : 'text-rose-600'
                      }
                    >
                      Option {pickedOption.id} Analysis:
                    </strong>{' '}
                    <MathText text={pickedOption.feedback} />
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-[#09318D]">
                    <strong>Systems Engineering Takeaway:</strong>{' '}
                    <MathText text={q.engineeringTakeaway} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ReferencesView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <p className="text-xs font-medium text-[#09318D]">
          References &amp; Model Scope
        </p>
        <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
          Verified Sources &amp; Academic Disclaimer
        </h2>
      </div>

      {/* Structured Bibliography List */}
      <div className="bg-[#F4F7FB] border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#09318D]">
          <BookOpen className="w-4 h-4 text-[#0EA5E9]" />
          <span>Verified Academic Sources</span>
        </div>

        <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl">
          {ACADEMIC_REFERENCES.map((ref, idx) => (
            <div key={ref.id} className="p-4 space-y-1.5">
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <div className="text-sm text-[#0F172A]">
                  <span className="font-mono text-xs text-[#09318D] font-bold mr-2">
                    [{String(idx + 1).padStart(2, '0')}]
                  </span>
                  <span className="font-semibold">{ref.authors}</span>{' '}
                  <em className="font-serif">{ref.title}</em>{' '}
                  <span>{ref.publisherOrJournal}</span>
                </div>
                {ref.doiOrUrl && (
                  <a
                    href={ref.doiOrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[#0EA5E9] hover:underline"
                  >
                    {ref.doiOrUrl}
                  </a>
                )}
              </div>
              <p className="text-xs text-slate-600 pl-7 leading-relaxed">
                <MathText text={ref.scopeNote} />
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Disclaimer & Epistemic Separation */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
          <ShieldAlert className="w-4 h-4 text-rose-600" />
          <span>Academic Scope &amp; Disclaimer</span>
        </div>
        <h3 className="text-base font-bold text-[#0F172A]">
          Established Physiology vs. Educational ODE Parameters
        </h3>
        <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
          This simulator clearly separates <strong>established human physiology facts</strong>{' '}
          (white blood cell counts ~7,000/&micro;L, ~1 &times; 10<sup>12</sup> lymphocytes, ~2%
          thymic survival, ~3 L/day lymphatic drainage, plasma cell output up to 2,000
          antibodies/sec, neuro-immune signaling, and the Foreign Body Reaction cascade) from{' '}
          <strong>illustrative educational ODE parameters</strong> used to teach control-system
          dynamics.
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          All curves generated by the 4th-order Runge-Kutta solver are built for engineering
          education and should never be used for clinical diagnosis or medical treatment.
        </p>
      </div>
    </div>
  );
};

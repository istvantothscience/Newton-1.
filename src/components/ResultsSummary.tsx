import React from 'react';
import { Award, RotateCcw, CheckCircle2, XCircle, BookOpen, Star, Sparkles } from 'lucide-react';
import { Question, UserAnswer } from '../types';

interface ResultsSummaryProps {
  questions: Question[];
  answers: Record<number, UserAnswer>;
  score: number;
  onReset: () => void;
  onOpenTheory: () => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  questions,
  answers,
  score,
  onReset,
  onOpenTheory,
}) => {
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  // Grade calculation for Hungarian 6th grade physics
  let gradeText = 'Jeles (5)';
  let gradeMessage = 'Fantasztikus teljesítmény! Teljes mértékben érted a tehetetlenség törvényét és a mindennapi hatásait!';
  let gradeColor = 'text-emerald-700 bg-emerald-50 border-emerald-300';
  let stars = 5;

  if (score === 4) {
    gradeText = 'Jó (4)';
    gradeMessage = 'Nagyon szép eredmény! Egy apró hiba csúszott be, de az alapokat magabiztosan tudod!';
    gradeColor = 'text-sky-700 bg-sky-50 border-sky-300';
    stars = 4;
  } else if (score === 3) {
    gradeText = 'Közepes (3)';
    gradeMessage = 'Ügyes próbálkozás! Érdemes még egyszer átfutnod az elméleti összefoglalót a biztosabb tudásért.';
    gradeColor = 'text-amber-700 bg-amber-50 border-amber-300';
    stars = 3;
  } else if (score <= 2) {
    gradeText = 'Gyakorolj még egy kicsit!';
    gradeMessage = 'Ne csüggedj, a fizika felfedezés! Olvasd el a felugró összefoglalót és próbáld meg újra!';
    gradeColor = 'text-rose-700 bg-rose-50 border-rose-300';
    stars = 2;
  }

  return (
    <div id="results-summary-card" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
      {/* Top Banner */}
      <div className="text-center pb-6 border-b border-slate-100">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sky-100 text-sky-600 mb-3 shadow-xs">
          <Award className="w-9 h-9" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
          Gyakorlás befejezve!
        </h2>
        <p className="text-sm text-slate-600">Newton I. törvénye (A tehetetlenség törvénye)</p>

        {/* Score & Grade Display */}
        <div className="mt-6 flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1 text-slate-900">
            <span className="text-5xl sm:text-6xl font-black">{score}</span>
            <span className="text-2xl text-slate-400 font-semibold">/ {total} pont</span>
          </div>

          <div className="text-xs font-semibold text-slate-500 mt-1 mb-3">
            Eredményesség: {percentage}%
          </div>

          {/* Hungarian Grade Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-bold text-sm sm:text-base ${gradeColor}`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Értékelés: {gradeText}</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-md mt-3 font-medium">
            {gradeMessage}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="py-6 flex items-center justify-center gap-3 flex-wrap border-b border-slate-100">
        <button
          id="restart-quiz-btn"
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-xl transition-all shadow-xs cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Újrakezdés elölről</span>
        </button>

        <button
          id="theory-review-btn"
          onClick={onOpenTheory}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm rounded-xl transition-colors border border-slate-200 cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-slate-600" />
          <span>Összefoglaló áttekintése</span>
        </button>
      </div>

      {/* Detailed review of each question */}
      <div className="mt-6">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Kérdések és válaszok áttekintése:
        </h3>

        <div className="space-y-3">
          {questions.map((q, idx) => {
            const answer = answers[q.id];
            const isCorrect = answer?.isCorrect;
            const chosenOption = q.options.find((o) => o.id === answer?.selectedOptionId);
            const correctOption = q.options.find((o) => o.id === q.correctOptionId);

            return (
              <div
                key={q.id}
                id={`review-item-${q.id}`}
                className={`p-4 rounded-xl border text-sm transition-all ${
                  isCorrect
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-rose-50/40 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="font-semibold text-slate-900">
                    {idx + 1}. {q.title}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isCorrect
                        ? 'text-emerald-800 bg-emerald-100'
                        : 'text-rose-800 bg-rose-100'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Helyes
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> Hibás
                      </>
                    )}
                  </span>
                </div>

                <div className="text-xs space-y-1 text-slate-700 mb-2">
                  {!isCorrect && chosenOption && (
                    <div className="text-rose-700">
                      <span className="font-semibold">Te választásod: </span>
                      {chosenOption.text}
                    </div>
                  )}
                  <div className="text-emerald-800 font-medium">
                    <span className="font-semibold">Helyes válasz: </span>
                    {correctOption?.text}
                  </div>
                </div>

                <div className="text-xs text-slate-600 bg-white/80 p-2.5 rounded-lg border border-slate-200/70">
                  <strong className="text-slate-800">Miért? </strong>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

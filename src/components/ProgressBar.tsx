import React from 'react';
import { Check, X, CircleDot, HelpCircle } from 'lucide-react';
import { Question, UserAnswer } from '../types';

interface ProgressBarProps {
  questions: Question[];
  currentIndex: number;
  answers: Record<number, UserAnswer>;
  onSelectIndex: (index: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  questions,
  currentIndex,
  answers,
  onSelectIndex,
}) => {
  return (
    <nav aria-label="Kérdések lépései" id="quiz-stepper" className="w-full bg-white rounded-xl border border-slate-200 p-3 shadow-2xs mb-6">
      <div className="flex items-center justify-between gap-2 overflow-x-auto py-1">
        {questions.map((q, idx) => {
          const answer = answers[q.id];
          const isCurrent = idx === currentIndex;
          const isAnswered = !!answer;
          const isCorrect = answer?.isCorrect;

          let badgeStyle = 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100';
          let icon = <span className="font-semibold text-xs">{idx + 1}</span>;

          if (isAnswered) {
            if (isCorrect) {
              badgeStyle = isCurrent
                ? 'bg-emerald-500 text-white border-emerald-600 ring-2 ring-emerald-300'
                : 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100';
              icon = <Check className="w-3.5 h-3.5 stroke-[3]" />;
            } else {
              badgeStyle = isCurrent
                ? 'bg-rose-500 text-white border-rose-600 ring-2 ring-rose-300'
                : 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100';
              icon = <X className="w-3.5 h-3.5 stroke-[3]" />;
            }
          } else if (isCurrent) {
            badgeStyle = 'bg-sky-500 text-white border-sky-600 ring-2 ring-sky-200';
            icon = <span className="font-bold text-xs">{idx + 1}</span>;
          }

          return (
            <button
              key={q.id}
              id={`step-btn-${idx + 1}`}
              onClick={() => onSelectIndex(idx)}
              className={`flex-1 min-w-[54px] flex flex-col items-center justify-center py-2 px-2 rounded-lg border text-center transition-all cursor-pointer ${badgeStyle}`}
              title={`${idx + 1}. kérdés: ${q.title}`}
            >
              <div className="w-5 h-5 flex items-center justify-center rounded-full mb-1">
                {icon}
              </div>
              <span className="text-[11px] font-medium leading-none truncate max-w-full">
                {idx + 1}. kérdés
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

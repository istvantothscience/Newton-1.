import React from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  Info,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { Question, UserAnswer } from '../types';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  currentAnswer?: UserAnswer;
  onSelectOption: (optionId: string) => void;
  onNext: () => void;
  onPrev: () => void;
  isLastQuestion: boolean;
  onViewResults: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  currentAnswer,
  onSelectOption,
  onNext,
  onPrev,
  isLastQuestion,
  onViewResults,
}) => {
  const isAnswered = !!currentAnswer;
  const isCorrect = currentAnswer?.isCorrect;

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div
      id={`question-card-${question.id}`}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 transition-all"
    >
      {/* Top Meta info */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md border border-slate-200">
            {currentIndex + 1} / {totalQuestions}. feladat
          </span>
          <span className="px-2.5 py-1 bg-sky-50 text-sky-700 text-xs font-medium rounded-md border border-sky-200">
            {question.tag}
          </span>
        </div>
        {isAnswered && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${
              isCorrect
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-rose-100 text-rose-800 border border-rose-300'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Helyes válasz (+1 pont)
              </>
            ) : (
              <>
                <XCircle className="w-3.5 h-3.5 text-rose-600" /> Helytelen válasz (0 pont)
              </>
            )}
          </span>
        )}
      </div>

      {/* Scenario box if present */}
      {question.scenario && (
        <div className="mb-4 p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-2.5 text-xs text-slate-700">
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-800">Helyzet: </span>
            {question.scenario}
          </div>
        </div>
      )}

      {/* Question Title */}
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-6">
        {question.title}
      </h2>

      {/* Options List */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => {
          const letter = optionLetters[idx] || `${idx + 1}`;
          const isSelected = currentAnswer?.selectedOptionId === option.id;
          const isThisOptionCorrect = question.correctOptionId === option.id;

          let optionStyle =
            'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40 text-slate-800';
          let letterStyle = 'bg-slate-100 text-slate-700 border-slate-200';
          let indicatorIcon = null;

          if (isAnswered) {
            if (isThisOptionCorrect) {
              // Always highlight correct answer green once answered
              optionStyle =
                'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium ring-1 ring-emerald-400';
              letterStyle = 'bg-emerald-600 text-white border-emerald-600';
              indicatorIcon = <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />;
            } else if (isSelected && !isCorrect) {
              // The user picked this wrong option
              optionStyle =
                'border-rose-400 bg-rose-50/70 text-rose-950 ring-1 ring-rose-300';
              letterStyle = 'bg-rose-600 text-white border-rose-600';
              indicatorIcon = <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />;
            } else {
              // Neutral unselected options
              optionStyle = 'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60';
              letterStyle = 'bg-slate-100 text-slate-400 border-slate-200';
            }
          }

          return (
            <button
              key={option.id}
              id={`option-${question.id}-${option.id}`}
              onClick={() => onSelectOption(option.id)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 text-sm sm:text-base ${optionStyle} ${
                isAnswered ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 border ${letterStyle}`}
                >
                  {letter}
                </span>
                <span className="pt-0.5 leading-relaxed">{option.text}</span>
              </div>
              {indicatorIcon}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback Box (Shown right after answering) */}
      {isAnswered && (
        <div
          id="instant-feedback-section"
          className={`p-4 sm:p-5 rounded-xl border mb-6 transition-all ${
            isCorrect
              ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
              : 'bg-amber-50/90 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isCorrect ? 'bg-emerald-200 text-emerald-800' : 'bg-amber-200 text-amber-800'
              }`}
            >
              {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <Info className="w-5 h-5" />}
            </div>
            <div className="space-y-2 text-sm">
              <h3 className="font-bold text-base">
                {isCorrect ? 'Pontos válasz! 🎉' : 'Magyarázat a helyes válaszhoz:'}
              </h3>
              <p className="text-slate-800 leading-relaxed font-normal">
                {question.explanation}
              </p>

              {question.funFact && (
                <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-start gap-2 text-xs text-slate-700">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{question.funFact}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100 gap-3">
        <button
          id="prev-question-btn"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors ${
            currentIndex === 0
              ? 'border-slate-100 text-slate-300 cursor-not-allowed'
              : 'border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer'
          }`}
        >
          Előző kérdés
        </button>

        {isAnswered && (
          <div>
            {isLastQuestion ? (
              <button
                id="view-results-btn"
                onClick={onViewResults}
                className="flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <span>Eredmények megtekintése</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="next-question-btn"
                onClick={onNext}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <span>Következő kérdés</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { BookOpen, RotateCcw, Award, Sparkles } from 'lucide-react';

interface HeaderProps {
  score: number;
  totalQuestions: number;
  answeredCount: number;
  onOpenTheory: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  score,
  totalQuestions,
  answeredCount,
  onOpenTheory,
  onReset,
}) => {
  return (
    <header
      id="main-app-header"
      className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs"
    >
      <div className="max-w-4xl mx-auto px-4 py-3.5 sm:px-6 flex items-center justify-between flex-wrap gap-3">
        {/* Brand & Topic */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg shadow-xs">
            N₁
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Newton I. törvénye
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold bg-sky-100 text-sky-800 rounded-full border border-sky-200">
                6. osztály
              </span>
            </div>
            <p className="text-xs text-slate-600">A tehetetlenség törvénye • Gyakorlófelület</p>
          </div>
        </div>

        {/* Actions & Score */}
        <div className="flex items-center gap-2.5">
          {/* Theory button */}
          <button
            id="theory-open-btn"
            onClick={onOpenTheory}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors border border-slate-200 cursor-pointer"
            title="Elméleti összefoglaló megtekintése"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Összefoglaló</span>
          </button>

          {/* Reset button */}
          <button
            id="reset-quiz-btn"
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors border border-slate-200 cursor-pointer"
            title="Újrakezdés"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Újrakezdés</span>
          </button>

          {/* Real-time score counter badge */}
          <div
            id="header-score-badge"
            className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg font-semibold text-xs sm:text-sm shadow-2xs"
          >
            <Award className="w-4 h-4 text-emerald-600" />
            <span>
              Pontszám: <strong className="text-emerald-950 font-bold">{score}</strong> / {totalQuestions}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { QUESTIONS } from './data/questions';
import { UserAnswer } from './types';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultsSummary } from './components/ResultsSummary';
import { TheoryCard } from './components/TheoryCard';
import { BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
  const [showTheory, setShowTheory] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);

  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[currentIndex];
  const currentAnswer = answers[currentQuestion?.id];

  // Score count
  const score = (Object.values(answers) as UserAnswer[]).filter((a) => a.isCorrect).length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions;

  // Handle user picking an answer (instant feedback)
  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion || answers[currentQuestion.id]) return;

    const isCorrect = optionId === currentQuestion.correctOptionId;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOptionId: optionId,
      isCorrect,
      timestamp: Date.now(),
    };

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: newAnswer,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-sky-200">
      {/* Header with real-time score & actions */}
      <Header
        score={score}
        totalQuestions={totalQuestions}
        answeredCount={answeredCount}
        onOpenTheory={() => setShowTheory(true)}
        onReset={handleReset}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 sm:px-6">
        {/* Intro banner */}
        {!showResults && (
          <div className="mb-6 flex items-center justify-between flex-wrap gap-3 bg-sky-50/70 border border-sky-100 rounded-xl p-3.5 text-xs sm:text-sm text-sky-900">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                <strong>Tipp:</strong> Kattints a megfelelő válaszra az azonnali értékeléshez és részletes fizikai magyarázathoz!
              </span>
            </div>
            <button
              onClick={() => setShowTheory(true)}
              className="text-sky-700 hover:text-sky-900 font-semibold underline underline-offset-2 shrink-0 cursor-pointer"
            >
              Törvény átismétlése &rarr;
            </button>
          </div>
        )}

        {/* Question Stepper */}
        {!showResults && (
          <ProgressBar
            questions={QUESTIONS}
            currentIndex={currentIndex}
            answers={answers}
            onSelectIndex={(idx) => {
              setCurrentIndex(idx);
            }}
          />
        )}

        {/* Active View: Results or Active Question */}
        {showResults ? (
          <ResultsSummary
            questions={QUESTIONS}
            answers={answers}
            score={score}
            onReset={handleReset}
            onOpenTheory={() => setShowTheory(true)}
          />
        ) : (
          <QuestionCard
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={totalQuestions}
            currentAnswer={currentAnswer}
            onSelectOption={handleSelectOption}
            onNext={handleNext}
            onPrev={handlePrev}
            isLastQuestion={currentIndex === totalQuestions - 1}
            onViewResults={() => setShowResults(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-4 bg-white text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
          <span>6. osztályos fizika tananyag • Newton I. törvénye (A tehetetlenség törvénye)</span>
          <span className="text-slate-400">Interaktív gyakorlófelület</span>
        </div>
      </footer>

      {/* Theory Modal / Quick Reminder */}
      <TheoryCard isOpen={showTheory} onClose={() => setShowTheory(false)} />
    </div>
  );
}

import React from 'react';
import { BookOpen, Sparkles, AlertCircle, Compass, Zap, X } from 'lucide-react';

interface TheoryCardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TheoryCard: React.FC<TheoryCardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="theory-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="theory-modal-container"
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="close-theory-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          aria-label="Bezárás"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Newton I. törvénye – Gyors összefoglaló</h2>
            <p className="text-sm text-slate-600">6. osztályos tananyag • A tehetetlenség törvénye</p>
          </div>
        </div>

        {/* Content sections */}
        <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
          {/* Main rule */}
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4">
            <h3 className="font-semibold text-amber-950 flex items-center gap-2 mb-1.5 text-base">
              <Sparkles className="w-4 h-4 text-amber-600" />
              A törvény kimondása:
            </h3>
            <p className="text-amber-900 font-medium italic">
              „Minden test nyugalomban marad vagy egyenes vonalú egyenletes mozgást végez mindaddig, amíg egy másik test vagy mező hatása meg nem változtatja mozgásállapotát.”
            </p>
          </div>

          {/* Key concepts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
              <h4 className="font-semibold text-slate-900 flex items-center gap-2 mb-1">
                <Compass className="w-4 h-4 text-sky-600" />
                Mi az a tehetetlenség?
              </h4>
              <p className="text-xs text-slate-600">
                A testek azon tulajdonsága, hogy ellenszegülnek a mozgásállapotuk megváltoztatásának (azaz megőrzik sebességüket és irányukat).
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
              <h4 className="font-semibold text-slate-900 flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-indigo-600" />
                A tehetetlenség mértéke
              </h4>
              <p className="text-xs text-slate-600">
                A tehetetlenség mértéke a <strong>tömeg</strong> (jele: <em>m</em>, mértékegysége: <em>kg</em>). Nagyobb tömegű test mozgását nehezebb megváltoztatni.
              </p>
            </div>
          </div>

          {/* Everyday examples */}
          <div className="border border-slate-200 rounded-xl p-4">
            <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-emerald-600" />
              Hétköznapi példák:
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-600">
              <li>
                <strong className="text-slate-800">Buszon utazás:</strong> Amikor a busz hirtelen elindul, hátraesünk; ha fékez, előrebukunk; kanyarodáskor pedig oldalra lódulunk a tehetetlenségünk miatt.
              </li>
              <li>
                <strong className="text-slate-800">Biztonsági öv és fejtámla:</strong> Az autóban ők fejtenek ki erőt ránk, hogy megvédjék testünket az előre- vagy hátrarepüléstől.
              </li>
              <li>
                <strong className="text-slate-800">Korcsolya / Jég:</strong> A sima jégen azért csúszunk olyan sokáig, mert kicsi a súrlódás, ami fékezné a mozgást.
              </li>
            </ul>
          </div>
        </div>

        {/* Modal footer */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            id="understood-theory-btn"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-xl hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
          >
            Értem, kezdjünk el gyakorolni!
          </button>
        </div>
      </div>
    </div>
  );
};

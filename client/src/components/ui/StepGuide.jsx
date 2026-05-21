/**
 * StepGuide.jsx
 * Bandeau "Comment ça marche" — guide visuel en 3 étapes numérotées.
 * Affiché en haut de la page principale.
 */

import React, { useState } from 'react';
import { Settings2, SlidersHorizontal, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';

const STEPS = [
  {
    num:   1,
    icon:  Settings2,
    title: 'Choisir le mode',
    desc:  'Sélectionnez la combinaison d\'objectifs : minimiser le prix, maximiser la qualité, etc.',
  },
  {
    num:   2,
    icon:  SlidersHorizontal,
    title: 'Ajuster les poids',
    desc:  'Pondérez chaque critère selon son importance pour votre décision.',
  },
  {
    num:   3,
    icon:  BarChart3,
    title: 'Lire le classement',
    desc:  'Consultez le classement agrégé et identifiez les produits Pareto-optimaux.',
  },
];

export default function StepGuide() {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[#1c1c1c] transition-colors"
      >
        <span className="text-base font-semibold text-[#f0f0f0]">Comment ça marche</span>
        {open ? <ChevronUp size={18} className="text-[#555555]" /> : <ChevronDown size={18} className="text-[#555555]" />}
      </button>

      {open && (
        <div className="grid grid-cols-1 gap-0 border-t border-[#2a2a2a] sm:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className={`flex gap-4 px-5 py-5 ${i < STEPS.length - 1 ? 'border-b border-[#2a2a2a] sm:border-b-0 sm:border-r' : ''}`}
              >
                {/* Numéro + icône */}
                <div className="flex-shrink-0 flex flex-col items-center gap-1.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2563eb]/40 bg-[#1e3a8a]/20 text-base font-bold text-[#2563eb]">
                    {step.num}
                  </div>
                  <Icon size={16} className="text-[#555555]" />
                </div>

                {/* Texte */}
                <div>
                  <p className="text-base font-semibold text-[#f0f0f0]">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#888888]">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

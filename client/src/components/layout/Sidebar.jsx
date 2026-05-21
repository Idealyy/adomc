/**
 * Sidebar.jsx
 * Panneau de configuration latéral (desktop) / drawer (mobile).
 * Contient les contrôles de mode, critères, poids et normalisation.
 */

import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import ModeSelector   from '../config/ModeSelector.jsx';
import CriteriaCount  from '../config/CriteriaCount.jsx';
import WeightSliders  from '../config/WeightSliders.jsx';
import NormMethod     from '../config/NormMethod.jsx';

export default function Sidebar({
  mode, setMode,
  criteriaCount, setCriteriaCount,
  rawWeights, updateWeight, resetWeights,
  normalizedWeights,
  activeCriteria,
  normMethod, setNormMethod,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const content = (
    <div className="flex flex-col gap-4 p-5">
      <ModeSelector mode={mode} setMode={setMode} />
      <CriteriaCount criteriaCount={criteriaCount} setCriteriaCount={setCriteriaCount} />
      <WeightSliders
        activeCriteria={activeCriteria}
        rawWeights={rawWeights}
        updateWeight={updateWeight}
        resetWeights={resetWeights}
        normalizedWeights={normalizedWeights}
      />
      <NormMethod normMethod={normMethod} setNormMethod={setNormMethod} />
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-[420px] flex-shrink-0 flex-col overflow-y-auto border-r border-[#2a2a2a] bg-[#111111]">
        <div className="flex items-center gap-2 border-b border-[#2a2a2a] px-5 py-4">
          <SlidersHorizontal size={17} className="text-[#2563eb]" />
          <span className="text-base font-semibold text-[#f0f0f0]">Configuration</span>
        </div>
        {content}
      </aside>

      {/* Mobile: bouton flottant */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 flex md:hidden items-center gap-2 rounded-full border border-[#333333] bg-[#1c1c1c] px-4 py-2.5 text-sm font-medium text-[#f0f0f0] shadow-xl"
      >
        <SlidersHorizontal size={16} className="text-[#2563eb]" />
        Configuration
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Panneau */}
          <div className="relative ml-auto flex h-full w-80 flex-col overflow-y-auto bg-[#111111] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2a2a2a] px-5 py-3">
              <span className="text-sm font-semibold text-[#f0f0f0]">Configuration</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="text-[#555555] hover:text-[#f0f0f0] transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}

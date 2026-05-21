/**
 * CriteriaCount.jsx
 * Toggle pour choisir entre 2 et 3 critères actifs.
 */

import React from 'react';
import Tooltip from '../ui/Tooltip.jsx';

export default function CriteriaCount({ criteriaCount, setCriteriaCount }) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-1.5">
        <span className="text-sm font-semibold uppercase tracking-wider text-[#888888]">
          Nombre de critères
        </span>
        <Tooltip
          text="Choisissez 2 critères pour une analyse simplifiée (graphique 2D) ou 3 critères pour une analyse plus complète (3 projections 2D)."
          side="right"
        />
      </div>

      <div className="flex rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-1 gap-1">
        {[2, 3].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setCriteriaCount(n)}
            className={`flex-1 rounded-md py-2 text-base font-medium transition-all ${
              criteriaCount === n
                ? 'bg-[#2563eb] text-white shadow'
                : 'text-[#888888] hover:text-[#f0f0f0]'
            }`}
          >
            {n} critères
          </button>
        ))}
      </div>
    </section>
  );
}

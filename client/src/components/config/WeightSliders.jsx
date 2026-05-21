/**
 * WeightSliders.jsx
 * Sliders de pondération par critère.
 * Affiche label, direction (TrendingUp/Down), valeur brute et poids normalisé en %.
 */

import React from 'react';
import { TrendingUp, TrendingDown, RotateCcw } from 'lucide-react';
import Tooltip from '../ui/Tooltip.jsx';

export default function WeightSliders({
  activeCriteria,
  rawWeights,
  updateWeight,
  resetWeights,
  normalizedWeights,
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#888888]">
            Poids des critères
          </span>
          <Tooltip
            text="Ajustez l'importance relative de chaque critère. Les poids sont normalisés automatiquement pour que leur somme soit égale à 1."
            side="right"
          />
        </div>
        <button
          type="button"
          onClick={resetWeights}
          className="flex items-center gap-1 rounded px-2 py-1 text-sm text-[#555555] transition-colors hover:bg-[#1c1c1c] hover:text-[#888888]"
          title="Réinitialiser les poids"
        >
          <RotateCcw size={11} />
          Réinitialiser
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {activeCriteria.map((criterion, i) => {
          const DirectionIcon = criterion.direction === 1 ? TrendingUp : TrendingDown;
          const iconColor     = criterion.direction === 1 ? '#4ade80' : '#f87171';
          const pct           = Math.round((normalizedWeights[i] ?? 0) * 100);

          return (
            <div key={criterion.key} className="flex flex-col gap-2">
              {/* Label + direction + poids */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <DirectionIcon size={15} style={{ color: iconColor }} className="flex-shrink-0" />
                  <span className="truncate text-sm font-medium text-[#f0f0f0]">
                    {criterion.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm font-mono text-[#888888]">{rawWeights[i] ?? 50}</span>
                  <span className="rounded bg-[#1e3a8a]/20 px-2 py-0.5 text-sm font-semibold text-[#2563eb]">
                    {pct}%
                  </span>
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={rawWeights[i] ?? 50}
                onChange={(e) => updateWeight(i, e.target.value)}
                className="w-full accent-[#2563eb] cursor-pointer"
                aria-label={`Poids pour ${criterion.label}`}
              />

              {/* Hint */}
              <p className="text-sm text-[#555555]">
                Plus ce poids est élevé, plus ce critère influence le classement.
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

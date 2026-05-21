/**
 * NormMethod.jsx
 * Sélecteur de méthode de normalisation avec formule affichée en tooltip.
 */

import React from 'react';
import Tooltip from '../ui/Tooltip.jsx';
import { NORM_METHODS } from '../../data/criteria.js';

export default function NormMethod({ normMethod, setNormMethod }) {
  const current = NORM_METHODS.find((m) => m.id === normMethod) || NORM_METHODS[0];

  return (
    <section>
      <div className="mb-3 flex items-center gap-1.5">
        <span className="text-sm font-semibold uppercase tracking-wider text-[#888888]">
          Normalisation
        </span>
        <Tooltip
          text={`Méthode utilisée pour ramener les valeurs brutes entre 0 et 1 avant l'agrégation. Formule courante : ${current.formula}`}
          side="right"
        />
      </div>

      <div className="flex flex-col gap-2">
        {NORM_METHODS.map((m) => (
          <label
            key={m.id}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-all ${
              normMethod === m.id
                ? 'border-[#2563eb]/50 bg-[#1e3a8a]/15'
                : 'border-[#2a2a2a] bg-[#1c1c1c] hover:border-[#333333]'
            }`}
          >
            <input
              type="radio"
              name="normMethod"
              value={m.id}
              checked={normMethod === m.id}
              onChange={() => setNormMethod(m.id)}
              className="mt-0.5 accent-[#2563eb]"
            />
            <div>
              <p className="text-sm font-semibold text-[#f0f0f0]">{m.label}</p>
              <p className="font-mono text-xs text-[#555555]">{m.formula}</p>
            </div>
          </label>
        ))}
      </div>
    </section>
  );
}

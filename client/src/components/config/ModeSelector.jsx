/**
 * ModeSelector.jsx
 * Grille 2x2 de boutons pour choisir le mode d'optimisation (min/min, min/max, max/max, max/min).
 */

import React from 'react';
import { TrendingDown, ArrowDownUp, TrendingUp, Zap } from 'lucide-react';
import Tooltip from '../ui/Tooltip.jsx';
import { MODES } from '../../data/criteria.js';

const ICONS = { TrendingDown, ArrowDownUp, TrendingUp, Zap };

export default function ModeSelector({ mode, setMode }) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-1.5">
        <span className="text-sm font-semibold uppercase tracking-wider text-[#888888]">
          Mode d'optimisation
        </span>
        <Tooltip
          text="Définit quels critères doivent être minimisés ou maximisés. Chaque mode correspond à un objectif de décision différent."
          side="right"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {MODES.map((m) => {
          const Icon = ICONS[m.icon] || TrendingUp;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`flex flex-col items-start gap-2 rounded-lg border px-4 py-3 text-left transition-all ${
                active
                  ? 'border-[#2563eb]/60 bg-[#1e3a8a]/20 text-[#f0f0f0]'
                  : 'border-[#2a2a2a] bg-[#1c1c1c] text-[#888888] hover:border-[#333333] hover:text-[#f0f0f0]'
              }`}
            >
              <Icon
                size={18}
                className={active ? 'text-[#2563eb]' : 'text-[#555555]'}
              />
              <span className="text-base font-semibold leading-none">{m.label}</span>
              <span className="text-sm leading-snug text-[#555555]">{m.description}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

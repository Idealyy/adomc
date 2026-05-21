/**
 * RankingCards.jsx
 * Grille de cartes de résultats classées par score agrégé.
 * Chaque carte affiche : rang, nom, score sur 100, barres par critère, badge de statut.
 */

import React from 'react';
import { Award } from 'lucide-react';
import Badge from '../ui/Badge.jsx';

/** Détermine la variante de badge pour un produit */
function getBadgeVariant(item) {
  if (item.isBest && item.isPareto) return 'best';
  if (item.isBest)   return 'best';
  if (item.isPareto) return 'pareto';
  return 'dominated';
}

/** Barre de progression colorée selon la valeur normalisée */
function NormBar({ label, normVal, direction }) {
  const displayVal = direction === 1 ? normVal : 1 - normVal;
  const pct = Math.round(displayVal * 100);
  const color = pct >= 70 ? '#4ade80' : pct >= 40 ? '#facc15' : '#f87171';

  return (
    <div className="flex items-center gap-2">
      <span className="w-32 truncate text-xs text-[#555555]">{label}</span>
      <div className="flex-1 rounded-full bg-[#0a0a0a] h-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="w-9 text-right font-mono text-xs text-[#888888]">{pct}%</span>
    </div>
  );
}

export default function RankingCards({ ranked, criteria }) {
  if (!ranked || ranked.length === 0) return null;

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Award size={18} className="text-[#2563eb]" />
        <h2 className="text-base font-semibold text-[#f0f0f0]">Classement</h2>
        <span className="ml-auto text-sm text-[#555555]">{ranked.length} marques comparées</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {ranked.map((item) => {
          const variant = getBadgeVariant(item);
          const scorePct = Math.round(item.score * 100);

          const borderClass =
            item.isBest
              ? 'border-[#2563eb]/40'
              : item.isPareto
              ? 'border-[#4ade80]/25'
              : 'border-[#2a2a2a]';

          return (
            <div
              key={item.id}
              className={`flex flex-col gap-3 rounded-xl border bg-[#141414] p-5 transition-colors hover:border-[#333333] ${borderClass}`}
            >
              {/* Rang + badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1c1c1c] text-sm font-bold text-[#888888]">
                  {item.rank}
                </div>
                <Badge variant={variant} />
              </div>

              {/* Nom */}
              <div>
                <p className="text-base font-bold text-[#f0f0f0]">{item.name}</p>
              </div>

              {/* Score global */}
              <div className="flex items-center gap-2">
                <div className="flex-1 rounded-full bg-[#0a0a0a] h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2563eb] transition-all duration-500"
                    style={{ width: `${scorePct}%` }}
                  />
                </div>
                <span className="font-mono text-base font-semibold text-[#2563eb]">
                  {scorePct}
                  <span className="text-sm text-[#555555]">/100</span>
                </span>
              </div>

              {/* Barres par critère */}
              {criteria && (
                <div className="flex flex-col gap-2 border-t border-[#2a2a2a] pt-3">
                  {criteria.map((c) => (
                    <NormBar
                      key={c.key}
                      label={c.label}
                      normVal={item.normalized[c.key] ?? 0}
                      direction={c.direction}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

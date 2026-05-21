/**
 * ScoreTable.jsx
 * Tableau récapitulatif collapsible (accordion) affichant les valeurs brutes,
 * normalisées et le score final de chaque marque.
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, TableProperties } from 'lucide-react';

export default function ScoreTable({ ranked, criteria }) {
  const [open, setOpen] = useState(false);

  if (!ranked || !criteria || ranked.length === 0) return null;

  return (
    <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] overflow-hidden">
      {/* Accordéon header */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 px-5 py-4 text-left hover:bg-[#1c1c1c] transition-colors"
      >
        <TableProperties size={17} className="text-[#2563eb]" />
        <span className="flex-1 text-base font-semibold text-[#f0f0f0]">
          Voir les détails de calcul
        </span>
        {open
          ? <ChevronDown size={17} className="text-[#555555]" />
          : <ChevronRight size={17} className="text-[#555555]" />
        }
      </button>

      {/* Table */}
      {open && (
        <div className="overflow-x-auto border-t border-[#2a2a2a]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2a2a2a] bg-[#111111]">
                <th className="px-4 py-3 text-left font-semibold text-[#555555]">Rang</th>
                <th className="px-4 py-3 text-left font-semibold text-[#555555]">Marque</th>
                {criteria.map((c) => (
                  <React.Fragment key={c.key}>
                    <th className="px-4 py-3 text-right font-semibold text-[#555555] whitespace-nowrap">
                      {c.label} brut
                    </th>
                    <th className="px-4 py-3 text-right font-semibold text-[#555555] whitespace-nowrap">
                      normalisé
                    </th>
                  </React.Fragment>
                ))}
                <th className="px-4 py-3 text-right font-semibold text-[#555555]">Score</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((item) => {
                const highlight = item.isBest ? 'best-subtle-bg' : '';
                return (
                  <tr
                    key={item.id}
                    className={`border-b border-[#2a2a2a] transition-colors hover:bg-[#1c1c1c] ${highlight}`}
                  >
                    <td className="px-4 py-3 text-[#888888]">#{item.rank}</td>
                    <td className="px-4 py-3 font-medium text-[#f0f0f0] whitespace-nowrap">{item.name}</td>
                    {criteria.map((c) => (
                      <React.Fragment key={c.key}>
                        <td className="px-4 py-3 text-right font-mono text-[#888888]">
                          {item.raw[c.key]}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[#555555]">
                          {(item.normalized[c.key] ?? 0).toFixed(3)}
                        </td>
                      </React.Fragment>
                    ))}
                    <td className={`px-4 py-3 text-right font-mono font-semibold ${item.isBest ? 'text-[#2563eb]' : 'text-[#f0f0f0]'}`}>
                      {(item.score * 100).toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

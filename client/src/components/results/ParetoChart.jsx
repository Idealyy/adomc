/**
 * ParetoChart.jsx
 * Visualisation du front de Pareto via des scatter plots Recharts.
 * - 2 critères → 1 scatter plot
 * - 3 critères → 3 scatter plots côte à côte (C1vsC2, C1vsC3, C2vsC3)
 */

import React from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis,
  CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, Cell, Legend,
} from 'recharts';
import { GitBranch } from 'lucide-react';
import { useParetoData } from '../../hooks/usePareto.js';

/** Dot personnalisé selon le statut du produit */
function CustomDot(props) {
  const { cx, cy, payload } = props;
  if (payload.isBest) {
    // Étoile verte pour le meilleur score
    return (
      <polygon
        points={`${cx},${cy - 7} ${cx + 6},${cy + 5} ${cx - 6},${cy + 5}`}
        fill="#4ade80"
        stroke="#052e16"
        strokeWidth={1}
      />
    );
  }
  if (payload.isPareto) {
    return <circle cx={cx} cy={cy} r={6} fill="#2563eb" stroke="#1e3a8a" strokeWidth={2} />;
  }
  return <circle cx={cx} cy={cy} r={4} fill="#555555" stroke="#333333" strokeWidth={1} />;
}

/** Tooltip personnalisé Recharts */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;

  return (
    <div className="rounded-lg border border-[#2a2a2a] bg-[#1c1c1c] px-3 py-2 text-xs shadow-xl">
      <p className="mb-1 font-semibold text-[#f0f0f0]">{d.name}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-[#888888]">
          {p.name} : <span className="text-[#f0f0f0]">{p.value}</span>
        </p>
      ))}
      <p className="mt-1 text-[#555555]">Score : {Math.round(d.score * 100)}/100</p>
    </div>
  );
}

/** Un scatter plot entre deux critères */
function PairChart({ points, cx, cy }) {
  return (
    <div className="flex-1 min-w-0">
      <p className="mb-2 text-center text-sm font-medium text-[#888888]">
        {cx.label} <span className="text-[#555555]">vs</span> {cy.label}
      </p>
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 10 }}>
          <CartesianGrid stroke="#1c1c1c" strokeDasharray="3 3" />
          <XAxis
            dataKey={cx.key}
            name={cx.label}
            type="number"
            domain={['auto', 'auto']}
            tick={{ fontSize: 12, fill: '#555555' }}
            label={{ value: cx.unit, position: 'insideBottom', offset: -12, fontSize: 12, fill: '#555555' }}
          />
          <YAxis
            dataKey={cy.key}
            name={cy.label}
            type="number"
            domain={['auto', 'auto']}
            tick={{ fontSize: 12, fill: '#555555' }}
            width={42}
          />
          <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: '#333333' }} />
          <Scatter data={points} shape={<CustomDot />} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function ParetoChart({ ranked, criteria }) {
  const { pairs, points } = useParetoData(ranked, criteria);

  if (!pairs.length) return null;

  return (
    <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-5">
      {/* En-tête */}
      <div className="mb-3 flex items-center gap-2">
        <GitBranch size={18} className="text-[#2563eb]" />
        <h2 className="text-base font-semibold text-[#f0f0f0]">Front de Pareto</h2>
      </div>

      {/* Légende */}
      <div className="mb-4 flex flex-wrap gap-5 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#2563eb]" />
          <span className="text-[#888888]">Pareto-optimal</span>
        </span>
        <span className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 12 12">
            <polygon points="6,0 12,10 0,10" fill="#4ade80" />
          </svg>
          <span className="text-[#888888]">Meilleur score</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#555555]" />
          <span className="text-[#888888]">Dominé</span>
        </span>
      </div>

      {/* Graphique(s) */}
      <div className="flex flex-col gap-6 sm:flex-row">
        {pairs.map(({ cx, cy }, i) => (
          <PairChart key={i} points={points} cx={cx} cy={cy} />
        ))}
      </div>

      {/* Note explicative */}
      <p className="mt-4 rounded-lg border border-[#2a2a2a] bg-[#1c1c1c] px-4 py-3 text-sm text-[#555555]">
        Les points bleus ne sont dominés par aucun autre produit sur l'ensemble des critères considérés. Un produit Pareto-optimal n'a pas de concurrent meilleur sur tous les critères simultanément.
      </p>
    </div>
  );
}

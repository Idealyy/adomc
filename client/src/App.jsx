/**
 * App.jsx
 * Composant racine — orchestre la mise en page globale et passe l'état
 * de configuration depuis useAggregation vers la sidebar et les résultats.
 */

import React from 'react';
import { Loader2, AlertTriangle } from 'lucide-react';

import Header        from './components/layout/Header.jsx';
import Sidebar       from './components/layout/Sidebar.jsx';
import StepGuide     from './components/ui/StepGuide.jsx';
import RankingCards  from './components/results/RankingCards.jsx';
import ParetoChart   from './components/results/ParetoChart.jsx';
import ScoreTable    from './components/results/ScoreTable.jsx';
import { useAggregation } from './hooks/useAggregation.js';

export default function App() {
  const agg = useAggregation();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0a0a0a]">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          mode={agg.mode}                   setMode={agg.setMode}
          criteriaCount={agg.criteriaCount} setCriteriaCount={agg.setCriteriaCount}
          rawWeights={agg.rawWeights}       updateWeight={agg.updateWeight}
          resetWeights={agg.resetWeights}
          normalizedWeights={agg.normalizedWeights}
          activeCriteria={agg.activeCriteria}
          normMethod={agg.normMethod}       setNormMethod={agg.setNormMethod}
        />

        {/* Zone principale */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl flex flex-col gap-4">
            <StepGuide />

            {/* État de chargement */}
            {agg.loading && (
              <div className="flex items-center justify-center gap-3 rounded-xl border border-[#2a2a2a] bg-[#141414] py-12 text-[#555555]">
                <Loader2 size={20} className="animate-spin text-[#2563eb]" />
                <span className="text-sm">Calcul en cours…</span>
              </div>
            )}

            {/* État d'erreur */}
            {agg.error && !agg.loading && (
              <div className="flex items-center gap-3 rounded-xl border border-red-900/40 bg-red-950/20 px-5 py-4 text-sm text-red-400">
                <AlertTriangle size={16} className="flex-shrink-0" />
                <span>{agg.error}</span>
              </div>
            )}

            {/* Résultats */}
            {!agg.loading && !agg.error && agg.result && (
              <>
                <RankingCards
                  ranked={agg.result.ranked}
                  criteria={agg.result.criteria}
                />
                <ParetoChart
                  ranked={agg.result.ranked}
                  criteria={agg.result.criteria}
                />
                <ScoreTable
                  ranked={agg.result.ranked}
                  criteria={agg.result.criteria}
                />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

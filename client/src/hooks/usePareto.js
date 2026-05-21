/**
 * usePareto.js
 * Hook utilitaire pour préparer les données du graphique Pareto
 * à partir des résultats renvoyés par l'API.
 */

import { useMemo } from 'react';

/**
 * Transforme les résultats en séries de données pour les scatter plots Recharts.
 *
 * @param {Array}  ranked   - Résultats classés depuis l'API
 * @param {Array}  criteria - Tableau de { key, label, unit } depuis l'API
 * @returns {{ pairs, points }} pairs = combinaisons de critères, points = données formatées
 */
export function useParetoData(ranked, criteria) {
  return useMemo(() => {
    if (!ranked || !criteria || criteria.length < 2) return { pairs: [], points: [] };

    // Points enrichis pour le scatter plot
    const points = ranked.map((r) => ({
      id:      r.id,
      name:    r.name,
      isPareto: r.isPareto,
      isBest:  r.isBest,
      score:   r.score,
      ...r.raw,
    }));

    // Générer les paires de critères (C1vsC2, C1vsC3, C2vsC3)
    const pairs = [];
    for (let i = 0; i < criteria.length; i++) {
      for (let j = i + 1; j < criteria.length; j++) {
        pairs.push({ cx: criteria[i], cy: criteria[j] });
      }
    }

    return { pairs, points };
  }, [ranked, criteria]);
}

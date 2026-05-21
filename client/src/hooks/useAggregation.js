/**
 * useAggregation.js
 * Hook React qui orchestre l'état de configuration et déclenche
 * automatiquement le recalcul à chaque changement de paramètre.
 */

import { useState, useEffect, useCallback } from 'react';
import { computeRanking } from '../services/api';
import { CRITERIA_MAP } from '../data/criteria';

/** Calcule des poids égaux normalisés pour n critères */
function equalWeights(n) {
  return Array(n).fill(Math.round((1 / n) * 10000) / 10000);
}

/** Normalise un tableau de poids bruts (0-100) pour que leur somme = 1 */
function normalizeWeights(rawWeights) {
  const total = rawWeights.reduce((a, b) => a + b, 0);
  if (total === 0) return rawWeights.map(() => 0);
  return rawWeights.map((w) => w / total);
}

export function useAggregation() {
  const [mode,          setMode]          = useState('minmax');
  const [criteriaCount, setCriteriaCount] = useState(2);
  const [rawWeights,    setRawWeights]    = useState([50, 50]);
  const [normMethod,    setNormMethod]    = useState('minmax');

  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  // Réinitialise les poids quand le mode ou le nombre de critères change
  useEffect(() => {
    setRawWeights(Array(criteriaCount).fill(50));
  }, [mode, criteriaCount]);

  // Déclenche le recalcul automatique
  useEffect(() => {
    const weights = normalizeWeights(rawWeights);
    setLoading(true);
    setError(null);

    computeRanking({ mode, criteriaCount, weights, normMethod })
      .then(setResult)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [mode, criteriaCount, rawWeights, normMethod]);

  /** Met à jour un poids brut (valeur 0-100) à l'index donné */
  const updateWeight = useCallback((index, value) => {
    setRawWeights((prev) => {
      const next = [...prev];
      next[index] = Number(value);
      return next;
    });
  }, []);

  /** Réinitialise tous les poids à l'égalité */
  const resetWeights = useCallback(() => {
    setRawWeights(Array(criteriaCount).fill(50));
  }, [criteriaCount]);

  // Poids normalisés (pour affichage %)
  const normalizedWeights = normalizeWeights(rawWeights);

  // Critères actifs selon le mode courant
  const activeCriteria = (CRITERIA_MAP[mode] || []).slice(0, criteriaCount);

  return {
    mode,          setMode,
    criteriaCount, setCriteriaCount,
    rawWeights,    updateWeight, resetWeights,
    normMethod,    setNormMethod,
    normalizedWeights,
    activeCriteria,
    result, loading, error,
  };
}

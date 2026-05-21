/**
 * compute.js
 * Route POST /api/compute — point d'entrée principal du calcul multicritère.
 * Orchestre l'agrégation pondérée et le calcul du front de Pareto.
 */

const express  = require('express');
const router   = express.Router();
const cups     = require('../data/cups.json');
const { computeAggregation } = require('../services/aggregation');
const { computeParetoFront } = require('../services/pareto');

/**
 * POST /api/compute
 * Body attendu :
 * {
 *   "mode"         : "minmin" | "minmax" | "maxmax" | "maxmin"
 *   "criteriaCount": 2 | 3
 *   "weights"      : [number, ...] (longueur = criteriaCount, somme ≈ 1)
 *   "normMethod"   : "minmax" | "sum"
 * }
 */
router.post('/', (req, res) => {
  const { mode, criteriaCount, weights, normMethod } = req.body;

  // Validation basique
  if (!mode || !criteriaCount || !weights || !normMethod) {
    return res.status(400).json({ error: 'Paramètres manquants.' });
  }
  if (!Array.isArray(weights) || weights.length !== criteriaCount) {
    return res.status(400).json({ error: 'Le tableau de poids doit avoir la même longueur que criteriaCount.' });
  }

  try {
    // 1. Calcul de l'agrégation
    const { results, criteria } = computeAggregation(cups, mode, criteriaCount, weights, normMethod);

    // 2. Calcul du front de Pareto
    const paretoIds = computeParetoFront(results, criteria);

    // 3. Marquer les produits Pareto-optimaux et le meilleur score
    results.forEach((r) => { r.isPareto = paretoIds.includes(r.id); });
    if (results.length > 0) results[0].isBest = true;

    res.json({
      ranked:      results,
      paretoFront: paretoIds,
      criteria,    // renvoyé pour que le frontend connaisse keys/labels/directions
    });
  } catch (err) {
    console.error('[compute] Erreur :', err);
    res.status(500).json({ error: 'Erreur interne lors du calcul.' });
  }
});

module.exports = router;

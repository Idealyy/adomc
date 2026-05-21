/**
 * aggregation.js
 * Service de calcul d'agrégation multicritère par somme pondérée (weighted sum method).
 * Supporte la normalisation min-max et par somme, ainsi que les directions min/max par critère.
 */

/**
 * Mappe les critères actifs selon le mode et le nombre de critères.
 * Retourne un tableau de { key, direction } où direction = 1 (max) ou -1 (min).
 */
function getCriteriaConfig(mode, criteriaCount) {
  const configs = {
    minmin: [
      { key: 'prix',      label: 'Prix (€)',              direction: -1 },
      { key: 'delai',     label: 'Délai livraison (j)',   direction: -1 },
      { key: 'poids',     label: 'Poids (g)',             direction: -1 },
    ],
    minmax: [
      { key: 'prix',      label: 'Prix (€)',              direction: -1 },
      { key: 'qualite',   label: 'Note qualité (/100)',   direction:  1 },
      { key: 'durabilite',label: 'Durabilité (/100)',     direction:  1 },
    ],
    maxmax: [
      { key: 'qualite',   label: 'Note qualité (/100)',   direction:  1 },
      { key: 'durabilite',label: 'Durabilité (/100)',     direction:  1 },
      { key: 'design',    label: 'Score design (/100)',   direction:  1 },
    ],
    maxmin: [
      { key: 'qualite',   label: 'Note qualité (/100)',   direction:  1 },
      { key: 'prix',      label: 'Prix (€)',              direction: -1 },
      { key: 'delai',     label: 'Délai livraison (j)',   direction: -1 },
    ],
  };

  return (configs[mode] || configs.minmax).slice(0, criteriaCount);
}

/**
 * Normalise un tableau de valeurs selon la méthode choisie.
 * - 'minmax' : (val - min) / (max - min)
 * - 'sum'    : val / Σval
 */
function normalizeValues(values, method) {
  if (method === 'sum') {
    const total = values.reduce((a, b) => a + b, 0);
    if (total === 0) return values.map(() => 0);
    return values.map((v) => v / total);
  }

  // Par défaut : min-max
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (max === min) return values.map(() => 0.5); // évite division par zéro
  return values.map((v) => (v - min) / (max - min));
}

/**
 * Calcule l'agrégation pondérée et retourne les résultats triés.
 *
 * @param {Array}  cups          - Tableau de produits (objets avec propriétés brutes)
 * @param {string} mode          - Mode d'optimisation : minmin | minmax | maxmax | maxmin
 * @param {number} criteriaCount - Nombre de critères actifs (2 ou 3)
 * @param {Array}  weights       - Tableau de poids normalisés (somme = 1)
 * @param {string} normMethod    - Méthode de normalisation : 'minmax' | 'sum'
 * @returns {Array} Tableau de résultats enrichis triés par score décroissant
 */
function computeAggregation(cups, mode, criteriaCount, weights, normMethod) {
  const criteria = getCriteriaConfig(mode, criteriaCount);

  // Extraire les valeurs brutes par critère
  const rawValuesByCriteria = criteria.map((c) => cups.map((cup) => cup[c.key]));

  // Normaliser chaque critère
  const normalizedByCriteria = rawValuesByCriteria.map((vals) =>
    normalizeValues(vals, normMethod)
  );

  // Pour chaque produit, calculer le score agrégé
  const results = cups.map((cup, i) => {
    const rawObj = {};
    const normalizedObj = {};
    let score = 0;

    criteria.forEach((c, ci) => {
      const rawVal = rawValuesByCriteria[ci][i];
      let normVal = normalizedByCriteria[ci][i];

      rawObj[c.key] = rawVal;
      normalizedObj[c.key] = normVal;

      // Inverser si direction = minimiser (-1) : on veut maximiser 1 - normVal
      const orientedVal = c.direction === 1 ? normVal : 1 - normVal;
      score += weights[ci] * orientedVal;
    });

    return {
      id:         cup.id,
      name:       cup.name,
      raw:        rawObj,
      normalized: normalizedObj,
      score:      Math.round(score * 10000) / 10000,
      isPareto:   false, // sera rempli ensuite
      rank:       0,     // sera rempli après tri
    };
  });

  // Trier par score décroissant
  results.sort((a, b) => b.score - a.score);
  results.forEach((r, idx) => { r.rank = idx + 1; });

  return { results, criteria };
}

module.exports = { computeAggregation, getCriteriaConfig };

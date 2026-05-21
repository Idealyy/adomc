/**
 * pareto.js
 * Service de calcul du front de Pareto.
 * Un produit est Pareto-optimal si aucun autre produit ne le domine
 * sur tous les critères simultanément (en tenant compte des directions min/max).
 */

/**
 * Détermine si le produit A domine le produit B.
 * A domine B si A est au moins aussi bon sur tous les critères ET strictement meilleur sur au moins un.
 *
 * @param {object} a        - Produit A avec propriétés brutes
 * @param {object} b        - Produit B avec propriétés brutes
 * @param {Array}  criteria - Tableau de { key, direction } (direction: 1=max, -1=min)
 * @returns {boolean}
 */
function dominates(a, b, criteria) {
  let strictlyBetterOnOne = false;

  for (const { key, direction } of criteria) {
    const valA = a.raw[key];
    const valB = b.raw[key];

    // "Meilleur" selon la direction
    const aBetter = direction === 1 ? valA > valB : valA < valB;
    const bBetter = direction === 1 ? valB > valA : valB < valA;

    if (bBetter) return false; // B est meilleur sur ce critère → A ne domine pas B
    if (aBetter) strictlyBetterOnOne = true;
  }

  return strictlyBetterOnOne;
}

/**
 * Calcule le front de Pareto pour un ensemble de résultats.
 *
 * @param {Array}  results  - Résultats enrichis avec { id, raw }
 * @param {Array}  criteria - Tableau de { key, direction }
 * @returns {Array} Tableau d'IDs Pareto-optimaux
 */
function computeParetoFront(results, criteria) {
  const paretoIds = [];

  for (const candidate of results) {
    const isDominated = results.some(
      (other) => other.id !== candidate.id && dominates(other, candidate, criteria)
    );
    if (!isDominated) paretoIds.push(candidate.id);
  }

  return paretoIds;
}

module.exports = { computeParetoFront };

/**
 * api.js
 * Fonctions d'appel au backend Express.
 * Le proxy Vite redirige /api → http://localhost:3001.
 */

const BASE = '/api';

/**
 * Récupère la liste brute des tasses.
 * @returns {Promise<Array>}
 */
export async function fetchCups() {
  const res = await fetch(`${BASE}/cups`);
  if (!res.ok) throw new Error('Impossible de charger les tasses.');
  return res.json();
}

/**
 * Lance le calcul d'agrégation multicritère.
 *
 * @param {object} params
 * @param {string} params.mode          - Mode d'optimisation
 * @param {number} params.criteriaCount - Nombre de critères (2 ou 3)
 * @param {Array}  params.weights       - Poids normalisés (somme = 1)
 * @param {string} params.normMethod    - Méthode de normalisation
 * @returns {Promise<object>}           - { ranked, paretoFront, criteria }
 */
export async function computeRanking(params) {
  const res = await fetch(`${BASE}/compute`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(params),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Erreur lors du calcul.');
  }
  return res.json();
}

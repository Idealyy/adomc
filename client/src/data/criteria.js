/**
 * criteria.js
 * Définition des critères pour chaque mode d'optimisation.
 * Utilisé côté frontend pour afficher les sliders et les labels.
 * Les directions -1 = minimiser, 1 = maximiser.
 */

export const MODES = [
  {
    id:          'minmin',
    label:       'min / min',
    description: 'Minimiser le prix et le délai',
    icon:        'TrendingDown',
  },
  {
    id:          'minmax',
    label:       'min / max',
    description: 'Moins cher + Meilleure qualité',
    icon:        'ArrowDownUp',
  },
  {
    id:          'maxmax',
    label:       'max / max',
    description: 'Qualité et durabilité maximales',
    icon:        'TrendingUp',
  },
  {
    id:          'maxmin',
    label:       'max / min',
    description: 'Haute qualité au meilleur prix',
    icon:        'Zap',
  },
];

export const CRITERIA_MAP = {
  minmin: [
    { key: 'prix',      label: 'Prix (€)',             unit: '€', direction: -1 },
    { key: 'delai',     label: 'Délai livraison (j)',  unit: 'j', direction: -1 },
    { key: 'poids',     label: 'Poids (g)',            unit: 'g', direction: -1 },
  ],
  minmax: [
    { key: 'prix',       label: 'Prix (€)',            unit: '€',   direction: -1 },
    { key: 'qualite',    label: 'Note qualité (/100)', unit: '/100', direction:  1 },
    { key: 'durabilite', label: 'Durabilité (/100)',   unit: '/100', direction:  1 },
  ],
  maxmax: [
    { key: 'qualite',    label: 'Note qualité (/100)', unit: '/100', direction:  1 },
    { key: 'durabilite', label: 'Durabilité (/100)',   unit: '/100', direction:  1 },
    { key: 'design',     label: 'Score design (/100)', unit: '/100', direction:  1 },
  ],
  maxmin: [
    { key: 'qualite',    label: 'Note qualité (/100)', unit: '/100', direction:  1 },
    { key: 'prix',       label: 'Prix (€)',            unit: '€',   direction: -1 },
    { key: 'delai',      label: 'Délai livraison (j)', unit: 'j',   direction: -1 },
  ],
};

export const NORM_METHODS = [
  {
    id:      'minmax',
    label:   'Min-max linéaire',
    formula: '(val − min) / (max − min)',
    tooltip: 'Normalise chaque valeur entre 0 et 1 en fonction du minimum et du maximum observés.',
  },
  {
    id:      'sum',
    label:   'Division par la somme',
    formula: 'val / Σval',
    tooltip: 'Divise chaque valeur par la somme totale des valeurs du critère.',
  },
];

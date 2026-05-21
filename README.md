# Cup Comparator

Outil de comparaison multicritère de tasses par agrégation pondérée (weighted sum method).

## Stack

- **Frontend** : React 18 + Vite + Tailwind CSS v3 + Recharts + lucide-react
- **Backend** : Node.js + Express (port 3001)
- **Données** : JSON statique côté serveur (8 marques)

---

## Installation

### Prérequis

- Node.js >= 18

### 1. Backend

```bash
cd server
npm install
```

### 2. Frontend

```bash
cd client
npm install
```

---

## Lancement

Ouvrir **deux terminaux** :

**Terminal 1 — Serveur API :**
```bash
cd server
npm run dev
# ou : npm start
# → http://localhost:3001
```

**Terminal 2 — Client React :**
```bash
cd client
npm run dev
# → http://localhost:5173
```

---

## Routes API

| Méthode | Route         | Description                              |
|---------|---------------|------------------------------------------|
| GET     | /api/cups     | Liste brute des 8 marques de tasses      |
| POST    | /api/compute  | Calcul d'agrégation + front de Pareto    |
| GET     | /api/health   | Vérification que le serveur est en ligne |

### Body POST /api/compute

```json
{
  "mode": "minmax",
  "criteriaCount": 2,
  "weights": [0.6, 0.4],
  "normMethod": "minmax"
}
```

---

## Fonctionnalités

- 4 modes d'optimisation : min/min, min/max, max/max, max/min
- 2 ou 3 critères actifs (toggle)
- Sliders de pondération avec normalisation automatique
- 2 méthodes de normalisation : min-max et division par la somme
- Classement par score agrégé avec badges (Pareto-optimal / Meilleur score / Dominé)
- Front de Pareto visualisé en scatter plot(s) Recharts
- Tableau récapitulatif collapsible avec valeurs brutes et normalisées
- Responsive : sidebar sur desktop, drawer sur mobile
- Recalcul automatique à chaque changement de paramètre

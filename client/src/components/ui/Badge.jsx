/**
 * Badge.jsx
 * Badge coloré pour indiquer le statut d'un produit dans le classement.
 * Trois variantes : pareto | best | dominated
 */

import React from 'react';
import { Star, CheckCircle, Minus } from 'lucide-react';

const VARIANTS = {
  pareto: {
    label: 'Pareto-optimal',
    icon:  CheckCircle,
    style: 'bg-[#052e16] text-[#4ade80] border border-[#4ade80]/30',
  },
  best: {
    label: 'Meilleur score',
    icon:  Star,
    style: 'best-subtle-bg text-[#2563eb] border border-[#2563eb]/30',
  },
  dominated: {
    label: 'Dominé',
    icon:  Minus,
    style: 'bg-[#1c1c1c] text-[#888888] border border-[#2a2a2a]',
  },
};

/**
 * @param {'pareto'|'best'|'dominated'} variant
 */
export default function Badge({ variant }) {
  const { label, icon: Icon, style } = VARIANTS[variant] || VARIANTS.dominated;

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}>
      <Icon size={11} />
      {label}
    </span>
  );
}

/**
 * Header.jsx
 * En-tête global de l'application avec logo textuel et description courte.
 */

import React from 'react';
import { Scale } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center gap-4 border-b border-[#2a2a2a] bg-[#111111] px-6 py-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1e3a8a]/30 text-[#2563eb]">
        <Scale size={24} />
      </div>
      <div>
        <h1 className="text-xl font-bold tracking-tight text-[#f0f0f0]">Cup Comparator</h1>
        <p className="text-sm text-[#555555]">Comparaison multicritère par somme pondérée</p>
      </div>
    </header>
  );
}

/**
 * Tooltip.jsx
 * Composant info-bulle réutilisable.
 * Affiche une bulle au survol du bouton Info (lucide-react).
 */

import React, { useState, useRef } from 'react';
import { Info } from 'lucide-react';

/**
 * @param {string} text    - Contenu de l'info-bulle (français)
 * @param {string} [side]  - 'right' | 'left' | 'top' (default: 'right')
 */
export default function Tooltip({ text, side = 'right' }) {
  const [visible, setVisible] = useState(false);
  const btnRef = useRef(null);

  const posClass = {
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    left:  'right-full top-1/2 -translate-y-1/2 mr-2',
    top:   'bottom-full left-1/2 -translate-x-1/2 mb-2',
  }[side] || 'left-full top-1/2 -translate-y-1/2 ml-2';

  return (
    <span className="relative inline-flex items-center">
      <button
        ref={btnRef}
        type="button"
        aria-label="Informations"
        className="text-[#555555] hover:text-[#888888] transition-colors focus:outline-none"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
      >
        <Info size={14} />
      </button>

      {visible && (
        <span
          role="tooltip"
          className={`absolute z-50 ${posClass} w-56 rounded-lg border border-[#2a2a2a] bg-[#1c1c1c] px-3 py-2 text-xs leading-relaxed text-[#f0f0f0] shadow-xl pointer-events-none`}
        >
          {text}
        </span>
      )}
    </span>
  );
}

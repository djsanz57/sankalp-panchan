import React, { useId } from 'react';

/**
 * Refined geometric Mithila (Madhubani / Aripan) corner lotus mandala
 * designed with clean hairline vector strokes for modern 2026 UI.
 */
export function MithilaCornerMandala({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Double-line Madhubani outer concentric arcs */}
      <circle cx="150" cy="30" r="118" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.2" />
      <circle cx="150" cy="30" r="112" stroke="currentColor" strokeOpacity="0.10" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="150" cy="30" r="88" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" />
      <circle cx="150" cy="30" r="82" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />

      {/* Geometric Lotus Petals (Mithila Aripan motif) */}
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2">
        <path d="M150 30 C118 44, 96 68, 88 94 C114 86, 138 64, 150 30Z" />
        <path d="M150 30 C134 62, 132 94, 142 120 C160 98, 162 66, 150 30Z" />
        <path d="M150 30 C114 20, 82 26, 58 44 C84 56, 118 50, 150 30Z" />
        <path d="M150 30 C102 36, 70 56, 48 80 C82 78, 118 58, 150 30Z" />
      </g>

      {/* Sacred Aripan Bindu Dots */}
      <g fill="currentColor" fillOpacity="0.22">
        <circle cx="88" cy="94" r="2.4" />
        <circle cx="58" cy="44" r="2.4" />
        <circle cx="48" cy="80" r="2.4" />
        <circle cx="142" cy="120" r="2.4" />
        <circle cx="116" cy="64" r="2" />
      </g>
    </svg>
  );
}

/**
 * Minimalist geometric Mithila Aripan border strip (double-line scallops + bindu dots).
 */
export function MithilaAripanBorder({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const patId = `mithilaAripan-${uid}`;

  return (
    <svg
      viewBox="0 0 600 18"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={patId} x="0" y="0" width="40" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 14 Q10 2 20 14 Q30 2 40 14"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M0 16.5 L40 16.5"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <circle cx="10" cy="11.5" r="1.5" fill="currentColor" fillOpacity="0.45" />
          <circle cx="20" cy="6" r="1.3" fill="#4f46e5" fillOpacity="0.4" />
          <circle cx="30" cy="11.5" r="1.5" fill="currentColor" fillOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="600" height="18" fill={`url(#${patId})`} />
    </svg>
  );
}

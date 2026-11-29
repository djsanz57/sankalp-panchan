import React, { useId } from 'react';

/**
 * Mithila Ashtadala Lotus & Surya-Chandra Tilak Seal:
 * Combines a golden 8-petal Madhubani Aripan border with an upward ivory
 * Chandra crescent cradling the rising Surya orb and sacred Diya/Tilak flame.
 * Uses React useId() for SVG gradients so desktop rail and mobile header both render crisply.
 */
export default function BrandLogo({ size = 40 }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `sankalpSealBg-${uid}`;
  const goldId = `sankalpSealGold-${uid}`;
  const orbId = `sankalpSealOrb-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-logo-svg"
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="52%" stopColor="#881337" />
          <stop offset="100%" stopColor="#d94816" />
        </linearGradient>
        <linearGradient id={goldId} x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <radialGradient id={orbId} cx="32" cy="28" r="11" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="55%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f97316" />
        </radialGradient>
      </defs>

      {/* Deep Mithila Neel -> Crimson -> Sindoor App Seal */}
      <rect width="64" height="64" rx="18" fill={`url(#${bgId})`} />

      {/* Madhubani Gold Inner Frame */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15.5"
        stroke={`url(#${goldId})`}
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />

      {/* Ashtadala 8-Petal Mithila Aripan Lotus Crown */}
      <g stroke="#fde68a" strokeWidth="1.45" strokeOpacity="0.88" fill="#fef3c7" fillOpacity="0.1">
        <path d="M32 6.8 C34.8 10.6 34.8 14 32 16.4 C29.2 14 29.2 10.6 32 6.8Z" />
        <path d="M32 57.2 C34.8 53.4 34.8 50 32 47.6 C29.2 50 29.2 53.4 32 57.2Z" />
        <path d="M6.8 32 C10.6 29.2 14 29.2 16.4 32 C14 34.8 10.6 34.8 6.8 32Z" />
        <path d="M57.2 32 C53.4 29.2 50 29.2 47.6 32 C50 34.8 53.4 34.8 57.2 32Z" />
        <path d="M14.2 14.2 C18.5 14.7 21 17.2 21 21 C17.2 21 14.7 18.5 14.2 14.2Z" />
        <path d="M49.8 14.2 C49.3 18.5 46.8 21 43 21 C43 17.2 45.5 14.7 49.8 14.2Z" />
        <path d="M14.2 49.8 C14.7 45.5 17.2 43 21 43 C21 46.8 18.5 49.3 14.2 49.8Z" />
        <path d="M49.8 49.8 C45.5 49.3 43 46.8 43 43 C46.8 43 49.3 45.5 49.8 49.8Z" />
      </g>

      {/* Sacred Concentric Gold Mandala Circle */}
      <circle cx="32" cy="32" r="16.2" stroke={`url(#${goldId})`} strokeWidth="1.6" strokeOpacity="0.82" />

      {/* Upward Chandra Crescent & Kalash Cradle */}
      <path
        d="M19.5 32.5 C20.4 40.4 26.2 44.8 32 44.8 C37.8 44.8 43.6 40.4 44.5 32.5 C41.8 36.9 37.3 39.2 32 39.2 C26.7 39.2 22.2 36.9 19.5 32.5Z"
        fill="#fffbeb"
      />

      {/* Rising Surya Orb */}
      <circle cx="32" cy="30.2" r="6.8" fill={`url(#${orbId})`} />

      {/* Sacred Tilak / Diya Flame Crown */}
      <path
        d="M32 18.2 C34.2 21.5 34.4 24.4 32 25.8 C29.6 24.4 29.8 21.5 32 18.2Z"
        fill="#fef3c7"
      />

      {/* Grounding Mithila Base Pedestal Dot */}
      <circle cx="32" cy="48.5" r="1.6" fill="#fde68a" />
    </svg>
  );
}

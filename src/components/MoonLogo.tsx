import React, { useId } from 'react';

interface MoonLogoProps {
  className?: string;
  size?: number;
  withCrimsonGlow?: boolean;
}

/**
 * Geometric Moon Knight emblem built from exact circle masks so tips stay
 * razor-sharp and lump-free at every scale (16px favicon to 128px hero tile).
 */
export const MoonLogo: React.FC<MoonLogoProps> = ({
  className = '',
  size = 32,
  withCrimsonGlow = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const whiteMaskId = `mk-moon-white-${uid}`;
  const crimsonMaskId = `mk-moon-crimson-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Crisp symmetrical crescent carved from exact circles */}
        <mask id={whiteMaskId}>
          <rect width="64" height="64" fill="black" />
          <circle cx="31" cy="33" r="21" fill="white" />
          <circle cx="38.5" cy="25.5" r="18.6" fill="black" />
        </mask>

        {/* Sleek crimson outer crescent blade hugging the lower-right rim */}
        <mask id={crimsonMaskId}>
          <rect width="64" height="64" fill="black" />
          <circle cx="33.5" cy="34.5" r="23" fill="white" />
          <circle cx="30.8" cy="31.8" r="20.8" fill="black" />
          <circle cx="38.5" cy="25.5" r="18.2" fill="black" />
        </mask>
      </defs>

      {withCrimsonGlow && (
        <rect
          width="64"
          height="64"
          fill="#E11D48"
          mask={`url(#${crimsonMaskId})`}
        />
      )}

      {/* Main white crescent */}
      <rect
        width="64"
        height="64"
        fill="#FFFFFF"
        mask={`url(#${whiteMaskId})`}
      />

      {/* Sharp symmetrical 4-point crimson star */}
      <path
        d="M42.5 13.5Q43.4 20.6 50.5 21.5Q43.4 22.4 42.5 29.5Q41.6 22.4 34.5 21.5Q41.6 20.6 42.5 13.5Z"
        fill="#EF233C"
      />
    </svg>
  );
};

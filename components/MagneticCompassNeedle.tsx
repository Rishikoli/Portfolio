"use client";

import { useId } from "react";

/**
 * Shared spring-style antique brass & faded rust magnetic compass needle.
 * Renders centered over the needleless compass dial with unique SVG gradient IDs per instance.
 */
interface MagneticCompassNeedleProps {
  /** Current angle in degrees clockwise where 0° points straight North (up). */
  angleDeg: number;
  /** Optional smooth CSS transition when snapping vs rAF physics updates. */
  transitionStyle?: string;
  /** Position classes matching the dial center inside parent container. */
  className?: string;
}

export default function MagneticCompassNeedle({
  angleDeg,
  transitionStyle,
  className = "top-[33.55%] left-[12.2%] w-[76.15%]",
}: MagneticCompassNeedleProps) {
  const uid = useId().replace(/:/g, "");
  const northId = `needle-north-${uid}`;
  const southId = `needle-south-${uid}`;
  const capId = `brass-cap-${uid}`;
  const glintId = `crystal-glint-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square ${className}`}
    >
      <defs>
        <linearGradient id={northId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D4573B" />
          <stop offset="50%" stopColor="#C24D33" />
          <stop offset="100%" stopColor="#943420" />
        </linearGradient>
        <linearGradient id={southId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1D3958" />
          <stop offset="50%" stopColor="#0F2135" />
          <stop offset="100%" stopColor="#081320" />
        </linearGradient>
        <radialGradient id={capId} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F3DC9B" />
          <stop offset="55%" stopColor="#B8924A" />
          <stop offset="100%" stopColor="#6D5020" />
        </radialGradient>
        <linearGradient id={glintId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Fine Azimuth Hairline Ring */}
      <circle
        cx="50"
        cy="50"
        r="39"
        fill="none"
        stroke="#0F2135"
        strokeWidth="0.55"
        strokeDasharray="1.8 2.6"
        opacity="0.24"
      />

      {/* Rotating Needle Assembly */}
      <g
        style={{
          transform: `rotate(${angleDeg}deg)`,
          transformOrigin: "50px 50px",
          transition: transitionStyle,
        }}
      >
        {/* Subtle physical drop shadow inside dial */}
        <polygon points="51.2,13 55.0,51.2 47.4,51.2" fill="rgba(10,23,38,0.24)" />
        <polygon points="51.2,89.2 55.0,51.2 47.4,51.2" fill="rgba(10,23,38,0.2)" />

        {/* North Tip (Faded Rust Enamel) */}
        <polygon
          points="50,12 54.3,50 45.7,50"
          fill={`url(#${northId})`}
          stroke="#5A1F13"
          strokeWidth="0.45"
        />
        {/* South Counterweight (Deep Ocean Navy Steel) */}
        <polygon
          points="50,88 54.3,50 45.7,50"
          fill={`url(#${southId})`}
          stroke="#081320"
          strokeWidth="0.45"
        />

        {/* Center Machined Brass Jewel Cap */}
        <circle cx="50" cy="50" r="5.6" fill={`url(#${capId})`} stroke="#4A3413" strokeWidth="0.7" />
        <circle cx="50" cy="50" r="1.8" fill="#0F2135" opacity="0.72" />
      </g>

      {/* Fixed Crystal Specular Reflection */}
      <circle cx="50" cy="50" r="45" fill={`url(#${glintId})`} />
    </svg>
  );
}

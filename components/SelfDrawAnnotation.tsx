"use client";

import { useEffect, useRef, useState } from "react";

interface SelfDrawUnderlineProps {
  color?: string;
  className?: string;
}

/**
 * Hand-drawn red/rust drafting pen underline that sketches itself once scrolled into view.
 */
export function SelfDrawUnderline({
  color = "#C24D33",
  className = "",
}: SelfDrawUnderlineProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block w-full h-3 ${className}`}
    >
      <path
        d="M3 9.5 C 58 4, 146 11, 217 5.5"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        style={{
          strokeDasharray: 230,
          strokeDashoffset: drawn ? 0 : 230,
          transition: "stroke-dashoffset 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
        }}
      />
      <path
        d="M14 12.2 C 88 8.2, 162 12.8, 206 9.8"
        fill="none"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
        style={{
          strokeDasharray: 210,
          strokeDashoffset: drawn ? 0 : 210,
          transition: "stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.4s",
        }}
      />
    </svg>
  );
}

interface SelfDrawCircleProps {
  color?: string;
  className?: string;
}

/**
 * Oval survey-pen loop that sketches around key credentials on reveal.
 */
export function SelfDrawSurveyCircle({
  color = "#C24D33",
  className = "",
}: SelfDrawCircleProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 140 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] ${className}`}
    >
      <path
        d="M18 8 C 52 1, 122 2, 134 19 C 141 34, 86 42, 28 39 C -4 37, 2 14, 34 7"
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.82"
        style={{
          strokeDasharray: 340,
          strokeDashoffset: drawn ? 0 : 340,
          transition: "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
        }}
      />
    </svg>
  );
}

"use client";

/**
 * Tactile workbench parallax and physical instrument motion is always enabled.
 */
export function useMotionPreference() {
  return {
    reducedMotion: false,
    toggleMotion: () => {},
  };
}

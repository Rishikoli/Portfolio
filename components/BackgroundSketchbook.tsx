"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import Image from "next/image";
import { ASSETS } from "@/data/portfolio";

export interface BackgroundSketchbookHandle {
  setScrollProgress: (progress: number, dx: number, dy: number, scrollY: number) => void;
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

/**
 * Twin-page background surveyor's sketchbook anchored in the right-margin workbench plane.
 * Its faint cartographic contour lines & route traverse draw incrementally with page scroll.
 */
const BackgroundSketchbook = forwardRef<BackgroundSketchbookHandle>(
  function BackgroundSketchbook(_props, ref) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const routePathRef = useRef<SVGPathElement>(null);
    const needleRef = useRef<SVGGElement>(null);
    const nibRef = useRef<SVGGElement>(null);

    useImperativeHandle(ref, () => ({
      setScrollProgress(progress: number, dx: number, dy: number, scrollY: number) {
        if (wrapperRef.current) {
          wrapperRef.current.style.transform = `translate3d(${dx * 0.42}px, ${
            Math.min(scrollY * 0.085, 180) + dy * 0.38
          }px, 0) rotate(3.2deg)`;
        }

        const routeP = 0.14 + 0.86 * clamp01(progress / 0.85);

        if (routePathRef.current) {
          routePathRef.current.style.strokeDashoffset = `${(1 - routeP) * 100}`;

          if (nibRef.current) {
            try {
              const totalLen = routePathRef.current.getTotalLength();
              const pt = routePathRef.current.getPointAtLength(totalLen * routeP);
              nibRef.current.setAttribute(
                "transform",
                `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
              );
              nibRef.current.style.opacity = routeP < 0.99 ? "0.95" : "0.55";
            } catch {
              // Ignore SVG geometry fallback during SSR/unmounted transitions
            }
          }
        }

        if (needleRef.current) {
          const deg = -28 + progress * 110;
          needleRef.current.setAttribute("transform", `translate(536 334) rotate(${deg.toFixed(1)})`);
        }
      },
    }));

    return (
      <div
        ref={wrapperRef}
        className="hidden md:block absolute -right-28 lg:-right-12 top-[13vh] w-[520px] lg:w-[650px] opacity-[0.44] select-none"
        style={{ transform: "rotate(3.2deg)" }}
      >
        {/* Masking tape holding the right desk corner */}
        <div className="pointer-events-none absolute -top-3 right-24 w-20 rotate-[7deg] z-20 opacity-85">
          <Image
            src={ASSETS.props.maskingTape.src}
            width={ASSETS.props.maskingTape.width}
            height={ASSETS.props.maskingTape.height}
            alt=""
            className="w-full h-auto"
            priority={false}
          />
        </div>

        {/* Stitched Buckram Outer Cover Rim */}
        <div
          data-moth-perch="sketchbook"
          className="relative rounded-[5px] bg-[#0F2135] p-2.5 shadow-2xl border border-[#B8924A]/40"
          style={{ boxShadow: "0 24px 48px -12px rgba(10, 23, 38, 0.52)" }}
        >
          {/* Twin Pages */}
          <div className="relative grid grid-cols-2 overflow-hidden rounded-[3px] border border-[#0F2135]/30">
            {/* Left Page: Ivory Sketch Grid */}
            <div className="surface-ivory sketch-grid-paper book-gutter-left min-h-[340px] lg:min-h-[410px] border-r border-[#0F2135]/20" />
            {/* Right Page: Kraft / Manila Drafting Sheet */}
            <div className="surface-manila book-gutter-right min-h-[340px] lg:min-h-[410px]" />

            {/* Printed Vintage Dip-Pen & Watercolor Archipelago Map Spread (fused into cotton/manila paper) */}
            <Image
              src={ASSETS.textures.sketchbookPlate.src}
              width={ASSETS.textures.sketchbookPlate.width}
              height={ASSETS.textures.sketchbookPlate.height}
              alt=""
              className="pointer-events-none absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90"
              priority={false}
            />

            {/* Stitched Center Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 flex flex-col items-center justify-around py-5 z-10"
            >
              {[0, 1, 2, 3, 4, 5].map((stitch) => (
                <span
                  key={stitch}
                  className="h-3.5 w-[2px] rounded-full bg-[#C24D33]/70 shadow-sm"
                />
              ))}
            </div>

            {/* Scroll-Animated Surveyor Route, Brass Nib & Compass Needle Overlay */}
            <svg
              viewBox="0 0 640 400"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-10"
            >
              {/* Marginalia Stamps */}
              <text
                x="28"
                y="24"
                fill="#164478"
                fontSize="9.5"
                fontFamily="monospace"
                letterSpacing="1.6"
                opacity="0.78"
              >
                FOL. B // SURVEY SKETCHBOOK
              </text>
              <text
                x="472"
                y="24"
                fill="#C24D33"
                fontSize="9.5"
                fontFamily="monospace"
                letterSpacing="1.4"
                opacity="0.8"
              >
                21.14°N · 79.08°E
              </text>

              {/* Dashed Sight-Line Guide Under Visible Right-Margin Route */}
              <path
                d="M 476 66 Q 536 108 504 166 T 556 232 T 518 296"
                stroke="#164478"
                strokeWidth="1.1"
                strokeOpacity="0.34"
                strokeDasharray="3 4"
              />

              {/* Waypoint Survey Ticks */}
              <circle cx="476" cy="66" r="3" fill="#FAF7F0" stroke="#C24D33" strokeWidth="1.4" />
              <circle cx="504" cy="166" r="2.8" fill="#FAF7F0" stroke="#164478" strokeWidth="1.2" />
              <circle cx="556" cy="232" r="2.8" fill="#FAF7F0" stroke="#164478" strokeWidth="1.2" />
              <circle cx="518" cy="296" r="3" fill="#FAF7F0" stroke="#C24D33" strokeWidth="1.4" />

              {/* Animated Vermilion Surveyor Traverse Route (Visible Right Margin) */}
              <path
                ref={routePathRef}
                d="M 476 66 Q 536 108 504 166 T 556 232 T 518 296"
                pathLength="100"
                stroke="#C24D33"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset="86"
              />

              {/* Exposed Right-Margin Surveyor Compass Ring + Rotating Needle */}
              <g transform="translate(536 334)">
                <circle r="19" stroke="#164478" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="2 2" />
                <line x1="0" y1="-23" x2="0" y2="23" stroke="#164478" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="-23" y1="0" x2="23" y2="0" stroke="#164478" strokeWidth="0.8" strokeOpacity="0.4" />
              </g>
              <g ref={needleRef} transform="translate(536 334) rotate(-28)">
                <polygon points="0,-15 2.8,0 0,-2.2 -2.8,0" fill="#C24D33" />
                <polygon points="0,15 2.8,0 0,2.2 -2.8,0" fill="#0F2135" opacity="0.7" />
                <circle r="2.2" fill="#B8924A" stroke="#0F2135" strokeWidth="0.7" />
              </g>

              {/* Living Background Brass Pen Nib Tracking Active Route Head */}
              <g ref={nibRef} transform="translate(493, 82)" opacity="0.9">
                <circle r="3.5" fill="#C24D33" />
                <path d="M 0 0 L 10 -14 L 14 -10 Z" fill="#B8924A" stroke="#0F2135" strokeWidth="0.9" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    );
  }
);

export default BackgroundSketchbook;

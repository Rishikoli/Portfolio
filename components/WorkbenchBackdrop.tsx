"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ASSETS } from "@/data/portfolio";
import BackgroundSketchbook, {
  type BackgroundSketchbookHandle,
} from "./BackgroundSketchbook";

/**
 * Always-on multi-plane tactile parallax workbench backdrop:
 * Z-0: Sea-green cutting mat base
 * Z-1: Drifting bathymetric cartography sheet underlay + Scroll-drawn background sketchbook
 * Z-3: Steel scale ruler + live scroll brass vernier caliper (left) & drafting pencil (right)
 * Z-4: Floating dappled window leaf shadow overlay + bottom-right Cutting-Mat Coordinate HUD
 */
export default function WorkbenchBackdrop() {
  const chartRef = useRef<HTMLDivElement>(null);
  const sketchbookRef = useRef<BackgroundSketchbookHandle>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const pencilRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const caliperRef = useRef<HTMLDivElement>(null);
  const caliperMmRef = useRef<HTMLSpanElement>(null);
  const hudCoordsRef = useRef<HTMLSpanElement>(null);
  const hudElevationRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.35;
    let smoothX = 0.5;
    let smoothY = 0.35;
    let lastClientX = 480;
    let lastClientY = 260;

    const tick = () => {
      rafId = 0;
      smoothX += (pointerX - smoothX) * 0.14;
      smoothY += (pointerY - smoothY) * 0.14;

      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      const mmReadout = Math.round(progress * 150);

      const dx = (smoothX - 0.5) * 18;
      const dy = (smoothY - 0.5) * 14;

      if (chartRef.current) {
        chartRef.current.style.transform = `translate3d(${dx * 0.35}px, ${
          Math.min(y * 0.08, 190) + dy * 0.35
        }px, 0) rotate(-3deg)`;
      }
      sketchbookRef.current?.setScrollProgress(progress, dx, dy, y);
      if (rulerRef.current) {
        rulerRef.current.style.transform = `translate3d(${dx * 0.55}px, ${
          -Math.min(y * 0.12, 210) + dy * 0.45
        }px, 0) rotate(-4deg)`;
      }
      if (pencilRef.current) {
        pencilRef.current.style.transform = `translate3d(${dx * 0.85}px, ${
          -Math.min(y * 0.18, 290) + dy * 0.75
        }px, 0) rotate(5deg)`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate3d(${
          Math.sin(y * 0.0012) * 14 + dx * 0.9
        }px, ${Math.min(y * 0.06, 90) + dy * 0.9}px, 0)`;
      }

      // Slide brass vernier caliper along printed 0..150mm ticks on steel ruler (roughly 8% to 84% of ruler height)
      if (caliperRef.current) {
        const rulerTrackPct = 8 + progress * 76;
        caliperRef.current.style.top = `${rulerTrackPct.toFixed(2)}%`;
      }
      if (caliperMmRef.current) {
        caliperMmRef.current.textContent = `${String(mmReadout).padStart(3, "0")}mm`;
      }
      if (hudElevationRef.current) {
        hudElevationRef.current.textContent = `EL ${String(mmReadout).padStart(3, "0")}mm`;
      }
      if (hudCoordsRef.current) {
        const gridX = Math.round(lastClientX * 0.28);
        const gridY = Math.round((lastClientY + y) * 0.28);
        hudCoordsRef.current.textContent = `X:${String(gridX).padStart(4, "0")} · Y:${String(gridY).padStart(4, "0")}`;
      }

      if (Math.abs(pointerX - smoothX) > 0.001 || Math.abs(pointerY - smoothY) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => scheduleTick();
    const onPointerMove = (e: PointerEvent) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      pointerX = e.clientX / Math.max(1, window.innerWidth);
      pointerY = e.clientY / Math.max(1, window.innerHeight);
      scheduleTick();
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Z-0: Static Sea-Green Workbench Cutting Mat */}
        <div className="surface-mat absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 25%, rgba(250,247,240,0.06) 0%, rgba(15,33,53,0.34) 100%)",
          }}
        />

        {/* Z-1: Anchored Bathymetric Cartography Plate along lower desk */}
        <div
          ref={chartRef}
          className="hidden md:block absolute -left-24 top-[54vh] w-[540px] lg:w-[680px] opacity-[0.22] rounded-sm overflow-hidden shadow-lg"
          style={{ transform: "rotate(-3deg)" }}
        >
          <Image
            src={ASSETS.textures.bathymetric.src}
            width={ASSETS.textures.bathymetric.width}
            height={ASSETS.textures.bathymetric.height}
            alt=""
            className="w-full h-auto"
            priority={false}
          />
        </div>

        {/* Z-1: Open Right-Margin Surveyor Sketchbook (scroll-linked ink map drawing) */}
        <BackgroundSketchbook ref={sketchbookRef} />

        {/* Z-3: Left Margin Steel Scale Ruler + Live Sliding Brass Caliper Sleeve */}
        <div
          ref={rulerRef}
          className="hidden xl:block absolute left-3 2xl:left-7 top-[24vh] w-[76px] opacity-95 drop-shadow-[0_14px_18px_rgba(10,23,38,0.42)]"
          style={{ transform: "rotate(-4deg)" }}
        >
          <div className="relative">
            <Image
              src={ASSETS.props.ruler.src}
              width={ASSETS.props.ruler.width}
              height={ASSETS.props.ruler.height}
              alt=""
              className="w-full h-auto"
            />
            {/* Sliding Brass Vernier Caliper Indicator */}
            <div
              ref={caliperRef}
              className="absolute -left-1.5 -right-10 h-5 flex items-center"
              style={{ top: "8%" }}
            >
              <div className="w-[84px] h-[2px] bg-[#C24D33] shadow-[0_0_6px_rgba(194,77,51,0.6)]" />
              <span
                ref={caliperMmRef}
                className="ml-1 rounded-[2px] bg-[#0F2135]/90 border border-[#B8924A] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#FAF7F0] shadow-md"
              >
                000mm
              </span>
            </div>
          </div>
        </div>

        {/* Z-3: Right Margin Navy Drafting Pencil */}
        <div
          ref={pencilRef}
          className="hidden xl:block absolute right-4 2xl:right-8 top-[22vh] w-[42px] opacity-95 drop-shadow-[0_14px_18px_rgba(10,23,38,0.45)]"
          style={{ transform: "rotate(5deg)" }}
        >
          <Image
            src={ASSETS.props.pencil.src}
            width={ASSETS.props.pencil.width}
            height={ASSETS.props.pencil.height}
            alt=""
            className="w-full h-auto"
          />
        </div>

        {/* Z-4: Floating Overhead Dappled Window Leaf Shadow */}
        <div
          ref={shadowRef}
          className="absolute -inset-10 opacity-[0.14]"
          style={{ mixBlendMode: "multiply" }}
        >
          <Image
            src={ASSETS.textures.leafShadow.src}
            width={ASSETS.textures.leafShadow.width}
            height={ASSETS.textures.leafShadow.height}
            alt=""
            className="w-full h-full object-cover"
            priority={false}
          />
        </div>
      </div>

      {/* Cutting-Mat Coordinate Survey HUD mounted above card margins without overlap clipping */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex fixed bottom-3 right-3 z-30 items-center gap-2 rounded-[3px] bg-[#0F2135]/92 border border-[#B8924A]/65 px-2.5 py-1 font-mono text-[10px] text-[#E5D7BC] shadow-lg backdrop-blur-sm"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C24D33]" />
        <span>MAT 10MM</span>
        <span className="opacity-35">|</span>
        <span ref={hudCoordsRef} className="text-[#FAF7F0] tabular-nums">
          X:0134 · Y:0072
        </span>
        <span className="opacity-35">|</span>
        <span ref={hudElevationRef} className="text-[#B8924A] tabular-nums">
          EL 000mm
        </span>
      </div>
    </>
  );
}

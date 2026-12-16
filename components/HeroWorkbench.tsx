"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Radio,
  RotateCw,
  ShieldCheck,
} from "lucide-react";
import { ASSETS, PROFILE } from "@/data/portfolio";
import { useTeletype } from "@/lib/useTeletype";
import MagneticCompassNeedle from "./MagneticCompassNeedle";
import { SelfDrawUnderline } from "./SelfDrawAnnotation";

interface HeroWorkbenchProps {
  onOpenResume: () => void;
}

const TELETYPE_DISPATCHES = [
  "LOG 01 // STREAM: KAFKA TOPIC -> OPENVINO INT8 WORKER",
  "LOG 02 // STATION: MRSAC NAGPUR · SPATIAL DATASET WORKFLOWS",
  "LOG 03 // STACK: FASTAPI ASYNC + REACT + DOCKER & AWS",
  "LOG 04 // HONOR: NASA SPACE APPS WINNER · B.TECH CSBS '26",
];

function cardinalFromDeg(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const norm = ((deg % 360) + 360) % 360;
  return dirs[Math.round(norm / 45) % 8];
}

export default function HeroWorkbench({ onOpenResume }: HeroWorkbenchProps) {
  const [dispatchIdx, setDispatchIdx] = useState(0);
  const [headingText, setHeadingText] = useState("HDG 000° N");
  const compassRef = useRef<HTMLDivElement>(null);
  const needleGroupRef = useRef<HTMLDivElement>(null);
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const velocityRef = useRef(0);
  const snapOverrideUntilRef = useRef(0);
  const kickstartRef = useRef<() => void>(() => {});

  // Mechanical Field-Teletype cycling verified system dispatches
  const activeDispatch = TELETYPE_DISPATCHES[dispatchIdx];
  const { typedText, isTyping } = useTeletype(activeDispatch, {
    baseDelayMs: 24,
    triggerKey: dispatchIdx,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDispatchIdx((prev) => (prev + 1) % TELETYPE_DISPATCHES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  // Damped spring-physics magnetic compass needle tracking pointer anywhere in viewport
  useEffect(() => {
    let rafId = 0;

    const stepPhysics = () => {
      let diff = targetAngleRef.current - currentAngleRef.current;
      // Shortest angular distance in [-180, 180]
      diff = ((((diff + 180) % 360) + 360) % 360) - 180;

      velocityRef.current = velocityRef.current * 0.8 + diff * 0.14;
      currentAngleRef.current += velocityRef.current;

      const svgG = needleGroupRef.current?.querySelector("svg g") as SVGGElement | null;
      if (svgG) {
        svgG.style.transform = `rotate(${currentAngleRef.current.toFixed(2)}deg)`;
      }

      if (Math.abs(diff) > 0.15 || Math.abs(velocityRef.current) > 0.08) {
        rafId = window.requestAnimationFrame(stepPhysics);
      } else {
        rafId = 0;
        const norm = Math.round(((currentAngleRef.current % 360) + 360) % 360);
        setHeadingText(`HDG ${String(norm).padStart(3, "0")}° ${cardinalFromDeg(norm)}`);
      }
    };

    const kickstart = () => {
      if (!rafId) rafId = window.requestAnimationFrame(stepPhysics);
    };
    kickstartRef.current = kickstart;

    const onPointerMove = (e: PointerEvent) => {
      if (Date.now() < snapOverrideUntilRef.current) return;
      const box = compassRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Exact center of dial matches (50.28%, 60.66%) inside compass asset
      const cx = rect.left + rect.width * 0.5028;
      const cy = rect.top + rect.height * 0.6066;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Convert atan2 screen vector to clockwise degrees where North (0, -1) = 0°
      const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
      targetAngleRef.current = deg;
      const norm = Math.round(((deg % 360) + 360) % 360);
      setHeadingText(`HDG ${String(norm).padStart(3, "0")}° ${cardinalFromDeg(norm)}`);
      kickstart();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const calibrateTrueNorth = () => {
    snapOverrideUntilRef.current = Date.now() + 900;
    velocityRef.current += 22;
    targetAngleRef.current = 0;
    setHeadingText("HDG 000° N · TRUE NORTH");
    kickstartRef.current();
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      aria-label="Engineering Workbench Overview"
      className="relative z-10 pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Oak-Framed Corkboard Panel holding the Hero Cobalt Blueprint & Explorer ID Card */}
        <div className="oak-cork-frame surface-cork relative rounded-sm p-4 sm:p-8 lg:p-10">
          {/* Top-Left & Top-Right Brass Pushpins anchoring Hero Blueprint */}
          <div aria-hidden="true" className="hidden sm:block absolute top-3 left-6 w-8 z-30 drop-shadow-md">
            <Image
              src={ASSETS.props.pushpin.src}
              width={ASSETS.props.pushpin.width}
              height={ASSETS.props.pushpin.height}
              alt=""
              className="w-full h-auto"
              priority
            />
          </div>
          <div aria-hidden="true" className="hidden sm:block absolute top-3 right-8 w-8 z-30 drop-shadow-md">
            <Image
              src={ASSETS.props.pushpin.src}
              width={ASSETS.props.pushpin.width}
              height={ASSETS.props.pushpin.height}
              alt=""
              className="w-full h-auto"
              priority
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* PRIMARY HERO COBALT BLUEPRINT SHEET (8 Columns Desktop) */}
            <div
              data-moth-perch="hero-mobile"
              className="lg:col-span-8 surface-cobalt relative text-[#FAF7F0] rounded-[2px] p-6 sm:p-9 lg:p-11 border border-[#FAF7F0]/25"
              style={{ boxShadow: "var(--paper-shadow)" }}
            >
              {/* Drafting corner registration marks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#FAF7F0]/18"
              />

              {/* Drafting Metadata Stamp */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#FAF7F0]/20">
                <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#E5D7BC]">
                  BLUEPRINT RK-2026 {"//"} {PROFILE.coordinates}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 bg-[#FAF7F0]/12 border border-[#FAF7F0]/25 font-mono text-[10px] tracking-wider uppercase text-[#FAF7F0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8924A]" />
                  Available Immediately
                </span>
              </div>

              {/* Cartographer's Mechanical Field-Teletype Dispatch Strip */}
              <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-2 rounded-[2px] bg-[#0A2547]/70 border border-[#FAF7F0]/20 px-3 py-2">
                <div className="flex items-start sm:items-center gap-2 min-w-0 flex-1">
                  <Radio className="h-3.5 w-3.5 mt-0.5 sm:mt-0 text-[#E5D7BC] shrink-0" />
                  <span
                    aria-live="polite"
                    className="font-mono text-[11px] leading-snug text-[#FAF7F0]/95 break-words"
                  >
                    {typedText}
                    <span
                      aria-hidden="true"
                      className={`inline-block w-1.5 h-3.5 align-middle ml-1 bg-[#C24D33] ${
                        isTyping ? "" : "teletype-caret"
                      }`}
                    />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDispatchIdx((prev) => (prev + 1) % TELETYPE_DISPATCHES.length)
                  }
                  title="Cycle field dispatch teletype log"
                  className="cursor-pointer inline-flex items-center gap-1 rounded-[2px] bg-[#FAF7F0]/10 hover:bg-[#FAF7F0]/20 border border-[#FAF7F0]/22 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E5D7BC] shrink-0 transition-colors"
                >
                  <RotateCw className="h-2.5 w-2.5" />
                  <span>Next Log</span>
                </button>
              </div>

              {/* Name + Clear Engineer Identity */}
              <div className="relative z-10">
                <p className="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-[#EFE8D6] mb-2">
                  {PROFILE.name.toUpperCase()} — PORTFOLIO DOSSIER
                </p>

                <h1
                  className="font-condensed font-extrabold tracking-[0.01em] uppercase leading-[0.94] text-[#FAF7F0]"
                  style={{ fontSize: "clamp(46px, 7.2vw, 84px)" }}
                >
                  <span className="inline-block relative">
                    {PROFILE.headlineRole}
                    <SelfDrawUnderline color="#C24D33" className="mt-1" />
                  </span>
                </h1>

                <div className="mt-4 inline-block border-y border-[#B8924A]/65 py-2 px-0.5">
                  <p className="font-mono text-xs sm:text-sm font-medium tracking-wide text-[#EFE8D6]">
                    {PROFILE.disciplineBar}
                  </p>
                </div>

                <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#FAF7F0]/90 max-w-2xl">
                  {PROFILE.summary}
                </p>

                <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#E5D7BC]">
                  &ldquo;{PROFILE.narrative}&rdquo;
                </p>

                {/* Primary Recruiter Navigation Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => scrollTo("expeditions")}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-[3px] px-5 py-3 bg-[#C24D33] hover:bg-[#AD4129] text-[#FAF7F0] text-sm font-semibold tracking-wide shadow-md transition-colors"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </button>

                  <a
                    href={PROFILE.resumePath}
                    download="Rishikesh_Koli_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-[3px] px-5 py-3 bg-[#FAF7F0] hover:bg-[#EFE8D6] text-[#0F2135] text-sm font-semibold tracking-wide shadow-md transition-colors"
                  >
                    <Download className="h-4 w-4 text-[#164478]" />
                    <span>Download Resume</span>
                  </a>

                  <button
                    onClick={() => scrollTo("interview")}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-[3px] px-4 py-3 border border-[#E5D7BC]/65 hover:bg-[#FAF7F0]/10 text-[#FAF7F0] text-sm font-medium transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#E5D7BC]" />
                    <span>Ask Notes</span>
                  </button>

                  <button
                    onClick={onOpenResume}
                    className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono underline underline-offset-4 text-[#E5D7BC] hover:text-[#FAF7F0] ml-1"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Preview PDF Inline
                  </button>
                </div>
              </div>
            </div>

            {/* OVERLAPPING EXPLORER IDENTIFICATION CARD (4 Columns Desktop) */}
            <aside className="lg:col-span-4 relative lg:mt-4">
              {/* Torn Masking Tape Strip securing top corner of ID Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-32 z-20 rotate-[-2deg]"
              >
                <Image
                  src={ASSETS.props.maskingTape.src}
                  width={ASSETS.props.maskingTape.width}
                  height={ASSETS.props.maskingTape.height}
                  alt=""
                  className="w-full h-auto"
                />
              </div>

              <div
                data-moth-perch="hero"
                className="surface-ivory tactile-lift relative rounded-[3px] border border-[#0F2135]/20 p-5 sm:p-6 lg:rotate-[-1.25deg] lg:hover:rotate-0 transition-transform"
                style={{ boxShadow: "var(--paper-shadow)" }}
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#0F2135]/15 pb-4">
                  {/* Cartographic Station Badge Emblem */}
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 rounded-[2px] bg-[#164478] text-[#FAF7F0] flex flex-col items-center justify-center border border-[#B8924A] shrink-0">
                      <span className="font-condensed text-2xl font-bold leading-none">
                        {PROFILE.initials}
                      </span>
                      <span className="font-mono text-[8px] tracking-widest text-[#E5D7BC] mt-0.5">
                        2026
                      </span>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#C24D33] font-semibold">
                        EXPLORER ID {"//"} RK-01
                      </div>
                      <h2 className="font-serif text-2xl leading-tight text-[#0F2135]">
                        {PROFILE.name}
                      </h2>
                    </div>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2 border-b border-[#0F2135]/10 pb-2">
                    <dt className="font-mono uppercase text-[#0F2135]/55">Degree</dt>
                    <dd className="text-right font-semibold text-[#0F2135]">
                      B.Tech CSBS (May 2026)
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-2 border-b border-[#0F2135]/10 pb-2">
                    <dt className="font-mono uppercase text-[#0F2135]/55">Experience</dt>
                    <dd className="text-right font-semibold text-[#0F2135]">
                      MRSAC Technical Intern
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-2 border-b border-[#0F2135]/10 pb-2">
                    <dt className="font-mono uppercase text-[#0F2135]/55">Station</dt>
                    <dd className="text-right font-medium text-[#0F2135] inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#C24D33]" />
                      {PROFILE.location}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <dt className="font-mono uppercase text-[#0F2135]/55">Honors</dt>
                    <dd className="text-right font-semibold text-[#164478] inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B8924A]" />
                      NASA Space Apps Winner
                    </dd>
                  </div>
                </dl>

                {/* Scannable Stack Badges */}
                <div className="mt-4 pt-3 border-t border-[#0F2135]/15">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#0F2135]/60 mb-2">
                    Core Field Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "FastAPI", "React / Next.js", "Kafka", "OpenVINO INT8", "Docker / AWS"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] px-2 py-0.5 bg-[#EFE8D6] border border-[#0F2135]/15 font-mono text-[10px] font-medium text-[#0F2135]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Live Moving Antique Brass Pocket Compass + Ivory Tag (Interactive cursor azimuth needle!) */}
              <div className="flex items-end justify-between lg:justify-end gap-3 mt-4 pr-1">
                <div className="relative w-20 sm:w-24 rotate-[4deg] drop-shadow-[0_14px_18px_rgba(10,23,38,0.42)] pointer-events-none">
                  <Image
                    src={ASSETS.props.ivoryTag.src}
                    width={ASSETS.props.ivoryTag.width}
                    height={ASSETS.props.ivoryTag.height}
                    alt=""
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-x-1.5 top-[31%] text-center font-mono text-[7.5px] sm:text-[8px] leading-tight uppercase tracking-wider text-[#0F2135]/85">
                    B.TECH &apos;26
                    <br />
                    AVAILABLE
                    <br />
                    NOW
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={calibrateTrueNorth}
                    title="Magnetic Brass Compass — tracks your cursor. Click to snap back to True North."
                    aria-label={`Live magnetic compass needle at ${headingText}. Click to calibrate North.`}
                    className="cursor-pointer group relative focus:outline-none"
                  >
                    <div
                      ref={compassRef}
                      className="relative w-24 sm:w-28 rotate-[-6deg] group-hover:rotate-0 transition-transform duration-300 drop-shadow-[0_18px_22px_rgba(10,23,38,0.48)]"
                    >
                      <Image
                        src={ASSETS.props.compassDial.src}
                        width={ASSETS.props.compassDial.width}
                        height={ASSETS.props.compassDial.height}
                        alt=""
                        className="w-full h-auto"
                        priority
                      />
                      <div ref={needleGroupRef} className="pointer-events-none absolute inset-0">
                        <MagneticCompassNeedle angleDeg={0} />
                      </div>
                    </div>
                  </button>

                  <span className="mt-1 rounded-[2px] bg-[#0F2135]/90 border border-[#B8924A]/60 px-2 py-0.5 font-mono text-[9px] text-[#FAF7F0] shadow-md tabular-nums">
                    {headingText}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

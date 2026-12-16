"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { ASSETS, COMPASS_QUADRANTS, type DisciplineKey } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import MagneticCompassNeedle from "./MagneticCompassNeedle";

export default function CompassSection() {
  const [selected, setSelected] = useState<Exclude<DisciplineKey, "all">>("ai-ml");
  const [hoverOffsetDeg, setHoverOffsetDeg] = useState(0);
  const dialBoxRef = useRef<HTMLDivElement>(null);

  const selectedIdx = COMPASS_QUADRANTS.findIndex((q) => q.id === selected);
  const activeQuadrant = COMPASS_QUADRANTS[selectedIdx] ?? COMPASS_QUADRANTS[0];

  const handleDialPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = dialBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5028;
    const cy = rect.top + rect.height * 0.6066;
    const pointerAngle = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180) / Math.PI;
    let delta = pointerAngle - activeQuadrant.angleDeg;
    delta = ((((delta + 180) % 360) + 360) % 360) - 180;
    // Slight realistic magnetic pull toward cursor (~22% deflection, capped at ±18°)
    const nudge = Math.max(-18, Math.min(18, delta * 0.22));
    setHoverOffsetDeg(nudge);
  };

  const selectDiscipline = (id: Exclude<DisciplineKey, "all">) => {
    setSelected(id);
    window.dispatchEvent(new CustomEvent("moth-flutter"));
  };

  const stepQuadrant = (dir: -1 | 1) => {
    const nextIdx = (selectedIdx + dir + COMPASS_QUADRANTS.length) % COMPASS_QUADRANTS.length;
    selectDiscipline(COMPASS_QUADRANTS[nextIdx].id);
  };

  const scrollToProofSection = (proof: string) => {
    const lower = proof.toLowerCase();
    const target = lower.includes("mrsac") || lower.includes("coursework") || lower.includes("problem")
      ? "explorer"
      : "expeditions";
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="compass" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 02"
          creativeTitle="THE COMPASS"
          conventionalLabel="TECHNICAL SKILLS & ENGINEERING DISCIPLINES"
          subtitle="Click N, E, S, or W directly on the brass compass bezel—or use the tabs below—to inspect each verified discipline without repetition."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Panel: Interactive Rotatable Brass Dial */}
          <div
            data-moth-perch="compass"
            className="lg:col-span-5 surface-ivory rounded-[3px] border border-[#0F2135]/18 p-6 sm:p-7 flex flex-col items-center"
            style={{ boxShadow: "var(--paper-shadow)" }}
          >
            <div className="w-full flex items-center justify-between font-mono text-[11px] text-[#0F2135]/60 border-b border-[#0F2135]/12 pb-2.5 mb-5">
              <span>NAV INSTRUMENT {"//"} STACK ROSE</span>
              <span className="text-[#C24D33] font-semibold">{activeQuadrant.bearing}</span>
            </div>

            {/* Compass Dial + Clickable Cardinal Rim Zones + Magnetic Spring Needle */}
            <div
              ref={dialBoxRef}
              onPointerMove={handleDialPointerMove}
              onPointerLeave={() => setHoverOffsetDeg(0)}
              className="relative w-56 sm:w-64 aspect-[541/760] flex items-center justify-center select-none"
            >
              <Image
                src={ASSETS.props.compassDial.src}
                width={ASSETS.props.compassDial.width}
                height={ASSETS.props.compassDial.height}
                alt="Interactive antique brass engineering compass dial"
                className="w-full h-auto drop-shadow-[0_14px_20px_rgba(10,23,38,0.34)]"
              />

              {/* Live Spring Needle (Overshoot curve when snapping bearings, light magnetic pull on hover) */}
              <MagneticCompassNeedle
                angleDeg={activeQuadrant.angleDeg + hoverOffsetDeg}
                transitionStyle={
                  hoverOffsetDeg !== 0
                    ? "transform 0.16s ease-out"
                    : "transform 0.62s cubic-bezier(0.34, 1.56, 0.64, 1)"
                }
              />

              {/* Direct Cardinal Hot-Zones on Brass Bezel */}
              <button
                type="button"
                onClick={() => selectDiscipline("ai-ml")}
                title="North (000°) — AI & Machine Learning"
                aria-label="Select AI and Machine Learning (North 000 degrees)"
                className={`cursor-pointer absolute top-[26%] left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold transition-all ${
                  selected === "ai-ml"
                    ? "bg-[#C24D33] text-[#FAF7F0] shadow-md scale-105"
                    : "bg-[#FAF7F0]/90 text-[#0F2135] border border-[#0F2135]/20 hover:bg-[#164478] hover:text-[#FAF7F0]"
                }`}
              >
                N · AI/ML
              </button>

              <button
                type="button"
                onClick={() => selectDiscipline("full-stack")}
                title="East (090°) — Full Stack & APIs"
                aria-label="Select Full Stack and APIs (East 090 degrees)"
                className={`cursor-pointer absolute top-[58%] -right-3 px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold transition-all ${
                  selected === "full-stack"
                    ? "bg-[#C24D33] text-[#FAF7F0] shadow-md scale-105"
                    : "bg-[#FAF7F0]/90 text-[#0F2135] border border-[#0F2135]/20 hover:bg-[#164478] hover:text-[#FAF7F0]"
                }`}
              >
                E · WEB
              </button>

              <button
                type="button"
                onClick={() => selectDiscipline("cloud-devops")}
                title="South (180°) — Cloud & DevOps"
                aria-label="Select Cloud and DevOps (South 180 degrees)"
                className={`cursor-pointer absolute bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold transition-all ${
                  selected === "cloud-devops"
                    ? "bg-[#C24D33] text-[#FAF7F0] shadow-md scale-105"
                    : "bg-[#FAF7F0]/90 text-[#0F2135] border border-[#0F2135]/20 hover:bg-[#164478] hover:text-[#FAF7F0]"
                }`}
              >
                S · CLOUD
              </button>

              <button
                type="button"
                onClick={() => selectDiscipline("core-cs")}
                title="West (270°) — Core CS"
                aria-label="Select Core Computer Science (West 270 degrees)"
                className={`cursor-pointer absolute top-[58%] -left-3 px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-bold transition-all ${
                  selected === "core-cs"
                    ? "bg-[#C24D33] text-[#FAF7F0] shadow-md scale-105"
                    : "bg-[#FAF7F0]/90 text-[#0F2135] border border-[#0F2135]/20 hover:bg-[#164478] hover:text-[#FAF7F0]"
                }`}
              >
                W · CORE
              </button>
            </div>

            {/* 4 Discipline Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Engineering Disciplines"
              className="mt-6 w-full grid grid-cols-2 gap-2"
            >
              {COMPASS_QUADRANTS.map((q) => {
                const isSelected = q.id === selected;
                return (
                  <button
                    key={q.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectDiscipline(q.id)}
                    className={`cursor-pointer text-left rounded-[2px] px-3 py-2 border transition-colors ${
                      isSelected
                        ? "bg-[#164478] text-[#FAF7F0] border-[#164478]"
                        : "bg-[#EFE8D6]/55 hover:bg-[#EFE8D6] text-[#0F2135] border-[#0F2135]/15"
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] tracking-wider ${
                        isSelected ? "text-[#E5D7BC]" : "text-[#C24D33]"
                      }`}
                    >
                      {q.bearing}
                    </div>
                    <div className="font-semibold text-xs leading-tight mt-0.5">
                      {q.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Focused Single Discipline Dossier Plate (Non-Repetitive) */}
          <div className="lg:col-span-7">
            <article
              key={activeQuadrant.id}
              role="tabpanel"
              aria-label={activeQuadrant.title}
              className="surface-cobalt text-[#FAF7F0] rounded-[3px] border border-[#B8924A]/65 p-6 sm:p-8"
              style={{ boxShadow: "var(--paper-shadow)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FAF7F0]/20">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#E5D7BC] font-semibold">
                  <Compass className="h-4 w-4 text-[#B8924A]" />
                  <span>{`ACTIVE BEARING // ${activeQuadrant.bearing}`}</span>
                </div>
                <span className="rounded-[2px] px-2.5 py-0.5 bg-[#C24D33] text-[#FAF7F0] font-mono text-[10px] uppercase tracking-wider font-semibold">
                  QUADRANT {selectedIdx + 1} OF {COMPASS_QUADRANTS.length}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF7F0] mt-4 leading-tight">
                {activeQuadrant.title}
              </h3>
              <p className="font-mono text-xs text-[#E5D7BC] mt-1">{activeQuadrant.subtitle}</p>

              <p className="mt-3 text-sm sm:text-base text-[#FAF7F0]/88 leading-relaxed">
                {activeQuadrant.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeQuadrant.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-[3px] bg-[#0A2547]/65 border border-[#FAF7F0]/18 px-3.5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold text-sm text-[#FAF7F0]">
                      <CheckCircle2 className="h-4 w-4 text-[#B8924A] shrink-0" />
                      {skill.name}
                    </span>

                    <button
                      type="button"
                      onClick={() => scrollToProofSection(skill.proof)}
                      className="cursor-pointer self-start sm:self-auto rounded-[2px] bg-[#FAF7F0]/12 hover:bg-[#FAF7F0]/22 border border-[#FAF7F0]/20 px-2.5 py-1 font-mono text-[10px] text-[#E5D7BC] transition-colors"
                    >
                      Proof: {skill.proof}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Footer Stepper Controls */}
              <div className="mt-6 pt-4 border-t border-[#FAF7F0]/20 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => stepQuadrant(-1)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-[2px] border border-[#FAF7F0]/28 bg-[#FAF7F0]/10 hover:bg-[#FAF7F0]/20 px-3 py-1.5 font-mono text-xs text-[#FAF7F0] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Bearing
                </button>

                <button
                  type="button"
                  onClick={() => stepQuadrant(1)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-[2px] bg-[#FAF7F0] hover:bg-[#EFE8D6] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0F2135] transition-colors"
                >
                  Next Bearing
                  <ArrowRight className="h-3.5 w-3.5 text-[#C24D33]" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

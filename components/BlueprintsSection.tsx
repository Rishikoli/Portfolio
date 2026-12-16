"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Code2, GitBranch, Layers } from "lucide-react";
import { EXPEDITIONS, type ExpeditionId } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const BlueprintModel3D = dynamic(() => import("./BlueprintModel3D"), {
  ssr: false,
  loading: () => (
    <div className="rounded-[3px] bg-[#081C36]/75 border border-[#FAF7F0]/22 h-[268px] flex items-center justify-center font-mono text-xs text-[#FAF7F0]/60">
      Loading 3D Architecture Stack...
    </div>
  ),
});

export default function BlueprintsSection() {
  const [activeId, setActiveId] = useState<ExpeditionId>("nexus");
  const [selectedStageIdx, setSelectedStageIdx] = useState(-1);
  const [exploded3D, setExploded3D] = useState(true);

  useEffect(() => {
    const preload = () => {
      void import("./BlueprintModel3D");
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(preload, 350);
    return () => globalThis.clearTimeout(timer);
  }, []);

  const project = EXPEDITIONS.find((p) => p.id === activeId) ?? EXPEDITIONS[0];
  const activeStage =
    (selectedStageIdx >= 0 ? project.stages[selectedStageIdx] : project.stages[0]) ??
    project.stages[0];

  const handleSelectProject = (id: ExpeditionId) => {
    setActiveId(id);
    setSelectedStageIdx(-1);
  };

  const stageXs = [50, 150, 250, 350];
  const activeCx = selectedStageIdx >= 0 ? (stageXs[selectedStageIdx] ?? 50) : 350;

  return (
    <section id="blueprints" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 04"
          creativeTitle="TECHNICAL BLUEPRINTS"
          conventionalLabel="SYSTEM ARCHITECTURE & ENGINEERING DECISIONS"
          subtitle="Interactive drafting plates detailing stage boundaries, live signal routing, and architectural tradeoffs behind each build."
        />

        {/* Cobalt Drafting Board Frame */}
        <div
          data-moth-perch="blueprints"
          className="surface-cobalt text-[#FAF7F0] rounded-[4px] border border-[#FAF7F0]/28 p-5 sm:p-8 lg:p-10"
          style={{ boxShadow: "var(--paper-shadow)" }}
        >
          {/* Drafting Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#FAF7F0]/22">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select blueprint plate">
              {EXPEDITIONS.map((p) => {
                const isSelected = p.id === activeId;
                return (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectProject(p.id)}
                    className={`cursor-pointer rounded-[2px] px-3.5 py-2 font-mono text-xs border transition-colors ${
                      isSelected
                        ? "bg-[#FAF7F0] text-[#0F2135] font-semibold border-[#FAF7F0]"
                        : "bg-[#0F2135]/40 text-[#FAF7F0]/88 border-[#FAF7F0]/25 hover:bg-[#FAF7F0]/12"
                    }`}
                  >
                    {`${p.code} // ${p.title}`}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setExploded3D((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-[2px] px-3.5 py-2 font-mono text-xs border transition-colors self-start ${
                exploded3D
                  ? "bg-[#C24D33] text-[#FAF7F0] border-[#C24D33] font-semibold"
                  : "bg-transparent text-[#FAF7F0] border-[#FAF7F0]/35 hover:bg-[#FAF7F0]/10"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{exploded3D ? "3D Stack: Exploded" : "3D Stack: Collapsed"}</span>
            </button>
          </div>

          {/* Interactive Blueprint Flow Schematic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-5">
              {/* Interactive 3D Exploded Engineering Stack */}
              <BlueprintModel3D
                projectId={activeId}
                stages={project.stages}
                selectedIdx={selectedStageIdx}
                exploded={exploded3D}
                onSelectStage={setSelectedStageIdx}
              />
              {/* Clickable 4-Stage Topology Line with Traveling Signal Packets */}
              <div className="rounded-[3px] bg-[#0A2547]/65 border border-[#FAF7F0]/22 p-4 sm:p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#E5D7BC] mb-4">
                  <span>SYSTEM DATAFLOW TOPOLOGY {"//"} CLICK ANY NODE</span>
                  <span>{project.code}</span>
                </div>

                {/* SVG Animated Signal Flow Conduit Track (Desktop) */}
                <svg
                  viewBox="0 0 400 34"
                  aria-hidden="true"
                  className="hidden sm:block w-full h-8 mb-1"
                >
                  {/* Base conduit */}
                  <line
                    x1="50"
                    y1="17"
                    x2="350"
                    y2="17"
                    stroke="rgba(250,247,240,0.22)"
                    strokeWidth="2.5"
                  />
                  {/* Highlighted active pipeline segment from Stage 01 to selected stage */}
                  <line
                    x1="50"
                    y1="17"
                    x2={activeCx}
                    y2="17"
                    stroke="#B8924A"
                    strokeWidth="2.5"
                    style={{ transition: "all 0.35s ease" }}
                  />
                  {/* Dashed animated blueprint signal line */}
                  <line
                    x1="50"
                    y1="17"
                    x2="350"
                    y2="17"
                    stroke="#FAF7F0"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    opacity="0.7"
                    className="blueprint-pulse"
                  />

                  {/* Traveling Signal Packet 1 (Rust Payload) */}
                  <circle r="3.8" fill="#C24D33" stroke="#FAF7F0" strokeWidth="1">
                    <animateMotion
                      dur="3.1s"
                      repeatCount="indefinite"
                      path="M 50 17 L 350 17"
                    />
                  </circle>

                  {/* Traveling Signal Packet 2 (Staggered Brass Packet) */}
                  <circle r="2.8" fill="#E5D7BC" opacity="0.9">
                    <animateMotion
                      dur="3.1s"
                      begin="1.55s"
                      repeatCount="indefinite"
                      path="M 50 17 L 350 17"
                    />
                  </circle>

                  {/* Stage Station Nodes */}
                  {stageXs.map((cx, i) => {
                    const isCurrent = i === selectedStageIdx;
                    return (
                      <g key={cx}>
                        {isCurrent && (
                          <circle
                            cx={cx}
                            cy="17"
                            r="11"
                            fill="none"
                            stroke="#C24D33"
                            strokeWidth="1.2"
                            opacity="0.75"
                          >
                            <animate
                              attributeName="r"
                              values="7;13;7"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="opacity"
                              values="0.85;0.15;0.85"
                              dur="2s"
                              repeatCount="indefinite"
                            />
                          </circle>
                        )}
                        <circle
                          cx={cx}
                          cy="17"
                          r={isCurrent ? 6 : 4}
                          fill={isCurrent ? "#C24D33" : i <= selectedStageIdx ? "#B8924A" : "#FAF7F0"}
                          stroke="#0F2135"
                          strokeWidth="1.2"
                        />
                      </g>
                    );
                  })}
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  {project.stages.map((stage, idx) => {
                    const selected = idx === selectedStageIdx;
                    return (
                      <button
                        key={stage.id}
                        onClick={() =>
                          setSelectedStageIdx((prev) => (prev === idx ? -1 : idx))
                        }
                        className={`cursor-pointer text-left rounded-[2px] p-3 border transition-all ${
                          selected
                            ? "bg-[#FAF7F0] text-[#0F2135] border-[#B8924A] shadow-md"
                            : "bg-[#164478]/85 text-[#FAF7F0] border-[#FAF7F0]/25 hover:border-[#E5D7BC]"
                        }`}
                      >
                        <div
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            selected ? "text-[#C24D33] font-semibold" : "text-[#E5D7BC]"
                          }`}
                        >
                          {stage.label}
                        </div>
                        <div className="font-semibold text-xs sm:text-sm mt-1 leading-tight">
                          {stage.role}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Specification Readout */}
                <div className="mt-4 rounded-[2px] bg-[#0F2135]/75 border border-[#FAF7F0]/20 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-semibold text-[#E5D7BC]">
                      {`${activeStage.label} // ${activeStage.role}`}
                    </span>
                    <span className="font-mono text-[10px] text-[#FAF7F0]/60 uppercase">
                      SELECTED STAGE
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF7F0]/92 leading-relaxed">
                    {activeStage.detail}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-[#FAF7F0]/18 text-xs font-mono text-[#EFE8D6]">
                    <span className="text-[#E5D7BC] font-semibold">Vellum Note: </span>
                    {activeStage.decisionNote}
                  </div>
                </div>
              </div>

              {/* Architectural Tradeoff Vellum Slip (Always Visible) */}
              <div
                className="surface-parchment text-[#0F2135] rounded-[3px] border border-[#0F2135]/25 p-5"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#C24D33] font-semibold pb-2 mb-3 border-b border-[#0F2135]/14">
                  <GitBranch className="h-3.5 w-3.5" />
                  Architectural Decision &amp; Tradeoff Sheet
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.tradeoffs.map((item, idx) => (
                    <div key={idx} className="rounded-[2px] bg-[#FAF7F0]/80 border border-[#0F2135]/12 p-3.5">
                      <div className="font-semibold text-xs sm:text-sm text-[#164478]">
                        {item.decision}
                      </div>
                      <p className="mt-1.5 text-xs text-[#0F2135]/80 leading-relaxed">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Plate: Implementation Blueprint Snippet */}
            <div className="lg:col-span-5 rounded-[3px] bg-[#0F2135] border border-[#FAF7F0]/22 overflow-hidden shadow-lg">
              <div className="flex items-center justify-between px-4 py-3 bg-[#091625] border-b border-[#FAF7F0]/15">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E5D7BC]">
                  <Code2 className="h-3.5 w-3.5" />
                  {project.codeSnippet.filename}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FAF7F0]/60">
                  Pattern Sketch
                </span>
              </div>
              <pre className="p-4 sm:p-5 text-xs font-mono leading-relaxed overflow-x-auto text-[#FAF7F0]/92">
                <code>{project.codeSnippet.code}</code>
              </pre>
              <div className="px-4 py-3 bg-[#091625]/70 border-t border-[#FAF7F0]/12 font-mono text-[11px] text-[#E5D7BC]/90">
                Stack: {project.stack.join(" · ")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

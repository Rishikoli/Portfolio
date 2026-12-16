"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, FolderOpen } from "lucide-react";
import {
  ASSETS,
  EXPEDITIONS,
  type DisciplineKey,
  type ExpeditionProject,
} from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

interface ExpeditionsSectionProps {
  onOpenDossier: (project: ExpeditionProject) => void;
}

const FILTER_TABS: { id: DisciplineKey; label: string }[] = [
  { id: "all", label: "All Expeditions" },
  { id: "cloud-devops", label: "Distributed & ML Inference" },
  { id: "full-stack", label: "Full Stack & FastAPI" },
  { id: "ai-ml", label: "Human-Centered AI" },
];

export default function ExpeditionsSection({ onOpenDossier }: ExpeditionsSectionProps) {
  const [filter, setFilter] = useState<DisciplineKey>("all");

  const visibleProjects =
    filter === "all" ? EXPEDITIONS : EXPEDITIONS.filter((p) => p.discipline === filter);

  return (
    <section id="expeditions" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-2">
          <SectionHeading
            code="SECTION 03"
            creativeTitle="EXPEDITIONS"
            conventionalLabel="SELECTED ENGINEERING PROJECTS"
            subtitle="Open any manila expedition folder to inspect full problem statements, system architecture diagrams, engineering challenges, and repository code."
          />

          {/* Folder Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering area"
            className="flex flex-wrap gap-1.5 mb-8 lg:mb-10"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-[2px] px-3 py-1.5 font-mono text-xs border transition-colors ${
                    active
                      ? "bg-[#E5D7BC] text-[#0F2135] font-semibold border-[#FAF7F0] shadow-sm"
                      : "bg-[#0F2135]/50 text-[#FAF7F0]/85 border-[#FAF7F0]/20 hover:bg-[#0F2135]/75"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Manila Project Folder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {visibleProjects.map((project, index) => (
            <article key={project.id} className="group relative flex flex-col pt-7">
              {/* Protruding Rust Paperclip positioned in empty gap between status stamp and category */}
              {index % 2 === 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 left-[184px] w-6 z-20 rotate-[8deg] drop-shadow-md"
                >
                  <Image
                    src={ASSETS.props.rustClip.src}
                    width={ASSETS.props.rustClip.width}
                    height={ASSETS.props.rustClip.height}
                    alt=""
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Protruding Top Manila Folder Tab */}
              <div className="flex items-end px-1">
                <div className="surface-manila inline-flex items-center gap-2 rounded-t-[4px] border border-b-0 border-[#0F2135]/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0F2135]">
                  <span>{project.code}</span>
                  <span className="text-[#0F2135]/40">·</span>
                  <span className="text-[#164478]">{project.year}</span>
                </div>
              </div>

              {/* Manila Folder Body */}
              <div
                data-moth-perch={index === 0 ? "expeditions" : undefined}
                className="surface-manila tactile-lift flex-1 flex flex-col rounded-b-[4px] rounded-tr-[4px] border border-[#0F2135]/22 p-5 sm:p-6"
                style={{ boxShadow: "var(--paper-shadow)" }}
              >
                {/* Honest Maturity Status Stamp */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="rounded-[2px] border-2 border-[#C24D33]/80 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-[#C24D33] uppercase">
                    STATUS: {project.status}
                  </span>
                  <span className="font-mono text-[10px] text-[#0F2135]/60">
                    {project.subtitle.split(" ").slice(0, 2).join(" ")}
                  </span>
                </div>

                <h3 className="font-serif text-3xl text-[#0F2135] leading-tight">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#164478] font-medium mt-1">
                  {project.subtitle}
                </p>

                {/* Tucked Blueprint Architectural Preview Slip inside the Folder */}
                <div className="mt-4 surface-cobalt rounded-[2px] p-3 border border-[#0F2135]/20 text-[#FAF7F0]">
                  <div className="flex items-center justify-between font-mono text-[9px] text-[#E5D7BC] uppercase tracking-wider mb-2">
                    <span>ARCH PLATE // {project.stages.length} STAGES</span>
                    <span>SCHEMATIC</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {project.stages.map((stage, idx) => (
                      <div
                        key={stage.id}
                        className="rounded-[2px] bg-[#FAF7F0]/10 border border-[#FAF7F0]/22 px-1 py-1.5 text-center"
                      >
                        <div className="font-mono text-[8px] text-[#E5D7BC]">0{idx + 1}</div>
                        <div className="text-[10px] font-semibold leading-tight truncate mt-0.5">
                          {stage.shortName}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#0F2135]/84 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Stack Tags */}
                <div className="mt-4 pt-3 border-t border-[#0F2135]/14 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] px-2 py-0.5 bg-[#FAF7F0] border border-[#0F2135]/15 font-mono text-[10px] text-[#0F2135]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Folder Actions */}
                <div className="mt-5 flex items-center gap-2">
                  <button
                    onClick={() => onOpenDossier(project)}
                    className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-[3px] px-4 py-2.5 bg-[#164478] hover:bg-[#10325B] text-[#FAF7F0] text-xs font-semibold tracking-wide transition-colors"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>Open Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} GitHub repositories`}
                    className="inline-flex items-center justify-center gap-1 rounded-[3px] px-3 py-2.5 bg-[#FAF7F0] hover:bg-[#EFE8D6] border border-[#0F2135]/20 text-[#0F2135] text-xs font-mono font-medium transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

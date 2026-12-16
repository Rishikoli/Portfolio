"use client";

import { useEffect } from "react";
import { Check, Code2, ExternalLink, Layers, ShieldAlert, X } from "lucide-react";
import type { ExpeditionProject } from "@/data/portfolio";

interface ExpeditionDossierModalProps {
  project: ExpeditionProject | null;
  onClose: () => void;
}

export default function ExpeditionDossierModal({
  project,
  onClose,
}: ExpeditionDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F2135]/72 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Expedition Dossier`}
      onClick={onClose}
    >
      <div
        className="surface-manila w-full max-w-5xl max-h-[90vh] flex flex-col rounded-[4px] border-2 border-[#0F2135]/35 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Manila Folder Header Bar */}
        <div className="surface-ivory flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#0F2135]/18">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-[2px] px-2.5 py-1 bg-[#164478] text-[#FAF7F0] font-mono text-xs font-semibold">
              {`${project.code} // ${project.year}`}
            </span>
            <span className="rounded-[2px] border border-[#C24D33] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#C24D33] uppercase">
              {project.status}
            </span>
            <span className="font-mono text-xs text-[#0F2135]/65 hidden sm:inline">
              {project.statusNote}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close expedition dossier"
            className="cursor-pointer rounded-full p-2 border border-[#0F2135]/20 hover:bg-[#EFE8D6] text-[#0F2135] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Twin-Page Open Folder Body */}
        <div className="overflow-y-auto p-4 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Page: Problem Statement, Engineering Challenges, Verified Outcomes */}
          <div className="lg:col-span-6 surface-ivory rounded-[3px] border border-[#0F2135]/16 p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0F2135] leading-tight">
                {project.title}
              </h2>
              <p className="font-mono text-xs text-[#164478] font-medium mt-1">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm text-[#0F2135]/85 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="rounded-[2px] bg-[#EFE8D6]/70 border border-[#0F2135]/14 p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#C24D33] font-semibold mb-1.5">
                Problem Statement
              </div>
              <p className="text-sm text-[#0F2135]/85 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#0F2135]/65 font-semibold mb-2.5">
                <ShieldAlert className="h-3.5 w-3.5 text-[#C24D33]" />
                Engineering Challenges & Tradeoffs
              </div>
              <ul className="space-y-2 text-sm text-[#0F2135]/85">
                {project.engineeringChallenges.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#164478] shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#0F2135]/65 font-semibold mb-2">
                Verified Build Highlights
              </div>
              <ul className="space-y-1.5 text-sm text-[#0F2135]/85">
                {project.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#2B4D48] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Page: System Architecture Plate, Stack, Code Blueprint, Repo Action */}
          <div className="lg:col-span-6 space-y-5">
            <div className="surface-cobalt text-[#FAF7F0] rounded-[3px] border border-[#0F2135]/25 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#FAF7F0]/20">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#E5D7BC]">
                  <Layers className="h-3.5 w-3.5" />
                  Architecture Pipeline
                </span>
                <span className="font-mono text-[10px] text-[#FAF7F0]/75">
                  {project.stages.length} Stages
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#FAF7F0]/88 leading-relaxed mb-4">
                {project.architectureSummary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.stages.map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-[2px] bg-[#FAF7F0]/10 border border-[#FAF7F0]/22 p-3"
                  >
                    <div className="font-mono text-[10px] text-[#E5D7BC] uppercase">
                      {stage.label}
                    </div>
                    <div className="font-semibold text-sm text-[#FAF7F0] mt-0.5">
                      {stage.role}
                    </div>
                    <p className="text-xs text-[#FAF7F0]/80 mt-1 leading-snug">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Blueprint Card */}
            <div className="rounded-[3px] bg-[#0F2135] text-[#FAF7F0] border border-[#0F2135] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A1828] border-b border-[#FAF7F0]/12">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E5D7BC]">
                  <Code2 className="h-3.5 w-3.5" />
                  {project.codeSnippet.filename}
                </span>
                <span className="font-mono text-[10px] uppercase text-[#FAF7F0]/60">
                  {project.codeSnippet.language}
                </span>
              </div>
              <pre className="p-4 text-[11px] sm:text-xs font-mono leading-relaxed overflow-x-auto text-[#EFE8D6]">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>

            {/* Technology Stack + Honest Demo / GitHub Bar */}
            <div className="surface-ivory rounded-[3px] border border-[#0F2135]/16 p-4 sm:p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#0F2135]/60 mb-2">
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-[2px] px-2.5 py-1 bg-[#EFE8D6] border border-[#0F2135]/14 font-mono text-xs text-[#0F2135]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#0F2135]/14">
                <span className="font-mono text-[11px] text-[#0F2135]/70">
                  {project.demoNote}
                </span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[3px] px-4 py-2 bg-[#C24D33] hover:bg-[#AD4129] text-[#FAF7F0] text-xs font-semibold transition-colors"
                >
                  <span>View GitHub Repositories</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Compass, FileText, FolderOpen, Mail, Search, X } from "lucide-react";
import { EXPEDITIONS, PROFILE, type ExpeditionProject } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenDossier: (project: ExpeditionProject) => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onOpenDossier,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    {
      label: "Go to The Explorer (Bio & MRSAC)",
      group: "Sections",
      icon: Compass,
      run: () => {
        document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Go to The Compass (Skills & Stack)",
      group: "Sections",
      icon: Compass,
      run: () => {
        document.getElementById("compass")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Go to Expeditions (Projects)",
      group: "Sections",
      icon: FolderOpen,
      run: () => {
        document.getElementById("expeditions")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Go to Technical Blueprints",
      group: "Sections",
      icon: Compass,
      run: () => {
        document.getElementById("blueprints")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Interview the Portfolio (Ask Notes)",
      group: "Sections",
      icon: Search,
      run: () => {
        document.getElementById("interview")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Go to Correspondence (Contact)",
      group: "Sections",
      icon: Mail,
      run: () => {
        document.getElementById("correspondence")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      label: "Preview & Download Resume PDF",
      group: "Credentials",
      icon: FileText,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    ...EXPEDITIONS.map((project) => ({
      label: `Open Dossier: ${project.code} — ${project.title}`,
      group: "Projects",
      icon: FolderOpen,
      run: () => {
        onClose();
        onOpenDossier(project);
      },
    })),
    {
      label: `Email ${PROFILE.email}`,
      group: "Links",
      icon: Mail,
      run: () => {
        window.open(`mailto:${PROFILE.email}`, "_self");
        onClose();
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q))
    : actions;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-[#0F2135]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Workbench Quick Index"
      onClick={onClose}
    >
      <div
        className="surface-ivory w-full max-w-xl rounded-[4px] border-2 border-[#0F2135]/30 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#0F2135]/15 bg-[#EFE8D6]/55">
          <Search className="h-4 w-4 text-[#C24D33]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Expeditions, Blueprints, Resume, or Projects..."
            className="flex-1 bg-transparent text-sm text-[#0F2135] placeholder:text-[#0F2135]/50 focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close workbench quick index"
            className="cursor-pointer rounded p-1 text-[#0F2135]/70 hover:text-[#0F2135]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-[#0F2135]/60">
              No matching workbench records for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.run}
                  className="cursor-pointer w-full flex items-center justify-between gap-3 rounded-[3px] px-3 py-2.5 text-left hover:bg-[#EFE8D6] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F2135]">
                    <Icon className="h-4 w-4 text-[#164478]" />
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F2135]/55">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Command, Compass, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FolderTabNavProps {
  onOpenResume: () => void;
  onOpenPalette: () => void;
}

const NAV_TABS = [
  { id: "explorer", label: "Explorer" },
  { id: "compass", label: "Compass" },
  { id: "expeditions", label: "Expeditions" },
  { id: "blueprints", label: "Blueprints" },
  { id: "interview", label: "Ask Notes" },
  { id: "credentials", label: "Credentials" },
  { id: "correspondence", label: "Contact" },
];

export default function FolderTabNav({
  onOpenResume,
  onOpenPalette,
}: FolderTabNavProps) {
  const [activeId, setActiveId] = useState("explorer");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Walnut Desk Trim Edge along top of workspace */}
      <div className="surface-walnut border-b border-[#0F2135]/40 shadow-[0_8px_24px_rgba(10,23,38,0.34)]">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          {/* Identity Tab */}
          <a
            href="#top"
            className="flex items-center gap-2.5 px-2.5 py-1 rounded bg-[#FAF7F0] text-[#0F2135] shadow-sm border border-[#0F2135]/15 shrink-0"
          >
            <Compass className="h-4 w-4 text-[#C24D33]" />
            <span className="font-condensed text-base sm:text-lg font-bold tracking-wide leading-none">
              {`${PROFILE.initials} // BLUEPRINT`}
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-[#164478] border-l border-[#0F2135]/20 pl-2">
              SWE &apos;26
            </span>
          </a>

          {/* Desktop Folder Divider Index Tabs */}
          <nav aria-label="Workbench Sections" className="hidden lg:flex items-center gap-0.5">
            {NAV_TABS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => jumpTo(item.id)}
                  className={`cursor-pointer px-2.5 py-1.5 rounded-t text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "bg-[#FAF7F0] text-[#0F2135] font-semibold shadow-sm"
                      : "text-[#FAF7F0]/88 hover:bg-[#FAF7F0]/15 hover:text-[#FAF7F0]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Always-accessible Recruiter Controls: Projects shortcut, Resume PDF, Palette */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => jumpTo("interview")}
              className="hidden sm:inline-flex lg:hidden cursor-pointer items-center rounded px-2.5 py-1.5 bg-[#FAF7F0]/14 text-[#FAF7F0] text-xs font-medium hover:bg-[#FAF7F0]/22"
            >
              Ask Notes
            </button>

            <button
              onClick={onOpenResume}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded px-3 py-1.5 bg-[#C24D33] hover:bg-[#AD4129] text-[#FAF7F0] text-xs font-semibold shadow-sm transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            <button
              onClick={onOpenPalette}
              title="Open Quick Index (Ctrl/Cmd + K)"
              aria-label="Open quick navigation palette"
              className="hidden sm:inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1.5 bg-[#FAF7F0]/12 hover:bg-[#FAF7F0]/20 text-[#FAF7F0] border border-[#FAF7F0]/20 font-mono text-[11px]"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close section menu" : "Open section menu"}
              className="lg:hidden cursor-pointer inline-flex items-center justify-center rounded p-1.5 bg-[#FAF7F0]/12 text-[#FAF7F0] border border-[#FAF7F0]/20"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Scrapbook Quick Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Workbench Navigation"
            className="lg:hidden bg-[#FAF7F0] border-t border-[#0F2135]/15 px-3 py-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shadow-lg"
          >
            {NAV_TABS.map((item) => (
              <button
                key={item.id}
                onClick={() => jumpTo(item.id)}
                className={`cursor-pointer text-left rounded px-3 py-2 text-xs font-medium border ${
                  activeId === item.id
                    ? "bg-[#164478] text-[#FAF7F0] border-[#164478]"
                    : "bg-[#EFE8D6]/60 text-[#0F2135] border-[#0F2135]/12"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

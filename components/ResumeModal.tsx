"use client";

import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F2135]/72 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Rishikesh Koli Resume PDF Preview"
      onClick={onClose}
    >
      <div
        className="surface-ivory w-full max-w-4xl h-[86vh] flex flex-col rounded-[4px] border-2 border-[#0F2135]/30 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#0F2135]/15 bg-[#EFE8D6]/60">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#C24D33] font-semibold">
              CREDENTIALS // RESUME PDF
            </div>
            <h3 className="font-serif text-2xl text-[#0F2135]">
              {PROFILE.name} — Curriculum Vitae
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#0F2135]/20 bg-[#FAF7F0] hover:bg-[#EFE8D6] px-3.5 py-1.5 font-mono text-xs text-[#0F2135]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Tab
            </a>
            <a
              href={PROFILE.resumePath}
              download="Rishikesh_Koli_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-[3px] px-4 py-1.5 bg-[#C24D33] hover:bg-[#AD4129] text-[#FAF7F0] text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
            <button
              onClick={onClose}
              aria-label="Close resume modal"
              className="cursor-pointer rounded-full border border-[#0F2135]/20 bg-[#FAF7F0] hover:bg-[#EFE8D6] p-2 text-[#0F2135]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#0F2135]/10">
          <iframe
            src={PROFILE.resumePath}
            title="Rishikesh Koli Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

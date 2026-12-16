"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { ExpeditionProject } from "@/data/portfolio";
import WorkbenchBackdrop from "./WorkbenchBackdrop";
import DeskOrigamiCritters from "./DeskOrigamiCritters";
import FolderTabNav from "./FolderTabNav";
import HeroWorkbench from "./HeroWorkbench";
import ExplorerSection from "./ExplorerSection";
import CompassSection from "./CompassSection";
import ExpeditionsSection from "./ExpeditionsSection";
import BlueprintsSection from "./BlueprintsSection";
import PortfolioInterviewSection from "./PortfolioInterviewSection";
import CredentialsSection from "./CredentialsSection";
import CorrespondenceSection from "./CorrespondenceSection";
import Footer from "./Footer";
import ExpeditionDossierModal from "./ExpeditionDossierModal";
import ResumeModal from "./ResumeModal";
import CommandPalette from "./CommandPalette";

export default function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedDossier, setSelectedDossier] = useState<ExpeditionProject | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const sections = Array.from(mainEl.querySelectorAll<HTMLElement>(":scope > section"));
    sections.forEach((sec) => {
      sec.style.scrollMarginTop = "64px";
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const revealTargets = sections.slice(1);
    const pending = new Set<HTMLElement>();

    revealTargets.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        gsap.set(sec, { y: 32, opacity: 0 });
        pending.add(sec);
      }
    });

    if (pending.size === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          obs.unobserve(el);
          pending.delete(el);
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          });
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );

    pending.forEach((sec) => obs.observe(sec));

    return () => {
      obs.disconnect();
      gsap.killTweensOf(revealTargets);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <WorkbenchBackdrop />
      <DeskOrigamiCritters />

      <div className="relative z-10">
        <FolderTabNav
          onOpenResume={() => setResumeOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main ref={mainRef}>
          <HeroWorkbench onOpenResume={() => setResumeOpen(true)} />
          <ExplorerSection />
          <CompassSection />
          <ExpeditionsSection onOpenDossier={setSelectedDossier} />
          <BlueprintsSection />
          <PortfolioInterviewSection onOpenDossier={setSelectedDossier} />
          <CredentialsSection onOpenResume={() => setResumeOpen(true)} />
          <CorrespondenceSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer />
      </div>

      <ExpeditionDossierModal
        project={selectedDossier}
        onClose={() => setSelectedDossier(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenDossier={setSelectedDossier}
      />
    </div>
  );
}

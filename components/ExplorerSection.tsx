"use client";

import Image from "next/image";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { ASSETS, EDUCATION, EXPERIENCE, PROFILE } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { SelfDrawUnderline } from "./SelfDrawAnnotation";

export default function ExplorerSection() {
  const intern = EXPERIENCE[0];

  return (
    <section id="explorer" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 01"
          creativeTitle="THE EXPLORER"
          conventionalLabel="BACKGROUND, EDUCATION & EXPERIENCE"
          subtitle="B.Tech Computer Science graduate combining hands-on systems engineering, full-stack web backends, and applied ML workflows."
        />

        {/* Overlapping Two-Document Desk Spread */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-stretch">
          {/* Left Document: Primary Bio + Education Sheet (Ivory Cotton) */}
          <article
            data-moth-perch="explorer"
            className="lg:col-span-7 surface-ivory paper-curl tactile-lift relative rounded-[3px] border border-[#0F2135]/18 p-6 sm:p-9 lg:z-10"
            style={{ boxShadow: "var(--paper-shadow)" }}
          >
            {/* Top-margin cobalt paperclip positioned between brief label and location */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-10 right-44 w-7 rotate-[6deg] drop-shadow-md"
            >
              <Image
                src={ASSETS.props.cobaltClip.src}
                width={ASSETS.props.cobaltClip.width}
                height={ASSETS.props.cobaltClip.height}
                alt=""
                className="w-full h-auto"
              />
            </div>

            <div className="flex items-center justify-between gap-2 border-b border-[#0F2135]/15 pb-3 mb-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#164478] font-semibold">
                DOSSIER SHEET A // ENGINEER BRIEF
              </span>
              <span className="font-mono text-[11px] text-[#0F2135]/55 inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#C24D33]" />
                {PROFILE.location}
              </span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl text-[#0F2135] leading-[1.15]">
              Engineering clear, dependable software behind{" "}
              <span className="inline-block italic text-[#164478]">
                complex AI &amp; distributed systems.
                <SelfDrawUnderline color="#C24D33" className="mt-0.5" />
              </span>
            </h3>

            <p className="mt-4 text-sm sm:text-base text-[#0F2135]/80 leading-relaxed">
              From event-driven Apache Kafka orchestration and OpenVINO INT8 inference to async FastAPI endpoints and React interfaces, my focus is turning ambitious ideas into maintainable software backed by solid engineering fundamentals.
            </p>

            {/* Education Block */}
            <div className="mt-7 rounded-[3px] bg-[#EFE8D6]/65 border border-[#0F2135]/14 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#C24D33]">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </span>
                <span className="font-mono text-xs font-medium text-[#164478]">
                  {EDUCATION.graduated}
                </span>
              </div>

              <h4 className="font-serif text-xl sm:text-2xl text-[#0F2135]">
                {EDUCATION.degree}
              </h4>
              <p className="text-sm font-medium text-[#0F2135]/78 mt-0.5">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>

              <div className="mt-4 pt-3 border-t border-[#0F2135]/12">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#0F2135]/55 mb-2">
                  Relevant Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-[2px] px-2.5 py-1 bg-[#FAF7F0] border border-[#0F2135]/14 font-mono text-[11px] text-[#0F2135]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Right Document: Experience Ledger (Warm Parchment overlapping slightly on lg+) */}
          <aside
            className="lg:col-span-5 surface-parchment tactile-lift relative rounded-[3px] border border-[#0F2135]/18 p-6 sm:p-8 lg:-ml-4 lg:mt-6 lg:rotate-[0.8deg] lg:hover:rotate-0 transition-transform"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            {/* Corner Masking Tape */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-3.5 left-10 w-24 rotate-[-4deg]"
            >
              <Image
                src={ASSETS.props.maskingTape.src}
                width={ASSETS.props.maskingTape.width}
                height={ASSETS.props.maskingTape.height}
                alt=""
                className="w-full h-auto"
              />
            </div>

            <div className="flex items-center justify-between gap-2 border-b border-[#0F2135]/15 pb-3 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#C24D33] font-semibold">
                <Briefcase className="h-3.5 w-3.5" />
                FIELD LOG // EXPERIENCE
              </span>
              <span className="font-mono text-[11px] text-[#0F2135]/70">
                {intern.period}
              </span>
            </div>

            <div className="rounded-[2px] inline-block px-2.5 py-0.5 bg-[#164478] text-[#FAF7F0] font-mono text-[10px] tracking-wider uppercase mb-3">
              {intern.mentor}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-[#0F2135] leading-snug">
              {intern.role}
            </h3>
            <p className="text-sm font-semibold text-[#164478] mt-1">
              {intern.org}
            </p>
            <p className="font-mono text-[11px] text-[#0F2135]/60 mt-0.5">
              {intern.location}
            </p>

            <ul className="mt-5 space-y-3 text-sm text-[#0F2135]/85 leading-relaxed">
              {intern.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C24D33] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-[#0F2135]/15 flex items-center justify-between text-[11px] font-mono text-[#0F2135]/70">
              <span>STATUS: AVAILABLE IMMEDIATELY · FULL-TIME SWE</span>
              <span className="text-[#164478] font-semibold">VERIFIED LOG</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

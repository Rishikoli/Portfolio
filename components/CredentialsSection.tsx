"use client";

import Image from "next/image";
import { Award, BadgeCheck, Download, ExternalLink, FileText } from "lucide-react";
import { ACHIEVEMENTS, ASSETS, CERTIFICATIONS, PROFILE } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { SelfDrawSurveyCircle } from "./SelfDrawAnnotation";

interface CredentialsSectionProps {
  onOpenResume: () => void;
}

export default function CredentialsSection({ onOpenResume }: CredentialsSectionProps) {
  return (
    <section id="credentials" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 06"
          creativeTitle="CREDENTIALS"
          conventionalLabel="RESUME, HONORS & CERTIFICATIONS"
          subtitle="Direct access to my complete curriculum vitae alongside hackathon awards and verified technical training."
        />

        {/* Open Manila Pocket Layout */}
        <div
          data-moth-perch="credentials"
          className="surface-manila relative rounded-[4px] border border-[#0F2135]/24 p-5 sm:p-8 lg:p-10"
          style={{ boxShadow: "var(--paper-shadow)" }}
        >
          {/* Top corner specimen tag on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -top-8 right-10 w-16 rotate-[5deg] drop-shadow-md"
          >
            <Image
              src={ASSETS.props.ivoryTag.src}
              width={ASSETS.props.ivoryTag.width}
              height={ASSETS.props.ivoryTag.height}
              alt=""
              className="w-full h-auto"
            />
          </div>

          {/* Resume Highlight Strip */}
          <div className="surface-ivory rounded-[3px] border border-[#0F2135]/18 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 mb-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#C24D33] font-semibold">
                PRIMARY RECORD // CURRICULUM VITAE PDF
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0F2135] mt-1">
                {PROFILE.name} — Software Engineer Resume
              </h3>
              <p className="text-xs sm:text-sm text-[#0F2135]/75 mt-1">
                Includes full B.Tech CSBS coursework, MRSAC internship record, project details, and certifications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={onOpenResume}
                className="cursor-pointer inline-flex items-center gap-2 rounded-[3px] px-4 py-2.5 bg-[#164478] hover:bg-[#10325B] text-[#FAF7F0] text-xs font-semibold transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>Preview PDF</span>
              </button>

              <a
                href={PROFILE.resumePath}
                download="Rishikesh_Koli_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-[3px] px-4 py-2.5 bg-[#C24D33] hover:bg-[#AD4129] text-[#FAF7F0] text-xs font-semibold transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Resume PDF in a new tab"
                className="inline-flex items-center gap-1.5 rounded-[3px] px-3 py-2.5 bg-[#EFE8D6] hover:bg-[#E5D7BC] border border-[#0F2135]/18 text-[#0F2135] text-xs font-mono transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>New Tab</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Achievements Track Record (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((item) => {
                const stampColor =
                  item.accent === "rust"
                    ? "#C24D33"
                    : item.accent === "cobalt"
                    ? "#164478"
                    : item.accent === "brass"
                    ? "#8C6A28"
                    : "#2B4D48";

                return (
                  <article
                    key={item.title}
                    className="surface-ivory tactile-lift rounded-[3px] border border-[#0F2135]/16 p-5 flex flex-col justify-between"
                    style={{ boxShadow: "var(--card-shadow)" }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="relative inline-block rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase"
                          style={{ color: stampColor, borderColor: stampColor }}
                        >
                          {item.rank}
                          {item.rank === "WINNER" && <SelfDrawSurveyCircle color="#C24D33" />}
                        </span>
                        <Award className="h-4 w-4 text-[#B8924A]" />
                      </div>

                      <h4 className="font-serif text-xl text-[#0F2135] leading-snug">
                        {item.title}
                      </h4>
                      <p className="font-mono text-[11px] text-[#164478] mt-1">
                        {item.venue}
                      </p>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-[#0F2135]/78 leading-relaxed">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Certifications Ledger (4 cols) */}
            <aside
              className="lg:col-span-4 surface-parchment rounded-[3px] border border-[#0F2135]/18 p-5"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <div className="flex items-center gap-2 pb-2.5 mb-4 border-b border-[#0F2135]/14 font-mono text-[11px] uppercase tracking-widest text-[#164478] font-semibold">
                <BadgeCheck className="h-4 w-4 text-[#C24D33]" />
                Technical Certifications
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-[2px] bg-[#FAF7F0] border border-[#0F2135]/14 p-3.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#C24D33]">
                      {cert.tag}
                    </div>
                    <div className="font-semibold text-sm text-[#0F2135] mt-0.5 leading-snug">
                      {cert.title}
                    </div>
                    <div className="font-mono text-[11px] text-[#0F2135]/62 mt-1">
                      {cert.issuer}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

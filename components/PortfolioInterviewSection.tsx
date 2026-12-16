"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CornerDownLeft,
  ExternalLink,
  Search,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { EXPEDITIONS, type ExpeditionProject } from "@/data/portfolio";
import {
  SAMPLE_INTERVIEW_QUESTIONS,
  answerPortfolioQuestion,
  type InterviewResponse,
} from "@/lib/portfolioInterview";
import { useTeletype } from "@/lib/useTeletype";
import SectionHeading from "./SectionHeading";

interface PortfolioInterviewSectionProps {
  onOpenDossier: (project: ExpeditionProject) => void;
}

const INITIAL_RESULT = answerPortfolioQuestion(SAMPLE_INTERVIEW_QUESTIONS[0]);

export default function PortfolioInterviewSection({
  onOpenDossier,
}: PortfolioInterviewSectionProps) {
  const [question, setQuestion] = useState(SAMPLE_INTERVIEW_QUESTIONS[0]);
  const [result, setResult] = useState<InterviewResponse>(INITIAL_RESULT);
  const [queryCount, setQueryCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const { typedText, isTyping, completeNow } = useTeletype(result.answer, {
    baseDelayMs: 14,
    triggerKey: queryCount,
  });

  const submitQuestion = async (rawQ: string) => {
    const trimmed = rawQ.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setLoading(true);
    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { ok?: boolean } & Partial<InterviewResponse>;
      if (res.ok && data.ok && typeof data.answer === "string") {
        setResult({
          question: data.question ?? trimmed,
          answer: data.answer,
          grounded: Boolean(data.grounded),
          citations: data.citations ?? [],
          checkedSources: data.checkedSources ?? [],
          suggestedFollowUps: data.suggestedFollowUps ?? [],
        });
      } else {
        setResult(answerPortfolioQuestion(trimmed));
      }
    } catch {
      setResult(answerPortfolioQuestion(trimmed));
    } finally {
      setLoading(false);
      setQueryCount((c) => c + 1);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(question);
  };

  const handleCitationAction = (sectionId: string, projectId?: string) => {
    if (projectId) {
      const match = EXPEDITIONS.find((p) => p.id === projectId);
      if (match) {
        onOpenDossier(match);
        return;
      }
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="interview" className="relative z-10 py-14 sm:py-20 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 05 // ASK NOTES"
          creativeTitle="INTERVIEW THE PORTFOLIO"
          conventionalLabel="SOURCE-CITED Q&A DRAWN STRICTLY FROM REAL PROJECT NOTES"
          subtitle="Ask anything about my projects, MRSAC internship, technical choices, or background. Answers cite their exact source and explicitly reply 'I don't know' when notes don't cover a topic."
        />

        <div
          data-moth-perch="interview"
          className="surface-ivory rounded-[4px] border-2 border-[#0F2135]/24 overflow-hidden"
          style={{ boxShadow: "var(--paper-shadow)" }}
        >
          {/* Brushed Walnut / Brass Instrument Header Strip */}
          <div className="bg-[#0F2135] text-[#FAF7F0] px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#B8924A]/60">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-[#E5D7BC]">
              <Terminal className="h-4 w-4 text-[#C24D33]" />
              <span>ARCHIVAL FIELD LEDGER INTERPRETER {"//"} ZERO HALLUCINATION MODE</span>
            </div>
            <span className="rounded-[2px] bg-[#FAF7F0]/10 border border-[#FAF7F0]/22 px-2.5 py-0.5 font-mono text-[10px] text-[#E5D7BC]">
              STRICT CITATIONS ONLY
            </span>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Search / Ask Prompt Form */}
            <form onSubmit={handleFormSubmit} className="space-y-3">
              <label
                htmlFor="portfolio-interview-input"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#0F2135]/70 font-semibold"
              >
                Ask a Technical or Background Question
              </label>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#164478]" />
                  <input
                    id="portfolio-interview-input"
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g., Why did NEXUS Ray use Apache Kafka? Or ask what my CGPA is..."
                    className="w-full rounded-[3px] bg-[#FAF7F0] border border-[#0F2135]/25 pl-10 pr-4 py-3 text-sm text-[#0F2135] placeholder:text-[#0F2135]/45 focus:border-[#164478] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-[3px] px-5 py-3 bg-[#C24D33] hover:bg-[#AD4129] disabled:opacity-60 text-[#FAF7F0] font-semibold text-sm shadow-sm transition-colors shrink-0"
                >
                  <span>{loading ? "Checking Notes..." : "Query Notes"}</span>
                  <CornerDownLeft className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Sample Quick Prompts (Including explicit 'I don't know' boundary demo) */}
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#0F2135]/58">
                Try Asking (Last prompt demonstrates honest &ldquo;I don&apos;t know&rdquo; refusal):
              </div>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_INTERVIEW_QUESTIONS.map((sample) => {
                  const isNegativeProbe = sample.toLowerCase().includes("cgpa");
                  return (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => void submitQuestion(sample)}
                      className={`cursor-pointer rounded-[2px] px-3 py-1.5 font-mono text-[11px] border text-left transition-colors ${
                        isNegativeProbe
                          ? "bg-[#C24D33]/10 border-[#C24D33]/40 text-[#9B3620] hover:bg-[#C24D33]/18"
                          : "bg-[#EFE8D6]/75 border-[#0F2135]/18 text-[#0F2135] hover:bg-[#E5D7BC]"
                      }`}
                    >
                      {sample}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typed Answer Console Output */}
            <div className="rounded-[3px] bg-[#0F2135] border border-[#B8924A]/55 p-5 sm:p-6 text-[#FAF7F0]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#FAF7F0]/16">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  {result.grounded ? (
                    <>
                      <ShieldCheck className="h-4 w-4 text-[#B8924A]" />
                      <span className="text-[#E5D7BC] font-semibold">
                        GROUNDED RESPONSE {"//"} VERIFIED IN NOTES
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 text-[#C24D33]" />
                      <span className="text-[#F4A28E] font-semibold">
                        UNCOVERED TOPIC {"//"} HONEST &ldquo;I DON&apos;T KNOW&rdquo;
                      </span>
                    </>
                  )}
                </div>

                {isTyping && (
                  <button
                    type="button"
                    onClick={completeNow}
                    className="cursor-pointer font-mono text-[10px] underline underline-offset-4 text-[#E5D7BC] hover:text-[#FAF7F0]"
                  >
                    Reveal full reply
                  </button>
                )}
              </div>

              {/* Teletype Answer */}
              <div
                aria-live="polite"
                className="font-mono text-xs sm:text-sm leading-relaxed text-[#FAF7F0]/95 whitespace-pre-line min-h-[4.25rem]"
              >
                {typedText}
                <span
                  aria-hidden="true"
                  className={`inline-block w-2 h-4 align-middle ml-1 bg-[#C24D33] ${
                    isTyping ? "" : "teletype-caret"
                  }`}
                />
              </div>

              {/* Source Citations OR Checked Notes Audit */}
              {result.citations.length > 0 ? (
                <div className="mt-5 pt-4 border-t border-[#FAF7F0]/16 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#E5D7BC]">
                    <BookOpen className="h-3.5 w-3.5 text-[#B8924A]" />
                    <span>Cited Portfolio Sources</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.citations.map((cite) => (
                      <div
                        key={cite.id}
                        className="rounded-[3px] bg-[#0A2547]/80 border border-[#FAF7F0]/20 p-3.5 flex flex-col justify-between gap-2.5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-[2px] bg-[#B8924A]/20 border border-[#B8924A]/50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E5D7BC]">
                              {cite.sourceCode}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCitationAction(cite.sectionId, cite.projectId)}
                              className="cursor-pointer inline-flex items-center gap-1 font-mono text-[10px] text-[#FAF7F0]/80 hover:text-[#FAF7F0] underline underline-offset-2"
                            >
                              {cite.projectId ? "Open Dossier" : "Jump to Source"}
                              <ExternalLink className="h-2.5 w-2.5" />
                            </button>
                          </div>
                          <div className="font-semibold text-xs text-[#FAF7F0] mt-1.5">
                            {cite.sourceTitle}
                          </div>
                          <p className="mt-1 text-[11px] font-sans text-[#FAF7F0]/78 leading-relaxed line-clamp-3">
                            &ldquo;{cite.excerpt}&rdquo;
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-5 pt-4 border-t border-[#FAF7F0]/16 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#E5D7BC]/80">
                  <span className="uppercase tracking-wider">Checked Sources:</span>
                  {result.checkedSources.map((src) => (
                    <span
                      key={src}
                      className="rounded-[2px] bg-[#FAF7F0]/10 border border-[#FAF7F0]/18 px-2 py-0.5 text-[#FAF7F0]/85"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

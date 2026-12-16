"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileText, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

interface CorrespondenceSectionProps {
  onOpenResume: () => void;
}

export default function CorrespondenceSection({
  onOpenResume,
}: CorrespondenceSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Unable to send right now. Please use direct email.");
        return;
      }

      setStatus("done");
    } catch {
      setStatus("error");
      setErrorMsg("Network error submitting message. Please use direct email.");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Software Engineer Inquiry (Available Immediately)${company ? ` — ${company}` : ""}`
  )}&body=${encodeURIComponent(message || "Hi Rishikesh,\n\nI would love to connect regarding an engineering role.")}`;

  return (
    <section id="correspondence" className="relative z-10 py-14 sm:py-24 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          code="SECTION 07"
          creativeTitle="CORRESPONDENCE"
          conventionalLabel="CONTACT, GITHUB, LINKEDIN & EMAIL"
          subtitle="Available immediately for Full-Time Software Engineer, Full Stack, Cloud/DevOps, and AI/ML roles."
        />

        {/* 3D Animated Wax-Sealed Airmail Envelope Cover -> Opens to Contact Postcard */}
        <div
          data-moth-perch="correspondence"
          className="relative"
          style={{ perspective: "1400px" }}
        >
          {/* Closed 3D Airmail Envelope Cover (click anywhere / RK seal to unseal) */}
          <div
            aria-hidden={envelopeOpen}
            className={`transition-all duration-700 ease-out ${
              envelopeOpen
                ? "pointer-events-none opacity-0 -translate-y-4 scale-[0.98] h-0 overflow-hidden"
                : "opacity-100 translate-y-0 scale-100"
            }`}
          >
            <button
              type="button"
              onClick={() => setEnvelopeOpen(true)}
              aria-label="Break wax seal and open airmail contact envelope"
              className="cursor-pointer w-full text-left airmail-border rounded-[5px] p-2.5 sm:p-3.5 group"
              style={{ boxShadow: "var(--paper-shadow)" }}
            >
              <div className="surface-ivory relative overflow-hidden rounded-[3px] min-h-[260px] sm:min-h-[300px] flex flex-col items-center justify-center p-8 text-center">
                {/* 3D Top Triangular Envelope Flap */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-44 origin-top transition-transform duration-700"
                  style={{
                    transform: envelopeOpen ? "rotateX(175deg)" : "rotateX(0deg)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(180deg, rgba(229,215,188,0.92) 0%, rgba(239,232,214,0.98) 100%)",
                    borderBottom: "1px solid rgba(15,33,53,0.16)",
                  }}
                />

                {/* Wax Seal Stamp */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-16 w-16 rounded-full bg-[#C24D33] border-4 border-[#9A351E] shadow-lg flex items-center justify-center font-serif text-xl font-bold text-[#FAF7F0] tracking-wider group-hover:scale-110 transition-transform">
                    RK
                  </div>
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#164478] font-semibold">
                    PAR AVION // AIRMAIL DISPATCH
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0F2135] mt-1">
                    Click to Unseal Contact Card
                  </h3>
                  <p className="font-mono text-xs text-[#0F2135]/65 mt-1">
                    {PROFILE.email} · {PROFILE.location}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Revealed Airmail Dispatch Postcard Container */}
          <div
            className={`airmail-border rounded-[5px] p-2.5 sm:p-3.5 transition-all duration-700 ease-out origin-top ${
              envelopeOpen
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-[0.97] pointer-events-none h-0 overflow-hidden p-0 border-0"
            }`}
            style={{ boxShadow: envelopeOpen ? "var(--paper-shadow)" : "none" }}
          >
            <div className="surface-ivory relative rounded-[3px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Clickable RK Wax Seal Stamp to refold/seal */}
              <button
                type="button"
                onClick={() => setEnvelopeOpen(false)}
                title="Fold & seal airmail envelope"
                aria-label="Fold and seal airmail envelope"
                className="cursor-pointer hidden sm:flex absolute top-5 right-6 h-11 w-11 rounded-full bg-[#C24D33] hover:bg-[#AD4129] border-2 border-[#9A351E] shadow-md items-center justify-center font-serif text-sm font-bold text-[#FAF7F0] tracking-wider rotate-[-8deg] hover:rotate-0 transition-transform"
              >
                RK
              </button>
            {/* Left Dispatch Details */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#C24D33] font-semibold">
                  DISPATCH POST // {PROFILE.location.toUpperCase()}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#0F2135] mt-2 leading-tight">
                  Let&apos;s chart your next{" "}
                  <span className="italic text-[#164478]">engineering build.</span>
                </h3>
                <p className="mt-3 text-sm text-[#0F2135]/78 leading-relaxed">
                  Reach out directly via the dispatch card, copy my email, or jump straight to GitHub, LinkedIn, and my resume PDF.
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  onClick={copyEmail}
                  className="cursor-pointer w-full flex items-center justify-between rounded-[3px] bg-[#EFE8D6]/65 hover:bg-[#EFE8D6] border border-[#0F2135]/16 px-4 py-3 font-mono text-xs text-[#0F2135] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 text-[#C24D33] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#164478] font-semibold shrink-0 ml-2">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-[3px] border border-[#0F2135]/18 bg-[#FAF7F0] hover:bg-[#EFE8D6] py-2.5 font-mono text-xs font-medium text-[#0F2135]"
                  >
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-[3px] border border-[#0F2135]/18 bg-[#FAF7F0] hover:bg-[#EFE8D6] py-2.5 font-mono text-xs font-medium text-[#0F2135]"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    onClick={onOpenResume}
                    className="cursor-pointer inline-flex items-center justify-center gap-1 rounded-[3px] border border-[#164478] bg-[#164478] hover:bg-[#10325B] py-2.5 font-mono text-xs font-medium text-[#FAF7F0]"
                  >
                    <FileText className="h-3 w-3" /> Resume
                  </button>
                </div>
              </div>
            </div>

            {/* Right Postcard Form */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#0F2135]/15 lg:pl-10">
              {status === "done" ? (
                <div className="h-full flex flex-col justify-center rounded-[3px] bg-[#EFE8D6]/55 border border-[#0F2135]/16 p-6 sm:p-8 text-center">
                  <div className="mx-auto h-11 w-11 rounded-full bg-[#2B4D48] text-[#FAF7F0] flex items-center justify-center mb-3">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="font-serif text-3xl text-[#0F2135]">Dispatch Logged</h4>
                  <p className="mt-2 text-sm text-[#0F2135]/78">
                    Thank you, {name || "friend"}. Your message has been submitted cleanly.
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="rounded-[3px] px-4 py-2 bg-[#C24D33] text-[#FAF7F0] text-xs font-semibold"
                    >
                      Open in Mail App
                    </a>
                    <button
                      onClick={() => {
                        setStatus("idle");
                        setMessage("");
                      }}
                      className="cursor-pointer rounded-[3px] px-4 py-2 border border-[#0F2135]/20 text-xs font-mono text-[#0F2135]"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-[#0F2135]/70 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Hiring Manager / Recruiter"
                        className="w-full rounded-[3px] bg-[#FAF7F0] border border-[#0F2135]/22 px-3.5 py-2.5 text-sm text-[#0F2135] focus:border-[#164478] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-[#0F2135]/70 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-[3px] bg-[#FAF7F0] border border-[#0F2135]/22 px-3.5 py-2.5 text-sm text-[#0F2135] focus:border-[#164478] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block font-mono text-[11px] uppercase tracking-wider text-[#0F2135]/70 mb-1.5">
                      Company / Team (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Engineering Org / Target Role"
                      className="w-full rounded-[3px] bg-[#FAF7F0] border border-[#0F2135]/22 px-3.5 py-2.5 text-sm text-[#0F2135] focus:border-[#164478] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-wider text-[#0F2135]/70 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      minLength={10}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Role details, interview schedule, or technical collaboration..."
                      className="w-full rounded-[3px] bg-[#FAF7F0] border border-[#0F2135]/22 px-3.5 py-2.5 text-sm text-[#0F2135] focus:border-[#164478] focus:outline-none resize-y"
                    />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-xs font-mono text-[#C24D33]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="font-mono text-xs underline underline-offset-4 text-[#164478] hover:text-[#0F2135]"
                    >
                      Or open directly in Mail Client
                    </a>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 bg-[#C24D33] hover:bg-[#AD4129] disabled:opacity-60 text-[#FAF7F0] text-sm font-semibold transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      <span>{status === "sending" ? "Dispatching..." : "Send Message"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

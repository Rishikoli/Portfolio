import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#FAF7F0]/15 bg-[#0F2135]/78 text-[#FAF7F0]">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[#E5D7BC]">
          <span className="font-semibold text-[#FAF7F0]">{PROFILE.name}</span>
          <span className="opacity-40">·</span>
          <span>Explorer&apos;s Blueprint</span>
          <span className="opacity-40">·</span>
          <span>{PROFILE.coordinates}</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[#FAF7F0]/75">
          <a href="#top" className="hover:text-[#FAF7F0] underline underline-offset-4">
            Back to Top
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAF7F0]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAF7F0]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

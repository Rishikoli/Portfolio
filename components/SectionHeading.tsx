interface SectionHeadingProps {
  code: string;
  creativeTitle: string;
  conventionalLabel: string;
  subtitle?: string;
}

export default function SectionHeading({
  code,
  creativeTitle,
  conventionalLabel,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="inline-flex flex-wrap items-center gap-2 rounded-[2px] bg-[#0F2135]/70 border border-[#FAF7F0]/18 px-3 py-1 mb-3">
        <span className="font-mono text-[11px] font-semibold tracking-widest text-[#E5D7BC] uppercase">
          {code}
        </span>
        <span className="text-[#FAF7F0]/35 font-mono text-xs">/</span>
        <span className="font-mono text-[11px] tracking-widest text-[#FAF7F0]/85 uppercase">
          {conventionalLabel}
        </span>
      </div>

      <h2
        className="font-condensed font-extrabold uppercase tracking-wide leading-[0.96] text-[#FAF7F0]"
        style={{ fontSize: "clamp(34px, 5vw, 54px)" }}
      >
        {creativeTitle}
      </h2>

      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#FAF7F0]/82 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

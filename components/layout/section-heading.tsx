type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow ? (
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span
            className={`h-px w-8 shrink-0 ${light ? "bg-brand-red/80" : "bg-brand-red"}`}
            aria-hidden
          />
          <p
            className={`text-xs font-bold uppercase tracking-[0.25em] ${
              light ? "text-white/70" : "text-brand-red"
            }`}
          >
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2
        className={`text-balance text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-white/80" : "text-brand-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
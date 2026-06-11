type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark"
}: SectionTitleProps) {
  const titleClass = tone === "light" ? "text-white" : "text-ink-900";
  const descriptionClass = tone === "light" ? "text-white/74" : "text-ink-700";
  const eyebrowClass = tone === "light" ? "text-gold-300" : "text-primary-600";

  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`mb-3 text-sm font-semibold tracking-[0.18em] ${eyebrowClass}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-serif text-3xl font-black sm:text-4xl ${titleClass}`}>{title}</h2>
      {description ? (
        <p className={`mt-4 text-base leading-8 sm:text-lg ${descriptionClass}`}>{description}</p>
      ) : null}
    </div>
  );
}

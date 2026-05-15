export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <span className="chip">{eyebrow}</span>}
      <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-sm text-primary-600 sm:text-base">{description}</p>}
    </div>
  );
}

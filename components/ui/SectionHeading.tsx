type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
};

export default function SectionHeading({ eyebrow, title, description, align = "center", dark = false, className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${
          dark ? "border-white/20 text-blue-300" : "border-blue-100 bg-blue-50 text-blue-600"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        {eyebrow}
      </span>
      <h2 className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-500"}`}>{description}</p>}
    </div>
  );
}

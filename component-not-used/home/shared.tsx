export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[.14em] text-[#2f5dff]">
      <span className="h-[2px] w-[18px] bg-[#2f5dff]" />
      {children}
    </span>
  );
}

export function SectionTitle({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="nx-reveal mx-auto mb-12 max-w-2xl text-center">
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-1.3px] text-[#10162a] sm:text-[42px]">
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500">
          {text}
        </p>
      )}
    </div>
  );
}

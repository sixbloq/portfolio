import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-b-2 border-ink px-6 py-16 sm:px-8 sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  index,
  title,
  jp,
  description,
}: {
  index: string;
  title: string;
  jp?: string;
  description?: string;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-stretch">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-ink font-mono text-lg font-bold text-paper sm:h-14 sm:w-14">
          {index}
        </span>
        <div className="flex flex-1 items-center justify-between gap-4 border-y-2 border-r-2 border-ink bg-paper px-4">
          <h2 className="text-xl font-black uppercase tracking-tight sm:text-3xl">
            {title}
          </h2>
          {jp ? (
            <span className="jp hidden text-sm tracking-[0.3em] text-vermilion sm:inline">
              {jp}
            </span>
          ) : null}
        </div>
      </div>
      {description ? (
        <p className="mt-4 max-w-2xl border-l-4 border-vermilion pl-3 font-mono text-xs leading-relaxed text-ink/70 sm:text-sm">
          {description}
        </p>
      ) : null}
    </div>
  );
}

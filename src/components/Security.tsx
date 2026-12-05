"use client";

import { ArrowUpRight, Award, FileText, Flag } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { securityItems, type SecurityKind } from "@/content/security";

const kindIcons: Record<SecurityKind, typeof Award> = {
  cert: Award,
  writeup: FileText,
  ctf: Flag,
};

export function Security() {
  const { t, tr } = useLanguage();

  return (
    <Section id="ciberseguridad">
      <SectionHeading
        index="03"
        title={t.security.title}
        jp="守備"
        description={t.security.description}
      />

      <div className="border-2 border-ink bg-paper hard-shadow">
        {securityItems.map((item, index) => {
          const Icon = kindIcons[item.kind];
          const content = (
            <div className="flex items-start gap-4 p-5 sm:gap-6 sm:p-6">
              <span className="mt-0.5 border-2 border-ink bg-ink p-2 text-paper">
                <Icon size={18} strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[15px] font-black uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <span className="border border-vermilion px-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-vermilion">
                    {t.security.kinds[item.kind]}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink/50">
                  {item.issuer}
                  {item.date ? ` / ${item.date}` : ""}
                </p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/70">
                  {tr(item.description)}
                </p>
              </div>
              {item.link ? (
                <ArrowUpRight
                  size={18}
                  className="mt-1 shrink-0 text-ink/30 transition-colors group-hover:text-vermilion"
                />
              ) : null}
            </div>
          );

          return (
            <Reveal key={item.title} delay={index * 60}>
              <div className={index > 0 ? "border-t-2 border-ink" : undefined}>
                {item.link ? (
                  <a
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noreferrer" : undefined}
                    className="group block transition-colors hover:bg-concrete/50"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="group">{content}</div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

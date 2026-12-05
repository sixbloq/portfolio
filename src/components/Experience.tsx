"use client";

import { Briefcase, Download, FileText, GraduationCap } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { experienceItems } from "@/content/experience";
import { site } from "@/content/site";

export function Experience() {
  const { t, tr } = useLanguage();
  const work = experienceItems.filter((item) => item.type === "work");
  const education = experienceItems.filter((item) => item.type === "education");

  const groups = [
    { label: t.experience.work, items: work },
    { label: t.experience.education, items: education },
  ];

  return (
    <Section id="experiencia">
      <SectionHeading
        index="04"
        title={t.experience.title}
        jp="経験"
        description={t.experience.description}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          {groups.map((group) =>
            group.items.length === 0 ? null : (
              <div key={group.label}>
                <h3 className="inline-block border-2 border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-paper">
                  {group.label}
                </h3>
                <ol className="mt-6 space-y-8 border-l-2 border-ink pl-6">
                  {group.items.map((item, index) => (
                    <Reveal key={`${item.role.es}-${item.period}`} delay={index * 70}>
                      <li className="relative">
                        <span className="absolute -left-[31px] top-1.5 h-3 w-3 border-2 border-ink bg-vermilion" />
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="text-[15px] font-black uppercase tracking-tight">
                            {tr(item.role)}
                          </h4>
                          <span className="border border-ink bg-paper px-1.5 font-mono text-[10px] font-bold uppercase">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-vermilion">
                          {item.type === "work" ? (
                            <Briefcase size={12} />
                          ) : (
                            <GraduationCap size={13} />
                          )}
                          {item.place}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink/70">
                          {tr(item.description)}
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              className="border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            ),
          )}
        </div>

        <Reveal delay={120}>
          <aside className="relative border-2 border-ink bg-vermilion p-6 text-paper hard-shadow-lg">
            <span className="jp-vertical absolute right-3 top-3 text-xs tracking-[0.3em] text-paper/40">
              履歴書
            </span>
            <FileText size={26} strokeWidth={1.8} />
            <h3 className="mt-4 max-w-[85%] text-xl font-black uppercase leading-tight tracking-tight">
              {t.experience.cvTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">
              {t.experience.cvText}
            </p>
            <a
              href={site.cvUrl}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 border-2 border-ink bg-paper px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-ink hard-shadow transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              <Download size={15} />
              {t.common.downloadCv}
            </a>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-paper/50">
              cv.pdf · ES / EN
            </p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}

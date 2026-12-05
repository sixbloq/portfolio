"use client";

import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/content/site";

export function About() {
  const { t, tr } = useLanguage();

  return (
    <Section id="sobre-mi">
      <SectionHeading
        index="01"
        title={t.about.title}
        jp="自己紹介"
        description={t.about.description}
      />

      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="space-y-4 border-2 border-ink bg-paper p-6 text-[15px] leading-relaxed text-ink/80 hard-shadow sm:p-8">
            {site.bio.map((paragraph, index) => (
              <p key={paragraph.es} className={index === 0 ? "dropcap" : ""}>
                {tr(paragraph)}
              </p>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {site.stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`border-2 border-ink p-4 hard-shadow-sm ${
                  index === 0
                    ? "bg-ink text-paper"
                    : index === 1
                      ? "bg-vermilion text-paper"
                      : "bg-paper text-ink"
                }`}
              >
                <dt className="sr-only">{tr(stat.label)}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-black sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase leading-snug tracking-wider opacity-80">
                    {tr(stat.label)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.3em]">
            <span className="h-2 w-2 bg-vermilion" />
            {t.about.skills}
          </h3>
          <div className="mt-4 border-2 border-ink">
            {site.skills.map((group) => (
              <div
                key={group.group.es}
                className="border-b-2 border-ink bg-paper last:border-b-0"
              >
                <p className="border-b border-ink/20 bg-concrete/60 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest">
                  {tr(group.group)}
                </p>
                <ul className="flex flex-wrap gap-1.5 p-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-ink bg-paper px-2 py-0.5 font-mono text-[11px] transition-colors hover:bg-ink hover:text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

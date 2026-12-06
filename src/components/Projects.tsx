"use client";

import { ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { projects } from "@/content/projects";

export function Projects() {
  const { t, tr } = useLanguage();

  return (
    <Section id="proyectos">
      <SectionHeading
        index="02"
        title={t.projects.title}
        jp="作品"
        description={t.projects.description}
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 80}>
            <article className="group flex h-full flex-col border-2 border-ink bg-paper hard-shadow transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--ink)]">
              <header className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-2 text-paper">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-paper/60">
                  P-{String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] font-bold text-paper">
                  {project.year}
                </span>
              </header>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <FolderGit2 className="text-vermilion" size={26} strokeWidth={1.8} />
                  <div className="flex items-center gap-1">
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.common.openRepo}: ${project.title}`}
                        className="border-2 border-ink p-1.5 transition-colors hover:bg-ink hover:text-paper"
                      >
                        <GithubIcon size={15} />
                      </a>
                    ) : null}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.common.openDemo}: ${project.title}`}
                        className="border-2 border-ink p-1.5 transition-colors hover:bg-ink hover:text-paper"
                      >
                        <ExternalLink size={15} />
                      </a>
                    ) : null}
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-black uppercase leading-tight tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {tr(project.description)}
                </p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

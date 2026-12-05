"use client";

import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { DiscordIcon, GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/content/site";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  discord: DiscordIcon,
  mail: Mail,
};

function TerminalCard() {
  const { tr } = useLanguage();

  return (
    <div className="fade-up relative" style={{ animationDelay: "280ms" }}>
      <div className="absolute -right-3 -top-3 z-10 jp flex h-14 w-14 rotate-6 items-center justify-center border-2 border-ink bg-vermilion text-lg font-bold text-paper hard-shadow-sm">
        開発
      </div>
      <div className="relative border-2 border-ink bg-paper hard-shadow-lg">
        <div className="flex items-center gap-2 border-b-2 border-ink bg-ink px-4 py-2.5">
          <span className="h-3 w-3 bg-vermilion" />
          <span className="h-3 w-3 bg-paper" />
          <span className="h-3 w-3 bg-paper" />
          <span className="ml-2 font-mono text-[11px] uppercase tracking-widest text-paper/70">
            ~/{site.handle}
          </span>
        </div>

        <div className="space-y-1.5 p-5 font-mono text-[13px] leading-relaxed">
          <p>
            <span className="font-bold text-vermilion">$</span>{" "}
            <span className="font-bold">whoami</span>
          </p>
          <p className="text-ink/70">{site.handle}</p>

          <p className="pt-2">
            <span className="font-bold text-vermilion">$</span>{" "}
            <span className="font-bold">cat stack.txt</span>
          </p>
          <p className="text-ink/70">
            Python · Bash · C++ · SQL Server · Linux
          </p>

          <p className="pt-2">
            <span className="font-bold text-vermilion">$</span>{" "}
            <span className="font-bold">echo $INTERESTS</span>
          </p>
          <p className="text-ink/70">{tr(site.interests)}</p>

          <p className="pt-2">
            <span className="font-bold text-vermilion">$</span>{" "}
            <span className="font-bold">./contacto --email</span>
            <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-vermilion align-middle" />
          </p>
          <p className="text-ink/70">{site.email}</p>
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const items = [
    "DEVELOPER",
    "開発",
    "CYBERSECURITY",
    "守備",
    "OPEN SOURCE",
    "公開",
    "PYTHON",
    "NEXT.JS",
    "BRUTALISM",
    "武骨",
  ];

  const strip = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={`${key}-${item}`} className="flex items-center">
          <span className="px-5 font-mono text-xs font-bold uppercase tracking-[0.25em]">
            {item}
          </span>
          <span className="h-2 w-2 bg-vermilion" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative mt-14 -mx-6 overflow-hidden border-y-2 border-ink bg-ink py-2.5 text-paper sm:-mx-8">
      <div className="marquee-track flex w-max">
        {strip("a")}
        {strip("b")}
      </div>
    </div>
  );
}

export function Hero() {
  const { t, tr } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-ink px-6 pb-0 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-50" />
      <span className="jp-vertical absolute right-5 top-24 hidden text-sm tracking-[0.4em] text-ink/40 xl:block">
        好奇心
      </span>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="fade-up inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest hard-shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping bg-vermilion opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 bg-vermilion" />
            </span>
            {t.common.available}
          </span>

          <h1
            className="fade-up mt-6 text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            <span className="block font-mono text-xs font-bold tracking-[0.4em] text-ink/60 sm:text-sm">
              {t.hero.greeting}
            </span>
            <span className="mt-2 block bg-vermilion px-2 text-paper">
              {site.name}
            </span>
          </h1>

          <p
            className="fade-up mt-5 border-l-4 border-vermilion pl-3 font-mono text-sm font-bold text-ink/80 sm:text-base"
            style={{ animationDelay: "160ms" }}
          >
            {tr(site.role)}
          </p>

          <p
            className="fade-up mt-5 max-w-xl text-[15px] leading-relaxed text-ink/70"
            style={{ animationDelay: "220ms" }}
          >
            {tr(site.tagline)}
          </p>

          <div
            className="fade-up mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <Link
              href="/#proyectos"
              className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-paper hard-shadow transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              {t.common.viewProjects}
              <ArrowRight size={15} />
            </Link>
            <a
              href={site.cvUrl}
              className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-ink hard-shadow transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-concrete hover:shadow-none"
            >
              <Download size={15} />
              {t.common.downloadCv}
            </a>
            <div className="ml-1 flex items-center gap-1.5">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="border-2 border-ink bg-paper p-2 text-ink transition-colors hover:bg-vermilion hover:text-paper"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <TerminalCard />
      </div>

      <Marquee />
    </section>
  );
}

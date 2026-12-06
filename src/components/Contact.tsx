"use client";

import { Copy, Check, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { DiscordIcon, GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  discord: DiscordIcon,
  mail: Mail,
};

export function Contact() {
  const { t, tr } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable: the mailto link still works.
    }
  }

  return (
    <Section id="contacto" className="border-b-0 pb-24">
      <SectionHeading
        index="06"
        title={t.contact.title}
        jp="連絡"
        description={t.contact.description}
      />

      <Reveal>
        <div className="relative overflow-hidden border-2 border-ink bg-ink p-8 text-paper hard-shadow-red sm:p-12">
          <span className="jp-vertical absolute right-6 top-8 hidden text-xs tracking-[0.4em] text-paper/20 sm:block">
            縁
          </span>
          <div className="jp absolute -right-4 -top-4 flex h-20 w-20 rotate-6 items-center justify-center border-2 border-vermilion text-3xl text-vermilion">
            縁
          </div>

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl">
                {t.contact.cta}
              </h3>
              <p className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper/50">
                <MapPin size={12} />
                {tr(site.location)}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 border-2 border-paper bg-vermilion px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-paper shadow-[4px_4px_0_0_var(--paper)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                >
                  <Mail size={15} />
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 border-2 border-paper bg-transparent px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? t.common.copied : t.common.copy}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="border-2 border-paper p-3 text-paper transition-colors hover:bg-vermilion"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

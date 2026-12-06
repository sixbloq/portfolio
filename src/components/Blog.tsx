"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";
import { sortedPosts } from "@/content/posts";
import { formatDate } from "@/lib/i18n";

export function Blog() {
  const { t, tr, lang } = useLanguage();
  const latest = sortedPosts().slice(0, 3);

  return (
    <Section id="blog">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionHeading
          index="05"
          title={t.blog.title}
          jp="記事"
          description={t.blog.description}
        />
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest hard-shadow-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-ink hover:text-paper hover:shadow-none sm:mb-12"
        >
          {t.common.allPosts}
          <ArrowRight size={13} />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((post, index) => (
          <Reveal key={post.slug} delay={index * 70}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col border-2 border-ink bg-paper hard-shadow transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--vermilion)]"
            >
              <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-concrete/70 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                <span className="inline-flex items-center gap-1 text-ink/60">
                  <Clock size={10} />
                  {post.readingTime} {t.common.minRead}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-black uppercase leading-snug tracking-tight transition-colors group-hover:text-vermilion">
                  {tr(post.title)}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/70">
                  {tr(post.excerpt)}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
                  {t.common.readPost}
                  <ArrowRight
                    size={13}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { sortedPosts } from "@/content/posts";
import { formatDate } from "@/lib/i18n";

export function BlogIndex() {
  const { t, tr, lang } = useLanguage();
  const posts = sortedPosts();

  return (
    <div className="px-6 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          <ArrowLeft size={12} />
          {t.common.backToBlog}
        </Link>

        <div className="mt-8 flex items-stretch">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-ink bg-vermilion font-mono text-xl font-black text-paper">
            05
          </span>
          <div className="flex flex-1 items-center justify-between border-y-2 border-r-2 border-ink bg-paper px-4">
            <h1 className="text-3xl font-black uppercase tracking-tight sm:text-5xl">
              {t.blog.title}
            </h1>
            <span className="jp text-sm tracking-[0.3em] text-vermilion">記事</span>
          </div>
        </div>
        <p className="mt-4 max-w-xl border-l-4 border-vermilion pl-3 font-mono text-xs leading-relaxed text-ink/70 sm:text-sm">
          {t.blog.description}
        </p>

        <div className="mt-10 space-y-5">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 60}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block border-2 border-ink bg-paper hard-shadow transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--vermilion)]"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b-2 border-ink bg-concrete/70 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                  <span className="text-ink/30">/</span>
                  <span className="inline-flex items-center gap-1 text-ink/60">
                    <Clock size={10} />
                    {post.readingTime} {t.common.minRead}
                  </span>
                  <span className="ml-auto hidden gap-2 sm:flex">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-vermilion">
                        #{tag}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h2 className="text-lg font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-vermilion sm:text-xl">
                    {tr(post.title)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {tr(post.excerpt)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
                    {t.common.readPost}
                    <span
                      aria-hidden
                      className="transition group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

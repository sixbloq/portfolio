"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { Post } from "@/content/posts";
import { formatDate } from "@/lib/i18n";

export function PostArticle({ post }: { post: Post }) {
  const { t, tr, lang } = useLanguage();

  return (
    <article className="px-6 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition-colors hover:bg-ink hover:text-paper"
        >
          <ArrowLeft size={12} />
          {t.common.backToBlog}
        </Link>

        <header className="mt-8 border-2 border-ink bg-paper hard-shadow">
          <div className="flex flex-wrap items-center gap-x-3 border-b-2 border-ink bg-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-paper/70">
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span className="text-vermilion">/</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={10} />
              {post.readingTime} {t.common.minRead}
            </span>
            <span className="jp ml-auto text-[11px] tracking-[0.3em] text-paper/40">
              記事
            </span>
          </div>
          <div className="p-5 sm:p-8">
            <h1 className="text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-4xl">
              {tr(post.title)}
            </h1>
            <p className="mt-4 border-l-4 border-vermilion pl-3 text-sm leading-relaxed text-ink/70 sm:text-base">
              {tr(post.excerpt)}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="mt-8 space-y-5 border-l-2 border-ink pl-5 text-[15px] leading-7 text-ink/85 sm:pl-8">
          {tr(post.body).map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "dropcap" : ""}>
              {paragraph}
            </p>
          ))}
        </div>

        <footer className="mt-12 flex items-center justify-between border-t-2 border-ink pt-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest transition-colors hover:text-vermilion"
          >
            <ArrowLeft size={13} />
            {t.common.backToBlog}
          </Link>
          <span className="hanko">記</span>
        </footer>
      </div>
    </article>
  );
}

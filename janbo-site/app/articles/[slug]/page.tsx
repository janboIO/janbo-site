import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug, STATIC_ARTICLE_SLUGS } from "@/lib/articles";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";
import CustomCursor from "@/components/CustomCursor";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllArticles()
    .filter((article) => !STATIC_ARTICLE_SLUGS.includes(article.slug))
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <main className="relative" style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <CustomCursor />
      <StarfieldBackground />

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />

        <article className="max-w-3xl mx-auto px-6 pt-36 pb-24">
          {/* Back link */}
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 font-dm text-sm text-white/40 hover:text-cyan transition-colors mb-10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M12 7H2M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to articles
          </Link>

          {/* Meta */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-dm text-xs text-cyan/60 uppercase tracking-widest">{article.readTime}</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="font-dm text-xs text-white/30">{article.date}</span>
          </div>

          {/* Title */}
          <h1
            className="font-syne font-black text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-8"
            style={{ letterSpacing: "-0.03em" }}
          >
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="font-dm text-white/55 text-xl leading-relaxed mb-10 pb-10 border-b border-white/8">
            {article.excerpt}
          </p>

          {/* Content */}
          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-6 pb-24">
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: "color-mix(in srgb, var(--accent-cyan) 5%, transparent)",
              border: "1px solid color-mix(in srgb, var(--accent-cyan) 14%, transparent)",
            }}
          >
            <h3 className="font-syne font-bold text-white text-2xl mb-3">
              Ready to build something?
            </h3>
            <p className="font-dm text-white/50 mb-6">
              Let&apos;s explore what&apos;s possible with your idea.
            </p>
            <Link
              href="/#showcase"
              className="inline-flex items-center gap-2 font-dm font-semibold text-midnight bg-cyan px-6 py-3 rounded-full btn-glow transition-all hover:scale-105"
            >
              See the showcase
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}

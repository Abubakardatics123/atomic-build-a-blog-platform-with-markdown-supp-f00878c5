import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag, Search, User } from "lucide-react";
import { getAllPostsMeta, getFeaturedPost, getAllTags } from "@/lib/posts";
import type { PostMeta } from "@/types/post";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ── Featured Hero ────────────────────────────────────────────────────────────
function HeroPost({ post }: { post: PostMeta }) {
  return (
    <section aria-label="Featured post">
      <div className="flex items-center gap-2 mb-6">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          Featured Article
        </span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <article className="group relative bg-gradient-to-br from-sky-50 via-white to-indigo-50 dark:from-sky-950/40 dark:via-slate-900/60 dark:to-indigo-950/40 rounded-3xl border border-sky-100 dark:border-sky-900/50 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
        <div className="grid md:grid-cols-5 gap-0">
          {post.coverImage && (
            <div className="md:col-span-2 relative overflow-hidden aspect-video md:aspect-auto bg-slate-200 dark:bg-slate-800">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-sky-50/30 dark:to-sky-950/30" />
            </div>
          )}
          <div className={post.coverImage ? "md:col-span-3 p-8 md:p-10 flex flex-col justify-center" : "md:col-span-5 p-8 md:p-10 flex flex-col justify-center"}>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500 text-white">
                Featured
              </span>
              {post.tags.slice(0, 3).map((tag) => (
                <Link
                  key={tag}
                  href={"/tags/" + encodeURIComponent(tag.toLowerCase())}
                  className="tag-badge text-xs"
                >
                  {"#" + tag}
                </Link>
              ))}
            </div>

            <Link href={"/blog/" + post.slug}>
              <h2 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-3 leading-tight">
                {post.title}
              </h2>
            </Link>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 text-base md:text-lg">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.readingTime} min read
                </span>
              </div>
              <Link
                href={"/blog/" + post.slug}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
              >
                Read article
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

// ── Post Card ────────────────────────────────────────────────────────────────
function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      {post.coverImage && (
        <Link href={"/blog/" + post.slug} className="block overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800 flex-shrink-0">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <Link
              key={tag}
              href={"/tags/" + encodeURIComponent(tag.toLowerCase())}
              className="tag-badge text-xs px-2 py-0.5"
            >
              {"#" + tag}
            </Link>
          ))}
        </div>

        <Link href={"/blog/" + post.slug} className="flex-1">
          <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-2 leading-snug">
            {post.title}
          </h3>
        </Link>

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime} min
            </span>
          </div>
          <Link
            href={"/blog/" + post.slug}
            className="flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
          >
            Read more <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// ── Tags Strip ───────────────────────────────────────────────────────────────
function TagsStrip({ tags }: { tags: Array<{ tag: string; count: number }> }) {
  return (
    <section aria-label="Browse by topic" className="py-10 border-y border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 mr-2">
            <Tag className="w-4 h-4" /> Browse topics:
          </span>
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={"/tags/" + encodeURIComponent(tag.toLowerCase())}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors shadow-sm"
            >
              {"#" + tag}
              <span className="text-xs text-slate-400 dark:text-slate-500 font-normal">{count}</span>
            </Link>
          ))}
          <Link
            href="/tags"
            className="inline-flex items-center gap-1 text-sm text-sky-600 dark:text-sky-400 font-medium hover:underline ml-auto"
          >
            All tags <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Newsletter / CTA ─────────────────────────────────────────────────────────
function NewsletterCTA() {
  return (
    <section aria-label="Newsletter signup" className="rounded-3xl bg-gradient-to-br from-sky-600 to-indigo-600 dark:from-sky-700 dark:to-indigo-700 p-8 md:p-12 text-center text-white shadow-xl">
      <h2 className="font-serif font-bold text-2xl md:text-3xl mb-3">
        Stay in the loop
      </h2>
      <p className="text-sky-100 mb-6 max-w-md mx-auto">
        Get new articles on Next.js, TypeScript, and modern web development delivered straight to your inbox. No spam, unsubscribe anytime.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input
          type="email"
          placeholder="you@example.com"
          className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-sky-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
        />
        <button className="px-6 py-3 rounded-xl bg-white text-sky-700 font-semibold text-sm hover:bg-sky-50 transition-colors whitespace-nowrap">
          Subscribe
        </button>
      </div>
    </section>
  );
}

// ── Author Blurb ─────────────────────────────────────────────────────────────
function AuthorBlurb() {
  return (
    <section aria-label="About the author" className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
      <img
        src="/images/author-alex-morgan.jpg"
        alt="Alex Morgan"
        className="w-16 h-16 rounded-full object-cover ring-2 ring-sky-200 dark:ring-sky-800 flex-shrink-0"
      />
      <div className="text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">Written by</p>
        <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-slate-100 mb-1">Alex Morgan</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
          Senior software engineer and technical writer. I cover Next.js, TypeScript, React, and the craft of building great web products.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline"
        >
          <User className="w-3.5 h-3.5" /> View full profile
        </Link>
      </div>
    </section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const allPosts = getAllPostsMeta();
  const featured = getFeaturedPost();
  const featuredSlug = featured ? featured.slug : null;
  const restPosts = allPosts.filter((p) => p.slug !== featuredSlug);
  const recentPosts = restPosts.slice(0, 6);
  const tags = getAllTags();

  return (
    <>
      {/* Hero / Featured */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="mb-10">
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-slate-900 dark:text-slate-100 mb-3 leading-tight">
            Web Development,{" "}
            <span className="text-sky-600 dark:text-sky-400">Deeply Explored</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            In-depth articles on Next.js, TypeScript, React, and the craft of building fast, maintainable web applications.
          </p>
        </div>

        {featured && <HeroPost post={featured} />}
      </section>

      {/* Tags strip */}
      {tags.length > 0 && <TagsStrip tags={tags} />}

      {/* Recent posts grid */}
      {recentPosts.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14" aria-label="Recent articles">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-slate-100">
              Recent Articles
            </h2>
            <Link
              href="/search"
              className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <Search className="w-4 h-4" /> Search all posts
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          {allPosts.length > 7 && (
            <div className="text-center mt-10">
              <Link
                href="/search"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 font-medium text-sm transition-colors"
              >
                View all {allPosts.length} articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>
      )}

      {/* Author blurb + Newsletter */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 grid md:grid-cols-2 gap-6">
        <AuthorBlurb />
        <NewsletterCTA />
      </section>
    </>
  );
}

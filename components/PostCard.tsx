import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import TagBadge from "./TagBadge";
import type { PostMeta } from "@/types/post";

interface PostCardProps {
  post: PostMeta;
  variant?: "default" | "compact";
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostCard({ post, variant = "default" }: PostCardProps) {
  if (variant === "compact") {
    return (
      <Link
        href={"/blog/" + post.slug}
        className="group flex gap-4 py-4 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/50 -mx-3 px-3 rounded-lg transition-colors"
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-serif font-semibold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2 mb-1">
            {post.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readingTime} min read
            </span>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 flex-shrink-0 mt-1 transition-colors" />
      </Link>
    );
  }

  return (
    <article className="group bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-hover">
      {post.coverImage && (
        <Link href={"/blog/" + post.slug} className="block overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      )}
      <div className="p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} size="sm" />
          ))}
        </div>

        <Link href={"/blog/" + post.slug}>
          <h2 className="font-serif font-bold text-xl text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors mb-2 leading-snug">
            {post.title}
          </h2>
        </Link>

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime} min read
            </span>
          </div>
          <Link
            href={"/blog/" + post.slug}
            className="flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400 hover:gap-2 transition-all"
          >
            Read more
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

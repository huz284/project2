import Link from "next/link";
import type { Post } from "@/lib/demo-data";
import { calculateReadingTime, formatDate, truncateText } from "@/lib/utils";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const readingTime = calculateReadingTime(post.content);

  if (featured) {
    return (
      <article className="card-lg overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-blue-50 via-white to-amber-50 dark:from-blue-950 dark:via-gray-900 dark:to-amber-950" />
        <div className="space-y-4 p-6">
          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              Featured
            </span>
            {post.category ? <span>{post.category}</span> : null}
          </div>
          <Link href={`/blog/${post.slug}`} className="no-underline">
            <h2 className="text-3xl text-gray-900 transition-colors hover:text-blue-600 dark:text-white">
              {post.title}
            </h2>
          </Link>
          <p className="text-gray-600 dark:text-gray-400">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>{formatDate(post.createdAt)}</span>
            <span>{readingTime} min read</span>
            <span>{post.likes?.length ?? 0} likes</span>
            <span>{post.comments?.length ?? 0} comments</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card p-5">
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
          <span>{post.category ?? "Article"}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="no-underline">
          <h3 className="text-2xl text-gray-900 transition-colors hover:text-blue-600 dark:text-white">
            {post.title}
          </h3>
        </Link>
        <p className="text-gray-600 dark:text-gray-400">{truncateText(post.excerpt, 140)}</p>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>{post.authorName}</span>
          <span>{readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import Header from "@/components/Header/Header";
import type { Post } from "@/lib/demo-data";
import { calculateReadingTime, formatDate } from "@/lib/utils";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    fetch(`/api/posts?slug=${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setPost(data.post);
        } else {
          setNotFoundError(true);
        }
      })
      .finally(() => setIsLoading(false));
  }, [slug]);

  if (notFoundError) notFound();

  return (
    <>
      <Header />
      <main className="container-main py-16">
        {isLoading ? (
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="skeleton h-8 w-1/3" />
            <div className="skeleton h-16 w-full" />
            <div className="skeleton h-64 w-full" />
          </div>
        ) : post ? (
          <article className="mx-auto max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-300">
              {post.category ?? "Article"}
            </p>
            <h1 className="mb-6 text-gray-900 dark:text-white">{post.title}</h1>
            <div className="mb-10 flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>{post.authorName}</span>
              <span>{formatDate(post.createdAt)}</span>
              <span>{calculateReadingTime(post.content)} min read</span>
            </div>
            <div className="prose-content" dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>
        ) : null}
      </main>
    </>
  );
}

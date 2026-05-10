"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header/Header";
import PostCard from "@/components/PostCard/PostCard";
import type { Post } from "@/lib/demo-data";

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts?status=published&limit=10");
        const data = await response.json();
        if (data.success) {
          setPosts(data.posts);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const featured = posts[0] ?? null;
  const latestPosts = featured ? posts.slice(1) : posts;

  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-stone-50 via-white to-sky-100 py-24 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
          <div className="container-main relative z-10">
            <div className="max-w-3xl space-y-8">
              <p className="text-sm uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">Huzaifa's Blog</p>
              <h1 className="max-w-2xl text-gray-900 dark:text-white">
                Ideas Worth Sharing, Stories Worth Reading.
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
                Explore articles on technology, programming, and the web. Written with passion, published for you.
              </p>
              
              <div className="flex flex-wrap gap-4">
                
                <Link href="/editor" className="btn-secondary no-underline">
                  Open Editor
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container-main py-16">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-gray-900 dark:text-white">Featured</h2>
            <Link href="/blog">See all posts</Link>
          </div>
          {isLoading ? (
            <div className="grid gap-6">
              {[0, 1].map((item) => (
                <div key={item} className="skeleton h-48" />
              ))}
            </div>
          ) : featured ? (
            <PostCard post={featured} featured />
          ) : (
            <div className="card p-6 text-gray-600 dark:text-gray-400">No published posts yet.</div>
          )}
        </section>

        <section className="container-main py-8 pb-20">
          <h2 className="mb-8 text-gray-900 dark:text-white">Latest Posts</h2>
          <div className="grid gap-6">
            {latestPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

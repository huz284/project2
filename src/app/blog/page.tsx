"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header/Header";
import PostCard from "@/components/PostCard/PostCard";
import type { Post } from "@/lib/demo-data";

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/posts?status=published&limit=20")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setPosts(data.posts);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      <Header />
      <main className="container-main py-16">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-300">Blog</p>
          <h1 className="text-gray-900 dark:text-white">Latest writing</h1>
        </div>
        {isLoading ? (
          <div className="grid gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-32" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="card p-6 text-gray-600 dark:text-gray-400">No published posts yet.</div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { postsStore } from "@/lib/posts-store";
import { generateSlug } from "@/lib/utils";
import type { Post } from "@/lib/demo-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "10");
  const search = searchParams.get("search")?.toLowerCase();
  const status = searchParams.get("status") ?? "published";
  const slug = searchParams.get("slug");

  if (slug) {
    const post = postsStore.find((p) => p.slug === slug);
    if (!post) return NextResponse.json({ success: false }, { status: 404 });
    return NextResponse.json({ success: true, post });
  }

  const filtered = postsStore
    .filter((post) => post.status === status)
    .filter((post) => {
      if (!search) return true;
      return (
        post.title.toLowerCase().includes(search) ||
        post.excerpt.toLowerCase().includes(search) ||
        post.category?.toLowerCase().includes(search)
      );
    })
    .slice(0, limit);

  return NextResponse.json({
    success: true,
    posts: filtered,
    pagination: { total: filtered.length, pages: 1, currentPage: 1 },
  });
}

export async function POST(request: NextRequest) {
  const { title, content, excerpt, status } = await request.json();

  if (!title || !content) {
    return NextResponse.json(
      { success: false, message: "Title and content are required" },
      { status: 400 }
    );
  }

  const post: Post = {
    _id: `post-${Date.now()}`,
    title,
    slug: generateSlug(title),
    excerpt: excerpt || title,
    content: content.startsWith("<") ? content : `<p>${content}</p>`,
    author: { name: "Huzaifa", username: "huzaifa" },
    authorName: "Huzaifa",
    likes: [],
    comments: [],
    createdAt: new Date().toISOString(),
    category: "Article",
    status: status === "published" ? "published" : "draft",
  };

  postsStore.unshift(post);

  return NextResponse.json({ success: true, post }, { status: 201 });
}

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/Post";
import { generateSlug } from "@/lib/utils";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
  } catch {
    return NextResponse.json({ success: false, message: "Database connection failed" }, { status: 500 });
  }
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "10");
  const search = searchParams.get("search")?.toLowerCase();
  const status = searchParams.get("status") ?? "published";
  const slug = searchParams.get("slug");

  if (slug) {
    const post = await Post.findOne({ slug });
    if (!post) return NextResponse.json({ success: false }, { status: 404 });
    return NextResponse.json({ success: true, post });
  }

  const query: Record<string, unknown> = { status };
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } },
    ];
  }

  try {
    const posts = await Post.find(query).sort({ createdAt: -1 }).limit(limit);
    return NextResponse.json({
      success: true,
      posts,
      pagination: { total: posts.length, pages: 1, currentPage: 1 },
    });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  if (!token) {
    return NextResponse.json({ success: false, message: "Login required" }, { status: 401 });
  }

  try {
    await connectDB();
  } catch {
    return NextResponse.json({ success: false, message: "Database connection failed" }, { status: 500 });
  }

  const { title, content, excerpt, status } = await request.json();

  if (!title || !content) {
    return NextResponse.json({ success: false, message: "Title and content are required" }, { status: 400 });
  }

  try {
    const post = await Post.create({
      title,
      slug: generateSlug(title) + "-" + Date.now(),
      excerpt: excerpt || title,
      content: content.startsWith("<") ? content : `<p>${content}</p>`,
      authorName: "Huzaifa",
      status: status === "published" ? "published" : "draft",
    });
    return NextResponse.json({ success: true, post }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to save post" }, { status: 500 });
  }
}

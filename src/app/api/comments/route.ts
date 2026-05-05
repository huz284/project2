import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { content, postId } = await request.json();

  if (!content || !postId) {
    return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    comment: {
      _id: `comment-${Date.now()}`,
      content,
      postId,
      authorName: "Huzaifa",
      createdAt: new Date().toISOString(),
    },
  });
}

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { postId } = await request.json();

  if (!postId) {
    return NextResponse.json({ success: false, message: "Post ID is required" }, { status: 400 });
  }

  return NextResponse.json({ success: true, message: "Like recorded in demo mode." });
}

export async function DELETE() {
  return NextResponse.json({ success: true, message: "Like removed in demo mode." });
}

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 });
  }

  const response = NextResponse.json({
    success: true,
    user: {
      id: "author-1",
      email,
      name: "Huzaifa",
      username: "huzaifa",
      role: "author",
    },
  });

  response.cookies.set("auth_token", "demo-author-session", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

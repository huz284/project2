import { NextRequest, NextResponse } from "next/server";
import { validateEmail, validatePassword } from "@/lib/utils";

export async function POST(request: NextRequest) {
  const { email, password, name, username } = await request.json();

  if (!email || !password || !name || !username) {
    return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
  }

  if (!validateEmail(email)) {
    return NextResponse.json({ success: false, message: "Invalid email format" }, { status: 400 });
  }

  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) {
    return NextResponse.json({ success: false, message: passwordCheck.errors[0] }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    message: "Demo registration succeeded. Replace this route with MongoDB persistence next.",
  });
}

import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export interface JWTPayload {
  userId: string;
  email: string;
  role: "reader" | "author" | "admin";
}

export async function hashPassword(password: string) {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
}

export async function comparePasswords(password: string, hashedPassword: string) {
  return bcryptjs.compare(password, hashedPassword);
}

export function generateToken(payload: JWTPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

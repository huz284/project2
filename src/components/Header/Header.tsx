"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { user, isLoading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/90">
      <div className="container-main flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            H
          </div>
          <div>
            <p className="font-playfair text-xl font-bold text-gray-900 dark:text-white">HuzaifasBlog</p>
            <p className="text-xs text-gray-500 dark:text-gray-400"></p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/editor">Editor</Link>
        </nav>

        <div className="flex items-center gap-3 text-sm">
          {isLoading ? (
            <span className="text-gray-500 dark:text-gray-400">Checking session...</span>
          ) : user ? (
            <>
              <Link href="/dashboard" className="rounded-full bg-gray-100 px-3 py-2 no-underline dark:bg-gray-900">
                {user.name}
              </Link>
              <button type="button" onClick={logout} className="btn-ghost btn-small">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost btn-small no-underline">
                Login
              </Link>
              <Link href="/register" className="btn-primary btn-small no-underline">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

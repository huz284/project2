"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header/Header";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("author@example.com");
  const [password, setPassword] = useState("Password1");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!data.success) {
        setError(data.message ?? "Login failed");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-stone-50 to-blue-50 px-4 dark:from-gray-950 dark:to-gray-900">
        <div className="card-lg w-full max-w-md p-8">
          <div className="mb-8 space-y-2 text-center">
            <h1 className="text-gray-900 dark:text-white">Welcome back</h1>
            <p className="text-gray-600 dark:text-gray-400">Use the demo author account to test the rebuilt flow.</p>
          </div>

          {error ? <div className="bg-error mb-4 rounded-lg p-3 text-error">{error}</div> : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="input-primary"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input-primary"
              required
            />
            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

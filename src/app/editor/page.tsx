"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header/Header";
import RichTextEditor from "@/components/Editor/RichTextEditor";

export default function EditorPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success) {
          router.replace("/login");
        } else {
          setAuthChecked(true);
        }
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  if (!authChecked) return null;

  const handleSubmit = async () => {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, excerpt, content, status }),
      });

      const data = await response.json();
      if (!data.success) {
        setMessage(data.message ?? "Unable to save post");
        return;
      }

      setMessage(`Post "${data.post.title}" saved successfully!`);
      setTitle("");
      setExcerpt("");
      setContent("");
      setStatus("draft");
      
      setTimeout(() => {
        router.push("/blog");
        router.refresh();
      }, 1500);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="bg-gradient-to-br from-stone-50 to-blue-50 py-16 dark:from-gray-950 dark:to-gray-900">
        <div className="container-main">
          <div className="card-lg mx-auto max-w-4xl p-8">
            <div className="mb-8 space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-300">Editor</p>
              <h1 className="text-gray-900 dark:text-white">Write a new post</h1>
            </div>

            {message ? <div className="bg-info mb-6 rounded-lg p-3 text-info">{message}</div> : null}

            <div className="space-y-6">
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Post title"
                className="input-primary text-lg"
              />
              <textarea
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                placeholder="Short excerpt"
                className="input-primary min-h-28 resize-y"
              />
              <RichTextEditor value={content} onChange={setContent} />

              <div className="flex flex-wrap gap-6 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={status === "draft"}
                    onChange={() => setStatus("draft")}
                  />
                  Draft
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={status === "published"}
                    onChange={() => setStatus("published")}
                  />
                  Published
                </label>
              </div>

              <button type="button" onClick={handleSubmit} disabled={isLoading} className="btn-primary">
                {isLoading ? "Saving..." : "Save Post"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

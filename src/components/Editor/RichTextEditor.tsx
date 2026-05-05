"use client";

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700">
      <div className="border-b border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400">
        Simple editor mode is active while the project structure is being rebuilt.
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Write your post here..."
        className="min-h-80 w-full resize-y bg-white p-4 text-gray-900 outline-none dark:bg-gray-950 dark:text-white"
      />
    </div>
  );
}

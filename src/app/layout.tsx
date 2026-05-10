import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "HuzaifasBlog",
  description: "Modern blog starter built with Next.js and TypeScript.",
  icons: { icon: [] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

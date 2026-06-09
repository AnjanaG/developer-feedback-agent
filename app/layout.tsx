import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Developer Feedback Agent",
  description:
    "Ingest developer feedback from multiple sources. Cluster themes. Get a prioritized PM brief.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0a0a]">{children}</body>
    </html>
  );
}

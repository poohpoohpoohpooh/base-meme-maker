import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Base Meme Maker | Create Base-styled memes",
  description:
    "Upload an image, add meme text, apply a Base blue frame, and download a share-ready PNG.",
  applicationName: "Base Meme Maker",
  openGraph: {
    title: "Base Meme Maker",
    description:
      "Create Base-styled memes in your browser and export them as PNG images.",
    type: "website",
  },
  other: {
    "base:app_id": "69f83c26e118a89c0eb726be",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-950">{children}</body>
    </html>
  );
}

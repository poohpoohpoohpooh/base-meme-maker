import type { Metadata } from "next";
import { headers } from "next/headers";
import { cookieToInitialState } from "wagmi";
import "./globals.css";
import { Providers } from "./providers";
import { getConfig } from "./wagmi";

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
    "talentapp:project_verification":
      "bf0d638ac3a410f70d1154529eb916a7fe7d502da65342f19e42ddfceae2186b1239808ac96d9b428c6cc397affd89df393a7ea88bf97d47b006444fbeec20e2",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialState = cookieToInitialState(
    getConfig(),
    (await headers()).get("cookie"),
  );

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-950">
        <Providers initialState={initialState}>{children}</Providers>
      </body>
    </html>
  );
}

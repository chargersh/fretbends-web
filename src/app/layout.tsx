import type { Metadata } from "next";

import "./globals.css";
import "@/components/ui/shadcn.css";

export const metadata: Metadata = {
  title: "Fretbends Creator Kit | Make 3D guitar and bass reels",
  description:
    "Make 3D guitar and bass reels from play-alongs with moving tabs. Fretbends syncs the notes to the recording. Get the Creator Kit and course for $39.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {["anton", "figtree"].map((name) => (
          <link
            key={name}
            rel="preload"
            href={`/fonts/${name}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}

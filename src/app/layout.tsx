import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sandeep | Full Stack Developer",
  description: "Full Stack Web Developer specializing in MERN, AI Integration, and production-ready applications.",
  keywords: "Full Stack Developer, MERN, React, Node.js, Next.js, AI, MongoDB",
  authors: [{ name: "Sandeep" }],
  openGraph: {
    title: "Sandeep | Full Stack Developer",
    description: "Full Stack Web Developer – MERN · AI Integration · Production Apps",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Music Shelf",
  description: "Share Your Playlist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shih Siang Yan | Product-Focused Software Engineer",
  description:
    "Professional landing page for Shih Siang Yan, showcasing product engineering work, modern frontend craft, and selected projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

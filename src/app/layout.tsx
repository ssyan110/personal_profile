import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adam Yan | AI Transformation Lead",
  description:
    "Live resume for Adam Yan, AI Transformation Lead focused on machine learning, data science, digital marketing, and business transformation.",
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

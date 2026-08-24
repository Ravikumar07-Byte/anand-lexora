import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANAND LEXORA | Where English Becomes Easy",
  description:
    "ANAND LEXORA is an English learning platform for Classes 8–10, helping students learn, practise and express English with confidence.",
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
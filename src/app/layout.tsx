import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EnoSyntax — Interactive Coding Fundamentals",
    template: "%s | EnoSyntax",
  },
  description:
    "Learn coding fundamentals by comparing syntax across 15+ languages. Variables, loops, functions, algorithms, and more. Built for students, juniors, and working programmers.",
  keywords: [
    "programming",
    "syntax",
    "learn to code",
    "coding fundamentals",
    "algorithm",
    "javascript",
    "python",
    "java",
    "go",
    "rust",
    "typescript",
  ],
  openGraph: {
    title: "EnoSyntax — Interactive Coding Fundamentals",
    description:
      "Compare syntax across 15+ languages. Learn variables, loops, functions, algorithms, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

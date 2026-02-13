import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Next.js Blog Platform",
  description: "A high-performance blog platform built with Next.js and MDX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
          {children}
        </main>
        <footer className="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-gray-500">
          © {new Date().getFullYear()} My Blog. Built with Next.js & MDX.
        </footer>
      </body>
    </html>
  );
}

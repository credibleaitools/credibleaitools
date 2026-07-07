import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CredibleAI Tools — Discover the Best AI Tools",
  description:
    "A curated directory of AI tools across categories: chatbots, image generation, productivity, research, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[color:var(--bg)]/90 border-b border-[color:var(--border)]">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-[color:var(--accent)] flex items-center justify-center font-bold text-white">
            C
          </span>
          <span className="font-semibold tracking-tight">CredibleAI Tools</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[color:var(--text-muted)]">
          <Link href="/tools" className="hover:text-white transition-colors">
            All Tools
          </Link>
          <Link href="/pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </nav>
        <Link
          href="/submit"
          className="btn-primary text-sm px-4 py-2 shrink-0"
        >
          Submit a Tool
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--border)] mt-16">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[color:var(--text-muted)]">
        <p>© {new Date().getFullYear()} CredibleAI Tools. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          <Link href="/submit" className="hover:text-white transition-colors">Submit a Tool</Link>
        </div>
      </div>
    </footer>
  );
}

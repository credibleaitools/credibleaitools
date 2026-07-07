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
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color:var(--bg)]/80 border-b border-[color:var(--border-soft)]">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[color:var(--accent)] to-[#6153E0] flex items-center justify-center font-bold text-white text-sm shadow-[0_4px_14px_-4px_var(--accent-glow)]">
            C
          </span>
          <span className="font-semibold tracking-tight">CredibleAI Tools</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[color:var(--text-muted)]">
          <Link href="/tools" className="hover:text-[color:var(--accent)] transition-colors">All Tools</Link>
          <Link href="/pricing" className="hover:text-[color:var(--accent)] transition-colors">Pricing</Link>
          <Link href="/blog" className="hover:text-[color:var(--accent)] transition-colors">Blog</Link>
          <Link href="/about" className="hover:text-[color:var(--accent)] transition-colors">About</Link>
          <Link href="/contact" className="hover:text-[color:var(--accent)] transition-colors">Contact</Link>
        </nav>
        <Link href="/submit" className="btn-primary text-sm px-4 py-2.5 shrink-0">
          Submit a Tool
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--border-soft)] mt-16">
      <div className="max-w-6xl mx-auto px-5 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[color:var(--accent)] to-[#6153E0] flex items-center justify-center font-bold text-white text-sm">
              C
            </span>
            <span className="font-semibold">CredibleAI Tools</span>
          </div>
          <p className="text-sm text-[color:var(--text-dim)] mt-3 leading-relaxed">
            Your trusted source for discovering and comparing the best AI
            tools for every need.
          </p>
        </div>
        <FooterCol
          title="Explore"
          links={[
            { label: "All Tools", href: "/tools" },
            { label: "Pricing", href: "/pricing" },
            { label: "Blog", href: "/blog" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { label: "About Us", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Submit a Tool", href: "/submit" },
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
          ]}
        />
      </div>
      <div className="border-t border-[color:var(--border-soft)]">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[color:var(--text-dim)]">
          <p>© {new Date().getFullYear()} CredibleAI Tools. All rights reserved.</p>
          <p>Powered by CredoRank</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-medium mb-3">{title}</p>
      <ul className="space-y-2 text-sm text-[color:var(--text-dim)]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-[color:var(--text)] transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

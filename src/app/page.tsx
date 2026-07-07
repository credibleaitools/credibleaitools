import Link from "next/link";
import { getTools, sortByPlan } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";

export default async function Home() {
  const tools = await getTools();
  const featured = sortByPlan(tools).slice(0, 8);
  const categories = Array.from(new Set(tools.map((t) => t.category)));

  return (
    <div>
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-14 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl mx-auto">
          Find the right AI tool, without the guesswork
        </h1>
        <p className="text-[color:var(--text-muted)] mt-4 max-w-xl mx-auto">
          A curated directory of AI tools across chatbots, image generation,
          productivity, research, and more — reviewed and organized so you
          don&apos;t have to dig through hype.
        </p>
        <form action="/tools" className="mt-8 max-w-lg mx-auto flex gap-2">
          <input
            type="text"
            name="q"
            placeholder="Search tools, e.g. image generation"
            className="flex-1 bg-[color:var(--bg-card)] border border-[color:var(--border)] rounded-lg px-4 py-3 text-sm outline-none focus:border-[color:var(--accent)]"
          />
          <button type="submit" className="btn-primary px-5 py-3 text-sm">
            Search
          </button>
        </form>
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {categories.slice(0, 6).map((c) => (
            <Link
              key={c}
              href={`/tools?category=${encodeURIComponent(c)}`}
              className="pill px-3 py-1.5"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Featured tools</h2>
          <Link href="/tools" className="text-sm text-[color:var(--ice)] hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <section className="border-t border-[color:var(--border)]">
        <div className="max-w-6xl mx-auto px-5 py-16 text-center">
          <h2 className="text-2xl font-semibold">Have a tool worth listing?</h2>
          <p className="text-[color:var(--text-muted)] mt-2 max-w-md mx-auto">
            Submit it for free, or get a Standard or Featured placement for
            more visibility.
          </p>
          <Link href="/submit" className="btn-primary inline-block mt-6 px-6 py-3 text-sm">
            Submit a Tool
          </Link>
        </div>
      </section>
    </div>
  );
}

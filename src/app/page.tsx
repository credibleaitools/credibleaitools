import Link from "next/link";
import { getTools, sortByPlan } from "@/lib/tools";
import { categoryIcon } from "@/lib/icons";
import ToolCard from "@/components/ToolCard";

export default async function Home() {
  const tools = await getTools();
  const featured = sortByPlan(tools).slice(0, 8);
  const categoryCounts = tools.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.keys(categoryCounts).sort(
    (a, b) => categoryCounts[b] - categoryCounts[a]
  );
  const trending = [...tools]
    .sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0))
    .slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-2 pill px-4 py-1.5 mb-6">
          ✨ Curated AI Tools Directory
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-[1.1]">
          Find the right <span className="gradient-text">AI tool</span>,
          without the guesswork
        </h1>
        <p className="text-[color:var(--text-muted)] mt-5 max-w-xl mx-auto text-lg">
          Discover, compare, and explore AI tools trusted by creators,
          businesses, and students &mdash; reviewed and organized so you skip
          the hype.
        </p>

        <form action="/tools" className="mt-9 max-w-lg mx-auto flex gap-2">
          <input
            type="text"
            name="q"
            placeholder="Search tools, e.g. image generation"
            className="flex-1 bg-[color:var(--bg-card)] border border-[color:var(--border)] rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[color:var(--accent)]"
          />
          <button type="submit" className="btn-primary px-6 py-3.5 text-sm">
            Search
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          <Link href="/tools" className="pill px-3 py-1.5">All</Link>
          <Link href="/tools?pricing=Free" className="pill px-3 py-1.5">Free</Link>
          <Link href="/tools?pricing=Paid" className="pill px-3 py-1.5">Paid</Link>
          {categories.slice(0, 4).map((c) => (
            <Link key={c} href={`/tools?category=${encodeURIComponent(c)}`} className="pill px-3 py-1.5">
              {categoryIcon(c)} {c}
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-center gap-8 md:gap-14 mt-14 flex-wrap">
          <Stat value={`${tools.length}+`} label="AI Tools" />
          <div className="stat-divider h-10 hidden md:block" />
          <Stat value={`${categories.length}+`} label="Categories" />
          <div className="stat-divider h-10 hidden md:block" />
          <Stat value="Free" label="To Explore" />
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <SectionHeader emoji="⭐" title="Featured AI Tools" href="/tools" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <SectionHeader emoji="🗂️" title="Browse by Category" href="/tools" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((c) => (
            <Link key={c} href={`/tools?category=${encodeURIComponent(c)}`} className="card p-5 flex flex-col gap-2">
              <span className="text-2xl">{categoryIcon(c)}</span>
              <span className="font-medium text-sm">{c}</span>
              <span className="text-xs text-[color:var(--text-dim)]">
                {categoryCounts[c]} tool{categoryCounts[c] !== 1 ? "s" : ""}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA banner - dark section */}
      <section className="dark-section py-16 my-4">
        <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold text-[color:var(--ice)] tracking-wide">🚀 GET DISCOVERED</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Have an AI tool worth listing?</h2>
            <p className="text-muted-dark mt-2 max-w-md">
              Get in front of people actively searching for tools like yours.
              Free listing available, Featured spots from ₹999.
            </p>
          </div>
          <Link href="/submit" className="btn-primary px-7 py-3.5 text-sm whitespace-nowrap">
            Submit Your Tool →
          </Link>
        </div>
      </section>

      {/* Trending */}
      {trending.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pb-20">
          <SectionHeader emoji="🔥" title="Trending This Week" href="/tools" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {trending.map((tool, i) => (
              <Link key={tool.id} href={`/tools/${tool.slug}`} className="card px-5 py-4 flex items-center gap-4">
                <span className="text-lg font-bold text-[color:var(--text-dim)] w-7">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="icon-tile w-10 h-10 flex items-center justify-center text-base">
                  {categoryIcon(tool.category)}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{tool.name}</p>
                  <p className="text-xs text-[color:var(--text-dim)] truncate">{tool.category}</p>
                </div>
                <span className="pill px-2.5 py-1 text-xs shrink-0">{tool.pricing}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Why us - dark section */}
      <section className="dark-section py-20 mt-4">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold">Why CredibleAI Tools?</h2>
            <p className="text-muted-dark mt-2 max-w-lg mx-auto">
              Your most trusted source for discovering, comparing, and choosing
              the best AI tools for every need.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <WhyCard icon="🛡️" title="Curated Quality" desc="Every tool is handpicked and reviewed before listing." />
            <WhyCard icon="🚀" title="Fast Discovery" desc="Find the right tool instantly with search and filters." />
            <WhyCard icon="🔄" title="Always Updated" desc="New tools added regularly so you never miss what's trending." />
            <WhyCard icon="⭐" title="Verified Listings" desc="Clear pricing and categories, no guesswork." />
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl md:text-3xl font-bold gradient-text">{value}</p>
      <p className="text-xs text-[color:var(--text-dim)] mt-1 uppercase tracking-wide">{label}</p>
    </div>
  );
}

function SectionHeader({ emoji, title, href }: { emoji: string; title: string; href: string }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <span>{emoji}</span> {title}
      </h2>
      <Link href={href} className="text-sm text-[color:var(--ice)] hover:underline">
        View all →
      </Link>
    </div>
  );
}

function WhyCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="dark-card p-5 text-center flex flex-col items-center gap-2">
      <span className="w-12 h-12 flex items-center justify-center text-xl rounded-xl bg-white/5 border border-white/10">
        {icon}
      </span>
      <p className="font-medium text-sm mt-1">{title}</p>
      <p className="text-xs text-muted-dark leading-relaxed">{desc}</p>
    </div>
  );
}

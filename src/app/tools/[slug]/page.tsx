import Link from "next/link";
import { notFound } from "next/navigation";
import { getToolBySlug, getTools } from "@/lib/tools";

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) notFound();

  const allTools = await getTools();
  const related = allTools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <Link href="/tools" className="text-sm text-[color:var(--text-muted)] hover:underline">
        ← Back to all tools
      </Link>

      <div className="flex items-start gap-4 mt-6">
        <div className="w-16 h-16 rounded-xl bg-[color:var(--bg-elevated)] flex items-center justify-center text-2xl font-semibold text-[color:var(--ice)] shrink-0">
          {tool.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold">{tool.name}</h1>
            {tool.plan === "featured" && <span className="pill active px-2.5 py-1">Featured</span>}
          </div>
          <p className="text-[color:var(--text-muted)] mt-1">{tool.tagline}</p>
          <div className="flex gap-2 mt-3">
            <span className="pill px-2.5 py-1">{tool.category}</span>
            <span className="pill px-2.5 py-1">{tool.pricing}</span>
          </div>
        </div>
        <a
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn-primary px-5 py-2.5 text-sm shrink-0"
        >
          Visit Website ↗
        </a>
      </div>

      <div className="card p-6 mt-8">
        <h2 className="font-semibold mb-2">About {tool.name}</h2>
        <p className="text-[color:var(--text-muted)] leading-relaxed">
          {tool.description}
        </p>
      </div>

      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="font-semibold mb-4">More in {tool.category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link key={r.id} href={`/tools/${r.slug}`} className="card p-4">
                <p className="font-medium">{r.name}</p>
                <p className="text-sm text-[color:var(--text-muted)] mt-1 line-clamp-2">
                  {r.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

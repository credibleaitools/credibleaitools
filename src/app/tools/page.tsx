import { getTools, getCategories } from "@/lib/tools";
import ToolsExplorer from "@/components/ToolsExplorer";

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [tools, categories] = await Promise.all([getTools(), getCategories()]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-2">All Tools</h1>
      <p className="text-[color:var(--text-muted)] mb-8">
        Browse {tools.length} AI tools across {categories.length} categories.
      </p>
      <ToolsExplorer
        tools={tools}
        categories={categories}
        initialQuery={params.q || ""}
        initialCategory={params.category || ""}
      />
    </div>
  );
}

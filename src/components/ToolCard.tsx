import Link from "next/link";
import type { Tool } from "@/lib/types";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="card p-5 flex flex-col gap-3 h-full"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="w-11 h-11 rounded-lg bg-[color:var(--bg-elevated)] flex items-center justify-center font-semibold text-[color:var(--ice)]">
          {tool.name.charAt(0)}
        </div>
        {tool.plan === "featured" && (
          <span className="pill active px-2.5 py-1">Featured</span>
        )}
      </div>
      <div>
        <h3 className="font-semibold text-[15px]">{tool.name}</h3>
        <p className="text-sm text-[color:var(--text-muted)] mt-1 line-clamp-2">
          {tool.tagline}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between text-xs text-[color:var(--text-muted)]">
        <span className="pill px-2.5 py-1">{tool.category}</span>
        <span className="pill px-2.5 py-1">{tool.pricing}</span>
      </div>
    </Link>
  );
}

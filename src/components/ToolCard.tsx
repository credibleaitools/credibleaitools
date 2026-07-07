import Link from "next/link";
import type { Tool } from "@/lib/types";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="card p-5 flex flex-col gap-4 h-full group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="icon-tile w-12 h-12 flex items-center justify-center text-lg font-bold text-[color:var(--ice)] group-hover:border-[color:var(--accent)] transition-colors">
          {tool.name.charAt(0)}
        </div>
        {tool.plan === "featured" && (
          <span className="badge-sponsored px-2.5 py-1">Sponsored</span>
        )}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-[15px] group-hover:text-[color:var(--ice)] transition-colors">
          {tool.name}
        </h3>
        <p className="text-sm text-[color:var(--text-muted)] mt-1.5 line-clamp-2 leading-relaxed">
          {tool.tagline}
        </p>
      </div>
      <div className="flex items-center justify-between text-xs pt-3 border-t border-[color:var(--border-soft)]">
        <span className="text-[color:var(--text-dim)]">{tool.category}</span>
        <span className="pill px-2.5 py-1">{tool.pricing}</span>
      </div>
    </Link>
  );
}

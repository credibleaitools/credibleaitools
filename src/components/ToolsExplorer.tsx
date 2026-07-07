"use client";

import { useMemo, useState } from "react";
import type { Tool, PricingType } from "@/lib/types";
import ToolCard from "./ToolCard";
import { sortByPlan } from "@/lib/tools";

const PRICING_OPTIONS: PricingType[] = ["Free", "Freemium", "Paid", "Free Trial"];

export default function ToolsExplorer({
  tools,
  categories,
  initialQuery = "",
  initialCategory = "",
}: {
  tools: Tool[];
  categories: string[];
  initialQuery?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [pricing, setPricing] = useState<PricingType | "">("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = tools.filter((t) => {
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      const matchesCategory = !category || t.category === category;
      const matchesPricing = !pricing || t.pricing === pricing;
      return matchesQuery && matchesCategory && matchesPricing;
    });
    return sortByPlan(result);
  }, [tools, query, category, pricing]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools..."
          className="flex-1 bg-[color:var(--bg-card)] border border-[color:var(--border)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[color:var(--accent)]"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={() => setCategory("")}
          className={`pill px-3 py-1.5 ${category === "" ? "active" : ""}`}
        >
          All Categories
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`pill px-3 py-1.5 ${category === c ? "active" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setPricing("")}
          className={`pill px-3 py-1.5 ${pricing === "" ? "active" : ""}`}
        >
          Any Pricing
        </button>
        {PRICING_OPTIONS.map((p) => (
          <button
            key={p}
            onClick={() => setPricing(p)}
            className={`pill px-3 py-1.5 ${pricing === p ? "active" : ""}`}
          >
            {p}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-[color:var(--text-muted)] text-sm">
          No tools match your filters yet. Try clearing a filter.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}

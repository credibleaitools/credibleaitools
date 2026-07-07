import type { Tool } from "./types";
import seed from "@/data/tools.json";

const AIRTABLE_BASE = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE = process.env.AIRTABLE_TABLE_NAME || "Tools";
const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN;

type AirtableRecord = {
  id: string;
  fields: Record<string, unknown>;
};

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function recordToTool(record: AirtableRecord): Tool {
  const f = record.fields as Record<string, string | number | boolean | undefined>;
  const name = (f.Name as string) || "Untitled Tool";
  return {
    id: record.id,
    name,
    slug: (f.Slug as string) || slugify(name),
    tagline: (f.Tagline as string) || "",
    description: (f.Description as string) || "",
    category: (f.Category as string) || "Other",
    pricing: (f.Pricing as Tool["pricing"]) || "Free",
    website: (f.Website as string) || "#",
    logo: f.Logo as string | undefined,
    featured: Boolean(f.Featured),
    plan: (f.Plan as Tool["plan"]) || "free",
    upvotes: Number(f.Upvotes) || 0,
  };
}

// Cache for 5 minutes during a running server session
let cache: { data: Tool[]; ts: number } | null = null;
const CACHE_MS = 5 * 60 * 1000;

export async function getTools(): Promise<Tool[]> {
  if (cache && Date.now() - cache.ts < CACHE_MS) {
    return cache.data;
  }

  if (AIRTABLE_BASE && AIRTABLE_TOKEN) {
    try {
      const res = await fetch(
        `https://api.airtable.com/v0/${AIRTABLE_BASE}/${encodeURIComponent(
          AIRTABLE_TABLE
        )}?pageSize=100`,
        {
          headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
          next: { revalidate: 300 },
        }
      );
      if (!res.ok) throw new Error(`Airtable error ${res.status}`);
      const json = await res.json();
      const tools = (json.records as AirtableRecord[]).map(recordToTool);
      cache = { data: tools, ts: Date.now() };
      return tools;
    } catch (err) {
      console.error("Airtable fetch failed, falling back to seed data:", err);
    }
  }

  // Fallback: local seed data (works with zero setup)
  const tools = seed as Tool[];
  cache = { data: tools, ts: Date.now() };
  return tools;
}

export async function getToolBySlug(slug: string): Promise<Tool | undefined> {
  const tools = await getTools();
  return tools.find((t) => t.slug === slug);
}

export async function getCategories(): Promise<string[]> {
  const tools = await getTools();
  return Array.from(new Set(tools.map((t) => t.category))).sort();
}

const planWeight: Record<Tool["plan"], number> = {
  featured: 0,
  standard: 1,
  free: 2,
};

export function sortByPlan(tools: Tool[]): Tool[] {
  return [...tools].sort((a, b) => planWeight[a.plan] - planWeight[b.plan]);
}

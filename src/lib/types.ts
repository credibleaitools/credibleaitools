export type PricingType = "Free" | "Freemium" | "Paid" | "Free Trial";

export type Tool = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  pricing: PricingType;
  website: string;
  logo?: string;
  featured: boolean;
  plan: "free" | "standard" | "featured";
  upvotes?: number;
};

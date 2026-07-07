const ICONS: Record<string, string> = {
  "Chatbots": "🤖",
  "Chatbots & Assistants": "🤖",
  "Image Generation": "🎨",
  "Image & Video": "🎨",
  "Coding": "💻",
  "Coding Assistants": "💻",
  "Marketing": "📢",
  "Productivity": "⚡",
  "Search & Research": "🔬",
  "Research & Analytics": "🔬",
  "Design": "🖌️",
  "Business": "💰",
  "Audio": "🎵",
  "Writing": "✍️",
  "Other": "✨",
};

export function categoryIcon(category: string): string {
  return ICONS[category] || "✨";
}

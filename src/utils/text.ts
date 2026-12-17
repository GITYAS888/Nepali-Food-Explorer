// "Momo (food)" -> "Momo"
export function cleanTitle(title: string): string {
  return title.replace(/\s*\([^)]*\)\s*$/, '').trim() || title;
}

// capitalise the first letter (Wikipedia descriptions are lower case)
export function capitalize(text: string): string {
  return text.length === 0 ? text : text.charAt(0).toUpperCase() + text.slice(1);
}

// split intro into first sentence (lead) and the rest
export function splitLead(summary: string): { lead: string; rest: string } {
  const text = summary.trim();
  const match = text.match(/^([\s\S]+?[.!?])(\s+|$)/);
  if (!match) {
    return { lead: text, rest: '' };
  }
  return { lead: match[1].trim(), rest: text.slice(match[0].length).trim() };
}
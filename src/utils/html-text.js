// The CMS editor saves HTML with a non-breaking space between every word,
// which stops lines from wrapping between words.
export const normalizeSpaces = (html = "") =>
  String(html ?? "").replace(/&nbsp;|\u00a0/g, " ");

// For places that can only show text: cards, page headers and meta tags
export const htmlToPlainText = (html = "") =>
  normalizeSpaces(html)
    .replace(/<\/(p|div|li|h[1-6])>|<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

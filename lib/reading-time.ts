export function estimateReadingTimeMinutes(
  content: string,
  wordsPerMinute = 200
): number {
  const plainText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plainText) return 1;

  const wordCount = plainText.split(' ').length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}
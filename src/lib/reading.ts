export function readingMinutes(body: string | undefined) {
  const words = (body ?? '')
    .replace(/[#*_`>\-\[\]\(\)]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function readingLabel(body: string | undefined) {
  const minutes = readingMinutes(body);
  return `${minutes} min read`;
}

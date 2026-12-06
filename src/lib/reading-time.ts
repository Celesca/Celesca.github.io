const THAI_CHAR = /[฀-๿]/g;
const THAI_CHARS_PER_MIN = 500;
const EN_WORDS_PER_MIN = 225;

/** Estimated reading minutes. Thai has no spaces between words, so it is counted by character. */
export function readingTime(text: string): number {
  const thaiChars = text.match(THAI_CHAR)?.length ?? 0;
  const enWords = text.replace(THAI_CHAR, " ").split(/\s+/).filter(Boolean).length;
  const minutes = thaiChars / THAI_CHARS_PER_MIN + enWords / EN_WORDS_PER_MIN;
  return Math.max(1, Math.ceil(minutes));
}

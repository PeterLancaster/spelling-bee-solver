import wordFreqs from '../data/words.json';

export interface SolvedWord {
  word: string;
  freq: number;
  isPangram: boolean;
  unlikely: boolean;
}

// Words with corpus frequency below this threshold are flagged as unlikely.
// Corpus median is ~34; words at ≤3 appeared very rarely in the OpenSubtitles
// corpus and are much less likely to be accepted by Spelling Bee.
const UNLIKELY_THRESHOLD = 4;

const words = wordFreqs as Record<string, number>;

export function isPangram(word: string, letters: string[]): boolean {
  const wordLetters = new Set(word);
  for (const l of letters) {
    if (!wordLetters.has(l)) return false;
  }
  return true;
}

export function solve(letters: string[], centerLetter: string): SolvedWord[] {
  const letterSet = new Set(letters);

  const results: SolvedWord[] = [];

  for (const word in words) {
    // Must contain center letter
    if (!word.includes(centerLetter)) continue;
    // Must only use allowed letters
    let valid = true;
    for (const ch of word) {
      if (!letterSet.has(ch)) { valid = false; break; }
    }
    if (!valid) continue;

    const freq = words[word];
    results.push({
      word,
      freq,
      isPangram: isPangram(word, letters),
      unlikely: freq < UNLIKELY_THRESHOLD,
    });
  }

  // Sort: pangrams first, then by frequency descending, then alphabetically
  results.sort((a, b) => {
    if (a.isPangram !== b.isPangram) return a.isPangram ? -1 : 1;
    if (a.freq !== b.freq) return b.freq - a.freq;
    return a.word.localeCompare(b.word);
  });

  return results;
}

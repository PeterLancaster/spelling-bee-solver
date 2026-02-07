#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Step 1: Build a set of valid English words from the macOS dictionary
const dictRaw = readFileSync('/usr/share/dict/words', 'utf-8');
const dictWords = new Set();
for (const w of dictRaw.split('\n')) {
  if (w) dictWords.add(w.toLowerCase());
}
console.log(`Loaded ${dictWords.size} dictionary words`);

// Step 2: Parse corpus frequencies from hermitdave/FrequencyWords (OpenSubtitles 2018)
// Download first: curl -sL https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_full.txt -o /tmp/en_full.txt
const corpusRaw = readFileSync('/tmp/en_full.txt', 'utf-8');
const lines = corpusRaw.split('\n');

const result = {};

for (const line of lines) {
  const spaceIdx = line.lastIndexOf(' ');
  if (spaceIdx === -1) continue;
  const word = line.slice(0, spaceIdx);
  const freq = parseInt(line.slice(spaceIdx + 1), 10);
  if (!word || isNaN(freq)) continue;
  // Must be lowercase and alpha-only
  if (!/^[a-z]+$/.test(word)) continue;
  // Must be 4+ letters
  if (word.length < 4) continue;
  // Must use ≤7 distinct letters
  if (new Set(word).size > 7) continue;
  // Must exist in the English dictionary
  if (!dictWords.has(word)) continue;
  result[word] = freq;
}

const outPath = resolve(__dirname, '..', 'src', 'data', 'words.json');
writeFileSync(outPath, JSON.stringify(result));

const count = Object.keys(result).length;
const freqs = Object.values(result).sort((a, b) => a - b);
console.log(`Wrote ${count} words to ${outPath}`);
console.log(`Freq range: ${freqs[0]} - ${freqs[freqs.length - 1]}`);
console.log(`Median freq: ${freqs[Math.floor(freqs.length / 2)]}`);

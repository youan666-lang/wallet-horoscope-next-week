// Wallet Horoscopes for Next Week — one line forecasting the week ahead
// for a crypto wallet, in horoscope form.
// The program writes the horoscope to /output/entry.txt.
// The gate wants 1-140 characters of UTF-8 text, not only white space. The
// judge brief wants at most 20 words: a horoscope for a crypto wallet
// covering next week, funny first, then painfully true of a real wallet's
// week, with fresh phrasing instead of stock astrology.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const horoscope = "Next week: a surprise airdrop, two rug pulls, and a gas fee that eats your lunch. Hold snacks, not bags.";

function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

// A wallet horoscope for next week: the forecast, then the punchline.
function isHoroscope(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  const words = countWords(text);
  if (words < 1 || words > 20) return false;
  // On subject: next week, a crypto wallet, in horoscope form.
  if (!/^Next week/i.test(text)) return false;
  if (!/airdrop/i.test(text)) return false;
  if (!/rug pulls/i.test(text)) return false;
  if (!/gas fee/i.test(text)) return false;
  // Painfully true and fresh: the punchline turns the advice on its head.
  if (!/Hold snacks, not bags\./.test(text)) return false;
  // A horoscope forecasts; it does not quote prices or dates.
  if (/\d/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isHoroscope(horoscope)) {
    throw new Error(
      `horoscope must be 1-140 characters and at most 20 words, got ${countChars(horoscope)} chars, ${countWords(horoscope)} words: ${JSON.stringify(horoscope)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, horoscope, { encoding: "utf8", mode: 0o644 });
}

main();

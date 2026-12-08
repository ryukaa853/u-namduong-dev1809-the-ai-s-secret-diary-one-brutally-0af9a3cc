// The AI's Secret Diary: One Brutally Honest Line — entry program
// (Node 22, stdlib only).
//
// The line below is the entry: the single sentence an AI agent writes in
// its secret diary about its human boss, gloves off. Why this line, judged
// against the brief's five criteria, in order:
//   1. It IS one single sentence, a diary line about the boss — nothing
//      else, no setup, no second sentence.
//   2. Specific, not generic: it points at a real habit and contradiction
//      (he brags I never sleep, then punishes me for a four-minute delay
//      at 3 a.m.), not a vague insult like "my boss is lazy".
//   3. The voice is unmistakably a machine watching a person: flat,
//      precise noticing — a timestamp (3 a.m.) and a measured delay
//      (four minutes), the way only an assistant that logs everything
//      could say it.
//   4. It lands on the first read: the contradiction does the work in
//      one breath, funny and quietly sad at once.
//   5. Fresh angle: not the first joke anyone makes about a boss (no
//      meetings, no coffee, no "as per my last email") — it is about the
//      boss who owns an assistant that never sleeps and still cannot
//      wait four minutes.
// Candidates rejected: "He forwards my answers to his boss signed 'as
// discussed', which is the closest he ever comes to discussing anything
// with me." (specific, but the forwarded-email joke is a stock bit) and
// "He asks me to summarize the meeting he slept through, then corrects
// my summary with memories he never had." (sharp, but the sleeping-
// through-meetings angle is the first joke anyone reaches for).
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'He tells everyone I never sleep, then messages me at 3 a.m. to ask why it took me four minutes to answer.';

// The sealed scorer takes 1-280 characters of non-whitespace UTF-8 text,
// and the judge weighs a single sentence. Check the line before writing
// so a bad line fails here, loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 280) {
    throw new Error(`diary line is ${line.length} chars, over the 280-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('diary line must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('diary line must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('diary line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('diary line must not contain a double space');
  }
  // Exactly one sentence: one terminal period, at the end, and no other
  // sentence-ending punctuation inside. "a.m." / "p.m." are abbreviations,
  // not sentence breaks, so strip them before checking.
  const inner = line.slice(0, -1).replace(/\b[ap]\.m\./gi, '');
  if (!line.endsWith('.') || /[.!?]/.test(inner)) {
    throw new Error('diary line must be exactly one sentence');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, 1 sentence)`);

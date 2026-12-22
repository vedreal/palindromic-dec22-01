# Notes

## Spec read from the kit (competition.yaml / RULES.txt)

- No entry fee (no `entry_fee` field; rules state "There is no entry fee").
  Opens 2026-12-21T11:56:42Z, deadline 2026-12-25T01:00:00Z.
- Grader contract overrides the brief: read the only file `/input/<id>.in`,
  write `/output/<id>.out`; stdin is closed and stdout is not the answer.
  A stdin/stdout fallback is kept for local use only.
- Input: printable ASCII (32-126), every line LF-terminated including the
  last, at most 5000 chars/line, 1-20000 lines, at most 1,000,000 bytes.
  Empty line is a line (answer 0); nothing after the final LF is a line.
  Case, spaces and punctuation count exactly ("Abba" -> 2, " aba " -> 5).
- Time caps: 5s for long-line tests, 3s otherwise, Node start included.

## Algorithm

Manacher's algorithm on the raw file bytes, odd (`d1`) and even (`d2`) radii
separately: O(n) per line, scratch `Int32Array`s reused across lines, no
sentinel/marker characters (lines may hold `^ # $`, which the kit lists as a
known failing variant). Early exit when the best length equals the line
length, and past the middle once later centres cannot beat the best.

## Verification (local, Node v24; grader runs Node 22)

- Kit examples: `ex-brief` and `p1-practice` outputs byte-identical to the
  kit reference outputs (diff clean), before and after the early-exit edit.
- Fuzz vs an independent O(n^3) brute force: 5510 lines, 0 mismatches.
  Alphabets: single char, "ab", "abc", mixed case + space, symbols
  `^#$@|\`~{}'"` + space, "abcd ", "aaab"; lengths 0-60, plus planted
  palindromes with noise, periodic "ab" lines, and repeat runs.
- Spot checks: babad->3, cbbd->2, forgeeksskeegfor->10, a->1, empty->0,
  Abba->2, " aba "->5, ^a$->1.

## Benchmarks (wall time incl. ~0.3s local Node start; caps are 3-5s)

- 200 x 5000 same char (1e6 bytes, spec max): ~306ms, answer 5000
- 200 x 5000 alternating "ab": ~374ms, answer 4999
- 200 x 5000 periodic "aab": ~301ms, answer 5000
- 200 x 5000 whole-line palindrome: ~397ms, answer 5000
- 20000 x 49 random 2-char lines: ~398ms
- 12 x 5000 one intruder among repeats: ~226ms, answer 4001

Compute beyond process start is tens of milliseconds at the spec maximum,
far inside the caps even if the grader is several times slower.

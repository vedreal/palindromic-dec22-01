# First to Pass: Longest Palindromic Substring

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/vedreal/palindromic-dec22-01/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/vedreal/palindromic-dec22-01/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 program (`main.ts`) that reads the grader's `/input/<id>.in` file and
writes `/output/<id>.out`: one integer per input line, the length of the
longest palindromic substring in that line. Characters compare exactly
(case, spaces and punctuation count); an empty line answers 0.

Algorithm: Manacher's algorithm over the raw bytes, odd and even radii
computed separately, O(n) time per line with reused scratch arrays and no
sentinel characters (input lines may contain `^`, `#`, `$`). If no
`/input/*.in` file exists it falls back to stdin/stdout.

See `NOTES.md` for verification (kit examples, fuzz vs brute force,
benchmarks).

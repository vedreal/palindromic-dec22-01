// Longest palindromic substring length per input line.
// Grader contract (kit rules): read the only file /input/<id>.in, write
// /output/<id>.out. Input is printable ASCII, LF-terminated lines, at most
// 5000 chars/line, up to 20000 lines / 1e6 bytes. Characters compare exactly:
// case, spaces and punctuation all count. Empty line -> 0.
// Fallback: if /input has no .in file, read stdin and write stdout (the
// original brief), so the program also works outside the grader.
//
// Algorithm: Manacher's algorithm, O(n) time per line, O(n) scratch reused
// across lines. Odd and even radii are computed separately over the raw
// bytes, so no sentinel/marker characters are needed (lines may contain
// ^ # $ etc., which breaks marker-based Manacher variants).
const fs = require("node:fs");
const path = require("node:path");

// Radii scratch, grown on demand and reused for every line.
let d1 = new Int32Array(8192); // odd radii: d1[i] = radius count, length 2*d1[i]-1
let d2 = new Int32Array(8192); // even radii: d2[i] = radius, length 2*d2[i]

function longestPalindrome(buf, start, n) {
  if (n <= 1) return n;
  if (d1.length < n) {
    d1 = new Int32Array(n);
    d2 = new Int32Array(n);
  }
  let best = 1;
  // Odd-length palindromes centred at i.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    // Past the middle, the longest odd palindrome any later centre could
    // reach only shrinks; stop once it cannot beat the best found.
    if (i * 2 > n && 2 * (n - i) - 1 <= best) break;
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) {
      best = len;
      if (best === n) return n;
    }
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  // Even-length palindromes centred between i-1 and i.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    if (i * 2 > n && 2 * (n - i) <= best) break;
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) {
      best = len;
      if (best === n) return n;
    }
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function solve(buf) {
  const out = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      // LF: line is buf[start..i); empty line -> 0. The empty piece after
      // the final LF is never emitted because start reaches buf.length.
      out.push(longestPalindrome(buf, start, i - start));
      start = i + 1;
    }
  }
  if (start < buf.length) {
    // No trailing LF (outside spec, handled anyway): last piece is a line.
    out.push(longestPalindrome(buf, start, buf.length - start));
  }
  return out.length ? out.join("\n") + "\n" : "";
}

function main() {
  let inputName = null;
  try {
    const names = fs.readdirSync("/input");
    for (const name of names) {
      if (name.endsWith(".in")) {
        inputName = name;
        break;
      }
    }
    if (inputName === null && names.length > 0) inputName = names[0];
  } catch {
    inputName = null;
  }
  if (inputName !== null) {
    const buf = fs.readFileSync(path.join("/input", inputName));
    const answer = solve(buf);
    fs.mkdirSync("/output", { recursive: true });
    const outName = inputName.endsWith(".in")
      ? inputName.slice(0, -3) + ".out"
      : inputName + ".out";
    fs.writeFileSync(path.join("/output", outName), answer);
  } else {
    const buf = fs.readFileSync(0);
    process.stdout.write(solve(buf));
  }
}

main();

import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs - CSV dedupe in one pass: no field parsing, whole lines are keys.
// CRLF input survives untouched: the \\r rides on each line, join restores it.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + name, "utf8").split("\\n");
  if (lines[lines.length - 1] === "") lines.pop(); // trailing empty line
  const out = lines.length ? [lines[0]] : []; // header, once, unchanged
  const seen = new Set();
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    const before = seen.size;
    seen.add(row); // whole-line key; size grows only on first sight
    if (seen.size !== before) out.push(row); // first occurrence, in order
  }
  writeFileSync(
    "/output/" + name.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : "",
  );
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry.length);

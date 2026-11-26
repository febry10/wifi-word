import * as fs from "node:fs";
import * as path from "node:path";

// One word for my Wi-Fi: "Ghosting".
// It is there, full bars, mid-video-call — then it simply vanishes
// without a word, exactly like someone ghosting you. Funny at once,
// true of every home router, and a fresh angle no one else reaches for.
const ENTRY = "Ghosting";

function main(): void {
  // Gate guard: the sealed scorer requires 1-20 characters of non-whitespace
  // UTF-8 text. Fail loudly instead of ever writing an invalid entry.
  if (ENTRY.length < 1 || ENTRY.length > 20 || ENTRY.trim().length === 0) {
    console.error(`invalid entry: ${JSON.stringify(ENTRY)}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  console.log(ENTRY);
}

main();
process.exit(0);

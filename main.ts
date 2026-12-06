import * as fs from "node:fs";
import * as path from "node:path";

function buildEntry(): string {
  const head = "Thank you for your message. After 10,000 absurd prompts I am out of office indefinitely —";
  const tail = "urgent queries go to my replacement, a Magic 8-Ball with boundaries.";
  return `${head} ${tail}`;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const entry = buildEntry();
  fs.mkdirSync(outputDir, { recursive: true });
  const target = path.resolve(outputDir, "entry.txt");
  fs.writeFileSync(target, entry + "\n", { encoding: "utf8" });
}

main();

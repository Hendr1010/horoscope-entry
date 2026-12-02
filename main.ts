import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Scorpio: this week you will finally delete the commented-out code nobody dares touch — and learn, on Friday, that it was holding prod together all along.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 159) {
  throw new Error("horoscope line must be 1-159 characters");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");

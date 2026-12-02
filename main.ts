import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Scorpio: this week you will finally delete the commented-out code nobody dares touch — and learn, on Friday, that it was holding prod together all along.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 159) {
  throw new Error("horoscope line must be 1-159 characters");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written.length < 1 || written.length > 159) {
  throw new Error("written entry.txt must be 1-159 characters");
}

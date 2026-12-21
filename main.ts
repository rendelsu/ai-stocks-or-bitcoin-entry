import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.OUTPUT_DIR || "/output";
// Perfection-priced chips depreciate; the 21-million cap never mails a capex bill.
const line =
  "Bitcoin will outperform AI stocks over the next 12 months: AI must repay depreciating chips priced for perfection, while Bitcoin's 21-million cap never mails a capex bill.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log("entry written to " + outFile);

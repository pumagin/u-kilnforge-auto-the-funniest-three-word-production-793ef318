// The Funniest Three-Word Production Outage Alert
// Exactly three words of alert, then the parenthetical reason the
// incident channel actually needed. One line, well under 140 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alert = "Healthcheck Lying Again (green, confident, completely deceased)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), alert + "\n", "utf8");
console.log(alert);

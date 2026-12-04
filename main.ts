// SOL Tomorrow: The Sharpest Call Wins
// Entry program (program/v1): writes one short SOL price call for tomorrow
// to /output/entry.txt. Deterministic: the call is a fixed string, derived
// from the market snapshot at build time (2026-12-05 ~00:50 +08):
//   SOL ~$65-67, Dec 3 close $68.76, Dec 4 low $62.35 (defended twice),
//   Dec 3 volume $6.55B vs ~$1.7B prior days, 1-month -25%, SOL up while
//   the broader market fell ~3% (Coinbase, Dec 4).
// REVISION (v2, after first local check): v1 was 297 chars — only 3 chars
// under the 300-char gate, and one long sentence. Tightened the forecast
// range to $67.50–$69 so it brackets the $68.76 prior close (the natural
// magnet), trimmed the volume clause, and split the invalidation into its
// own sentence so the judge parses call / thesis / invalidation at a glance.
// No network access at run time; the sandbox runs this offline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $67.50–$69: buyers defended the $62.35 low twice on $6.55B of Dec 3 volume, about 4× normal, and SOL is already outpacing a falling market, so the oversold bounce runs toward the $68.76 prior close. A daily close below $62 breaks the low and kills the call.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

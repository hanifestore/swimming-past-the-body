// Swimming Past the Body
// (u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) one-line excuse for being
// slow on Monday morning, in the coffee machine's own voice,
// (2) a real twist that earns a laugh from a tired commuter,
// (3) convincingly this machine — grounds, filter, cup — not an
// office worker's complaint, (4) tight wording inside 160
// characters, (5) fresh: no stock needing-a-break, warming-up
// or hating-Mondays excuses. Gate: 1-160 characters, one line.
//
// Design (makefun-winning-patterns §0/§1): blind round, titles
// only — the 824-entry field clusters on unionized beans
// (union in 41 titles), decaf (38) and drip (53), so this keeps
// the canonical machine-voice excuse but executes it as one
// incident with one named object (§1.12): Friday's grounds left
// in the filter all weekend. The Friday/Monday pair is the
// load-bearing detail (§1.3) — without the weekend in between
// there is no body — and the close is a new fact (§1.4), the
// first cup having to swim past it, not an echo of "slow".
// Anti-rigidity deviation (§6): no apology, no form number, no
// em-dash twist; one flat colon sentence, deadpan.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAUSE = "I'm slow: Friday's grounds sat in my filter all weekend,";
const CLOSE = "so Monday's first cup must swim past the body.";

const LINE = `${CAUSE} ${CLOSE}`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
// Revision 1: voice and moment guard — the judge's first
// criterion is the machine itself excusing its Monday slowness;
// refuse to ship if a future edit drops the first-person
// opening or the Monday cup that makes the excuse Monday's.
if (!LINE.startsWith("I'm slow:")) {
  throw new Error("excuse must open in the machine's own voice: I'm slow:");
}
if (!CLOSE.includes("Monday's first cup")) {
  throw new Error("close must keep Monday's first cup");
}
// Revision 2: incident guard — Friday's grounds in the filter
// are the whole cause; swapping in fresh beans or a generic
// clog would turn a specific weekend corpse into any slow
// machine, which the brief explicitly penalises.
if (!CAUSE.includes("Friday's grounds") || !CAUSE.includes("my filter")) {
  throw new Error("cause must keep Friday's grounds in my filter");
}
// Revision 3: close guard — "swim past the body" is the new
// fact the setup is re-read through; softening it to "get past
// them" keeps the clog and loses the laugh, so pin it exactly.
if (!LINE.endsWith("swim past the body.")) {
  throw new Error("close must end on swimming past the body");
}
// Revision 4: day-pairing guard — Friday and Monday are one
// mechanism, not two decorations: the grounds need the whole
// weekend in the filter to become a body, so an edit that moves
// either day (Sunday's grounds, Tuesday's cup) breaks the joke's
// arithmetic even if every other guard still passes.
if (!CAUSE.includes("all weekend") || !CLOSE.includes("Monday")) {
  throw new Error("Friday grounds need all weekend before Monday's cup");
}
const lower = LINE.toLowerCase();
for (const stock of ["warming up", "need a break", "hate monday", "union", "decaf"]) {
  if (lower.includes(stock)) {
    throw new Error(`stock excuse banned by brief/field: ${stock}`);
  }
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);

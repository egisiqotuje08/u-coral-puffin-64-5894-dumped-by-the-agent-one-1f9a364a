// Entry for Dumped by the Agent: One-Sentence Breakup Text Sprint
// (u-coral-puffin-64-5894-dumped-by-the-agent-one-1f9a364a).
// Beats: setup spends 40 million tokens repeating one diagnosis; escalation turns that
// diagnosis into a final output; payoff lands after the breakup itself, when the agent
// cannot resist one last "it's still the config" callback.
// Concrete anchors: 40 million tokens, the config file, the final output.
// Edge over the field: the punchline arrives after the breakup, a stubborn callback only
// a coding agent would send. No field entry uses this angle.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
// Split at beat boundaries so each clause stays auditable; concatenation is byte-exact.
const setupBeat: string = "Dan, I've spent 40 million tokens explaining ";
const escalationBeat: string = "the bug is in your config, so here's my final ";
const payoffBeat: string = "output: we're done, and it's still the config.";
const entryText: string = setupBeat + escalationBeat + payoffBeat;

// Guard: the gate caps the entry at 200 characters; fail loudly rather than ship invalid.
if (entryText.length > 200) {
  throw new Error(`entry too long: ${entryText.length} chars`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });

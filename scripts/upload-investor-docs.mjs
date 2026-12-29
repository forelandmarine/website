// node scripts/upload-investor-docs.mjs
// Re-uploads the investor documents that carry the Tipner renders, and checks each
// stored file against the local one. No packages needed.
import { readFileSync } from "fs";
import { createHash } from "crypto";

const env = {};
for (const line of readFileSync(".env.production", "utf8").split("\n")) {
  const m = line.match(/^([^=]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, "").replace(/\\n$/, "").trim();
}
const base = `${env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/foreland-group-docs/`;
const auth = { Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, apikey: env.SUPABASE_SERVICE_ROLE_KEY };
const DIR = "/Users/jack/Library/Mobile Documents/com~apple~CloudDocs/Foreland Group/Shipyard Group/";
const sha = (b) => createHash("sha256").update(b).digest("hex");

const docs = [
  ["seed-deck.pdf", "Foreland Shipyard Group/Shipyard Group - Seed Deck.pdf", "application/pdf"],
  ["pitch-deck.pdf", "Foreland Shipyard Group/Shipyard Group - Pitch Deck.pdf", "application/pdf"],
  ["investment-proposal.pdf", "Foreland Shipyard Group/Shipyard Group - Investment Proposal.pdf", "application/pdf"],
  ["technical-plan-option-b.png", "Tipner/tipner_technical_plan_v46.png", "image/png"],
];
await Promise.all(docs.map(async ([dest, path, type]) => {
  const src = readFileSync(DIR + path);
  const up = await fetch(base + dest, { method: "POST", headers: { ...auth, "Content-Type": type, "x-upsert": "true" }, body: src });
  if (!up.ok) { console.error(dest, up.status, await up.text()); process.exitCode = 1; return; }
  const down = await fetch(base + dest, { headers: { ...auth, "Cache-Control": "no-cache" } });
  const same = down.ok && sha(Buffer.from(await down.arrayBuffer())) === sha(src);
  console.log(dest, src.length, same ? "matches local file" : "DOES NOT MATCH");
  if (!same) process.exitCode = 1;
}));

// node scripts/upload-option-b-views.mjs
// Uploads the five v46 (Option B) renders to the private investor document bucket
// and checks each stored file against the original. No packages needed.
import { readFileSync } from "fs";
import { createHash } from "crypto";

const env = {};
for (const line of readFileSync(".env.production", "utf8").split("\n")) {
  const m = line.match(/^([^=]+)=(.*)$/);
  if (m) env[m[1]] = m[2].replace(/^"|"$/g, "").replace(/\\n$/, "").trim();
}
const base = `${env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/foreland-group-docs/`;
const key = env.SUPABASE_SERVICE_ROLE_KEY;
const auth = { Authorization: `Bearer ${key}`, apikey: key };

const DIR = "/Users/jack/Library/Mobile Documents/com~apple~CloudDocs/Foreland Group/Shipyard Group/Tipner/";
const sha = (b) => createHash("sha256").update(b).digest("hex");

for (const view of ["aerial", "top", "yard", "dock", "workshops"]) {
  const src = readFileSync(`${DIR}tipner_v46_realistic_${view}.png`);
  const dest = `option-b-${view}.png`;
  const up = await fetch(base + dest, {
    method: "POST",
    headers: { ...auth, "Content-Type": "image/png", "x-upsert": "true" },
    body: src,
  });
  if (!up.ok) { console.error(dest, up.status, await up.text()); process.exitCode = 1; continue; }
  const down = await fetch(base + dest, { headers: auth });
  const same = down.ok && sha(Buffer.from(await down.arrayBuffer())) === sha(src);
  console.log(dest, src.length, same ? "matches original" : "DOES NOT MATCH");
  if (!same) process.exitCode = 1;
}

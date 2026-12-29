import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

for (const line of readFileSync(".env.production", "utf8").split("\n")) {
  const m = line.match(/^([^=]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

// node scripts/upload-technical-plan.mjs            -> v45 layout
// node scripts/upload-technical-plan.mjs option-b   -> v46, Option B
const DIR = "/Users/jack/Library/Mobile Documents/com~apple~CloudDocs/Foreland Group/Shipyard Group/Tipner/";
const optionB = process.argv[2] === "option-b";
const SRC = DIR + (optionB ? "tipner_technical_plan_v46.png" : "tipner_technical_plan_v45.png");
const DEST = optionB ? "technical-plan-option-b.png" : "technical-plan.png";

const file = readFileSync(SRC);

const { data, error } = await supabase.storage
  .from("foreland-group-docs")
  .upload(DEST, file, { contentType: "image/png", upsert: true });

if (error) {
  console.error("Upload failed:", error);
  process.exit(1);
}
console.log("Uploaded:", data);

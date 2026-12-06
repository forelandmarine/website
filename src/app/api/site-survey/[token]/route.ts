import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  ITEM_FIELDS, SITE_SURVEY_BUCKET, clean, surveyByToken,
  type SiteSurveyDecision, type SiteSurveyItem, type SiteSurveyPhoto,
} from "@/lib/site-survey";

// Server routes for the site survey portal. Every call is checked against the
// survey's access token; the tables are written with the service role only.

export const dynamic = "force-dynamic";
export const preferredRegion = "dub1";

type Ctx = { params: Promise<{ token: string }> };
const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

async function load(token: string) {
  const admin = getSupabaseAdmin();
  if (!admin) return { admin: null, survey: null } as const;
  return { admin, survey: await surveyByToken(admin, token) } as const;
}

export async function GET(req: NextRequest, { params }: Ctx) {
  const { token } = await params;
  const { admin, survey } = await load(token);
  if (!admin) return bad("Not configured", 503);
  if (!survey) return bad("Not found", 404);

  const [items, photos, decisions] = await Promise.all([
    admin.from("fm_site_survey_items").select("*").eq("survey_id", survey.id).order("ord"),
    admin.from("fm_site_survey_photos").select("id, item_id, kind, path, display_path, file_name, taken_by, created_at").eq("survey_id", survey.id).order("created_at"),
    admin.from("fm_site_survey_decisions").select("*").eq("survey_id", survey.id).order("ord"),
  ]);
  if (items.error || photos.error || decisions.error) return bad("Could not load the survey", 500);

  const format = req.nextUrl.searchParams.get("format");
  if (format === "csv") return csv(survey.title, items.data as SiteSurveyItem[], photos.data as SiteSurveyPhoto[]);
  if (format === "answers") return answersCsv(survey.title, items.data as SiteSurveyItem[]);

  const ph = (photos.data ?? []) as SiteSurveyPhoto[];
  const paths = [...new Set(ph.flatMap((p) => [p.display_path || p.path, p.path]))];
  const signed = new Map<string, string>();
  for (let i = 0; i < paths.length; i += 100) {
    const { data } = await admin.storage.from(SITE_SURVEY_BUCKET).createSignedUrls(paths.slice(i, i + 100), 60 * 60 * 8);
    for (const s of data ?? []) if (s.path && s.signedUrl) signed.set(s.path, s.signedUrl);
  }
  for (const p of ph) { p.url = signed.get(p.display_path || p.path) ?? null; p.full_url = signed.get(p.path) ?? null; }

  return NextResponse.json({
    survey: { title: survey.title, vessel_name: survey.vessel_name },
    items: items.data as SiteSurveyItem[],
    photos: ph,
    decisions: decisions.data as SiteSurveyDecision[],
  });
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { token } = await params;
  const { admin, survey } = await load(token);
  if (!admin) return bad("Not configured", 503);
  if (!survey) return bad("Not found", 404);
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return bad("Bad request"); }
  const by = clean(body.by, 80);

  if (body.action === "saveItem") {
    const id = clean(body.id, 40);
    const status = body.status === "done" || body.status === "notseen" ? body.status : "open";
    const patch: Record<string, unknown> = { status, updated_at: new Date().toISOString(), updated_by: by };
    for (const f of ITEM_FIELDS) patch[f] = clean((body.fields as Record<string, unknown> | undefined)?.[f], f === "notes" ? 4000 : 200);
    if (body.answers && typeof body.answers === "object") {
      const { data: cur } = await admin.from("fm_site_survey_items").select("questions").eq("id", id).eq("survey_id", survey.id).maybeSingle();
      const keys = new Set(((cur?.questions ?? []) as { key: string }[]).map((q) => q.key));
      const answers: Record<string, { text: string; qty: string }> = {};
      for (const [k, v] of Object.entries(body.answers as Record<string, { text?: unknown; qty?: unknown }>)) {
        if (!keys.has(k) || !v) continue;
        const a = { text: clean(v.text, 600), qty: clean(v.qty, 20) };
        if (a.text || a.qty) answers[k] = a;
      }
      patch.answers = answers;
    }
    const { data, error } = await admin.from("fm_site_survey_items").update(patch).eq("id", id).eq("survey_id", survey.id).select("*").maybeSingle();
    if (error || !data) return bad("Not saved", 500);
    return NextResponse.json({ item: data });
  }

  if (body.action === "uploadUrls") {
    const itemId = clean(body.itemId, 40);
    const ext = clean(body.ext, 8).toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const { data: item } = await admin.from("fm_site_survey_items").select("id").eq("id", itemId).eq("survey_id", survey.id).maybeSingle();
    if (!item) return bad("Unknown item", 404);
    const base = `${survey.id}/${itemId}/${crypto.randomUUID()}`;
    const bucket = admin.storage.from(SITE_SURVEY_BUCKET);
    const original = await bucket.createSignedUploadUrl(`${base}.${ext}`);
    const display = await bucket.createSignedUploadUrl(`${base}-display.jpg`);
    if (original.error || display.error) return bad("Upload not available", 500);
    return NextResponse.json({
      original: { path: original.data.path, token: original.data.token },
      display: { path: display.data.path, token: display.data.token },
    });
  }

  if (body.action === "addPhoto") {
    const itemId = clean(body.itemId, 40);
    const path = clean(body.path, 300);
    const displayPath = clean(body.displayPath, 300) || null;
    const prefix = `${survey.id}/${itemId}/`;
    if (!path.startsWith(prefix) || (displayPath && !displayPath.startsWith(prefix))) return bad("Bad path");
    const kind = body.kind === "general" ? "general" : "nameplate";
    const { data, error } = await admin.from("fm_site_survey_photos").insert({
      survey_id: survey.id, item_id: itemId, kind, path, display_path: displayPath,
      file_name: clean(body.fileName, 160), size_bytes: Number(body.size) || null, taken_by: by,
    }).select("id").single();
    if (error) return bad("Photo not recorded", 500);
    return NextResponse.json({ id: data.id });
  }

  if (body.action === "setDisplay") {
    const displayPath = clean(body.displayPath, 300);
    if (!displayPath.startsWith(`${survey.id}/`)) return bad("Bad path");
    const { error } = await admin.from("fm_site_survey_photos").update({ display_path: displayPath })
      .eq("id", clean(body.id, 40)).eq("survey_id", survey.id).is("display_path", null);
    if (error) return bad("Not recorded", 500);
    return NextResponse.json({ ok: true });
  }

  if (body.action === "saveDecision") {
    const { data, error } = await admin.from("fm_site_survey_decisions").update({
      answer: clean(body.answer, 4000), settled: Boolean(body.settled), updated_at: new Date().toISOString(), updated_by: by,
    }).eq("id", clean(body.id, 40)).eq("survey_id", survey.id).select("*").maybeSingle();
    if (error || !data) return bad("Not saved", 500);
    return NextResponse.json({ decision: data });
  }

  if (body.action === "clientError") {
    console.error("site-survey upload failed", JSON.stringify({
      survey: survey.id, stage: clean(body.stage, 40), message: clean(body.message, 400), item: clean(body.itemId, 40),
      fileType: clean(body.fileType, 60), fileSize: Number(body.fileSize) || null, fileName: clean(body.fileName, 120), ua: clean(body.ua, 300),
    }));
    return NextResponse.json({ ok: true });
  }

  return bad("Unknown action");
}

const cell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

function answersCsv(title: string, items: SiteSurveyItem[]) {
  const cols = ["ref", "equipment", "group", "key", "item", "held", "asked", "answer", "qty_on_board", "updated_at", "updated_by"];
  const lines = [cols.join(",")];
  for (const i of items) for (const q of i.questions ?? []) {
    const a = i.answers?.[q.key];
    lines.push([i.ref, i.name, q.group, q.key, q.label, q.held, q.ask, a?.text ?? "", a?.qty ?? "", i.updated_at ?? "", i.updated_by].map(cell).join(","));
  }
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${title.replace(/[^\w ,.-]/g, "")} outstanding information.csv"`,
    },
  });
}

function csv(title: string, items: SiteSurveyItem[], photos: SiteSurveyPhoto[]) {
  const count = new Map<string, number>();
  for (const p of photos) count.set(p.item_id, (count.get(p.item_id) ?? 0) + 1);
  const cols = ["ref", "pri", "name", "held_model", "held_serial", "held_deck", "held_space", "status", "maker", "model", "serial", "deck", "space", "frame", "notes", "photos", "updated_at", "updated_by"] as const;
  const lines = [cols.join(","), ...items.map((i) => cols.map((c) => cell(c === "photos" ? count.get(i.id) ?? 0 : (i as Record<string, unknown>)[c])).join(","))];
  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${title.replace(/[^\w ,.-]/g, "")} readings.csv"`,
    },
  });
}

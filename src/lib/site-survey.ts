import type { SupabaseClient } from "@supabase/supabase-js";

// On-board site survey portal (/site-survey/[token]). Crew record readings and
// photographs against a prepared equipment list. Everything stays in these
// tables for Foreland to review; nothing is sent to any third-party system.

export const SITE_SURVEY_BUCKET = "fm-site-survey-photos";
export const TOKEN_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type SiteSurvey = { id: string; title: string; vessel_name: string | null };

export type SiteSurveyItem = {
  id: string; ref: string; ord: number; pri: "A" | "B" | "P" | "S"; name: string;
  held_model: string; held_serial: string; held_deck: string; held_space: string;
  todo: string; why: string; photo_held: boolean; in_register: boolean;
  maker: string; model: string; serial: string; deck: string; space: string; frame: string; notes: string;
  status: "open" | "done" | "notseen"; updated_at: string | null; updated_by: string;
  questions: SiteSurveyQuestion[]; answers: Record<string, SiteSurveyAnswer>;
};

// Outstanding information for an item beyond the identity fields.
export type SiteSurveyQuestion = {
  key: string; group: "Spares" | "Documents" | string; label: string; held: string; ask: string; qty: boolean;
};
export type SiteSurveyAnswer = { text: string; qty?: string };

export type SiteSurveyPhoto = {
  id: string; item_id: string; kind: "nameplate" | "general"; path: string; display_path: string | null;
  file_name: string; taken_by: string; created_at: string; url?: string | null; full_url?: string | null;
};

export type SiteSurveyDecision = {
  id: string; ord: number; area: string; question: string; answer: string; settled: boolean;
  updated_at: string | null; updated_by: string;
};

export const ITEM_FIELDS = ["maker", "model", "serial", "deck", "space", "frame", "notes"] as const;

export async function surveyByToken(admin: SupabaseClient, token: string): Promise<SiteSurvey | null> {
  if (!TOKEN_RE.test(token)) return null;
  const { data } = await admin
    .from("fm_site_surveys")
    .select("id, title, vessel_name")
    .eq("access_token", token)
    .eq("active", true)
    .maybeSingle();
  return (data as SiteSurvey | null) ?? null;
}

export function clean(v: unknown, max = 2000): string {
  return typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

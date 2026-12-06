import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { surveyByToken } from "@/lib/site-survey";
import { SiteSurveyPortal } from "./SiteSurveyPortal";

// Crew-facing site survey portal. Anyone holding the link can record readings
// and photographs for that survey only; the link is never indexed.

export const dynamic = "force-dynamic";
export const preferredRegion = "dub1";
export const metadata: Metadata = {
  title: "Site Survey | Foreland Marine",
  robots: { index: false, follow: false },
};

export default async function SiteSurveyPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const admin = getSupabaseAdmin();
  if (!admin) notFound();
  const survey = await surveyByToken(admin, token);
  if (!survey) notFound();
  return <SiteSurveyPortal token={token} title={survey.title} vessel={survey.vessel_name ?? ""} />;
}

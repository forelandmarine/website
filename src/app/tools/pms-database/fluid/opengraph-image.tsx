import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Fluid yacht management software, Foreland Marine";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OgImage() {
  return renderOgCard({
    eyebrow: "Recommended PMS Platform",
    title: "Fluid: powerful enough for the yacht, simple enough for the crew",
    subtitle: "Yacht management software from Superyacht Data, with independent advice and database setup from Foreland Marine.",
    url: "forelandmarine.com/tools/pms-database/fluid",
    footnote: "Maintenance, Documentation, Inventory",
  });
}

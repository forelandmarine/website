import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "DeepBlue implementation for yachts, Foreland Marine";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OgImage() {
  return renderOgCard({
    eyebrow: "DeepBlue Implementation Partner",
    title: "DeepBlue: handed over populated, ready for the crew from day one",
    subtitle: "Database build, on-board checks and crew training from Foreland Marine, for one fixed price.",
    url: "forelandmarine.com/tools/pms-database/deepblue",
    footnote: "Maintenance, Spares, Compliance",
  });
}

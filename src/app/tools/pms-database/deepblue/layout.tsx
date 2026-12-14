import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "DeepBlue Implementation for Yachts | Foreland Marine" },
  description:
    "Foreland Marine is a DeepBlue implementation partner. We build and populate the DeepBlue database for the vessel, check it on board and train the crew, for one fixed price.",
  alternates: {
    canonical: "https://www.forelandmarine.com/tools/pms-database/deepblue",
  },
  keywords: ["DeepBlue yacht management software", "DeepBlue PMS", "DeepBlue implementation", "DeepBlue database setup", "yacht PMS", "planned maintenance system yacht", "DeepBlue Rounds"],
  openGraph: {
    title: "DeepBlue Implementation for Yachts",
    description:
      "DeepBlue handed over populated and ready for the crew. Database build, on-board checks and crew training from Foreland Marine.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

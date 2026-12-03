import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Fluid Yacht Management Software | Foreland Marine" },
  description:
    "Fluid is yacht management software from Superyacht Data covering maintenance, technical documentation, inventory, purchasing and daily operations. Independent advice and database setup from Foreland Marine.",
  alternates: {
    canonical: "https://www.forelandmarine.com/tools/pms-database/fluid",
  },
  keywords: ["Fluid yacht management software", "Fluid PMS", "Superyacht Data Fluid", "yacht PMS", "planned maintenance system yacht", "yacht PMS setup"],
  openGraph: {
    title: "Fluid Yacht Management Software",
    description:
      "Maintenance, technical documentation, inventory, purchasing and daily operations in one connected platform. Independent advice and database setup from Foreland Marine.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

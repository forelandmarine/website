import Image from "next/image";
import Link from "next/link";
import { Glow, HorizonLine } from "@/components/ui";

const modules = [
  {
    number: "01",
    title: "Maintenance",
    description:
      "Equipment database, maintenance schedules, job management, work history and running hours.",
  },
  {
    number: "02",
    title: "Technical documentation",
    description:
      "Manuals, drawings, equipment records, document management and certificates.",
  },
  {
    number: "03",
    title: "Inventory and purchasing",
    description:
      "Spare parts, stock management, equipment associations, purchase requests and supplier RFQs.",
  },
  {
    number: "04",
    title: "Daily operations",
    description:
      "Engine room logs, operational rounds, checklists, safety rounds and standard operating procedures.",
  },
  {
    number: "05",
    title: "Management and reporting",
    description:
      "Dashboards, flexible reports, user permissions and fleet-level visibility.",
  },
  {
    number: "06",
    title: "Projects and refits",
    description:
      "Worklists, project planning, progress tracking and refit management.",
  },
];

const reasons = [
  {
    title: "Ask your yacht.",
    description:
      "Ask a question in plain language and Fluid answers from the vessel’s own technical documentation, with a reference to the source.",
  },
  {
    title: "Find anything quickly.",
    description: "Quick filters, saved views and list, split and drawing views.",
  },
  {
    title: "Less typing.",
    description:
      "AI reads certificates, invoices and service reports, and turns notes into maintenance records.",
  },
  {
    title: "Works where the crew are.",
    description:
      "Web and mobile apps, with an onboard deployment that keeps essential workflows available when the connection drops.",
  },
];

const support = [
  "Independent advice on platform selection",
  "Equipment hierarchy and database structuring",
  "On-site inspection and population",
  "Maintenance schedules to class and flag standards",
  "LSA, FFE and ISM compliance tasks",
  "Crew training and handover",
];

function Tick() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-accent mt-0.5 shrink-0">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function FluidPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Fluid PMS Advice and Database Setup",
            description:
              "Independent advice, database structuring and on-site population for yachts using Fluid yacht management software.",
            provider: {
              "@type": "Organization",
              name: "Foreland Marine Consultancy",
              url: "https://www.forelandmarine.com",
            },
            serviceType: "Planned Maintenance System Database Setup",
            areaServed: "Worldwide",
          }),
        }}
      />

      {/* HERO */}
      <section className="relative py-20 lg:py-24 overflow-hidden bg-bg0">
        <Glow className="-top-40 left-1/2 -translate-x-1/2" color="rgba(30,155,255,0.2)" size={700} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs text-accent font-bold uppercase tracking-widest mb-5">
                <Link href="/tools/pms-database" className="hover:text-white transition-colors">PMS Database</Link>
                <span className="mx-2 text-muted/60">/</span>
                Recommended platform
              </p>
              <Image
                src="/logos/fluid-white.png"
                alt="Fluid"
                width={1340}
                height={800}
                className="h-16 w-auto mb-7 -ml-1"
                priority
              />
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight mb-6 leading-[1.08]">
                Powerful enough for the yacht. Simple enough for the crew.
              </h1>
              <p className="text-lg text-muted leading-relaxed mb-8">
                Fluid is yacht management software developed by Superyacht Data in Viareggio. It brings maintenance, technical documentation, inventory, purchasing and daily operations together in one connected platform.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:info@forelandmarine.com?subject=Fluid"
                  className="inline-flex items-center justify-center bg-accent-strong text-white font-semibold text-sm px-6 py-3 rounded hover:bg-accent-strong/90 transition-colors"
                >
                  Ask us about Fluid
                </a>
                <a
                  href="https://fluidyacht.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-white/20 text-[#C3D9E8] font-semibold text-sm px-6 py-3 rounded hover:text-white hover:border-white/40 transition-colors"
                >
                  fluidyacht.com
                </a>
              </div>
            </div>
            <div className="rounded-[10px] border border-white/10 overflow-hidden shadow-2xl shadow-black/50 bg-[#0b0d14]">
              <Image
                src="/images/fluid/dashboard.png"
                alt="Fluid vessel overview dashboard showing vessel health, general arrangement, PMS overview and running hours"
                width={1600}
                height={1161}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <HorizonLine />
        </div>
      </section>

      {/* WHAT FLUID COVERS */}
      <section className="py-20 bg-bg1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              What Fluid covers
            </h2>
            <p className="text-muted leading-relaxed">
              From planned maintenance to everyday operations, Fluid keeps the vessel&rsquo;s technical information and workflows in one place, so nothing is entered twice.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-animate-stagger>
            {modules.map((module) => (
              <div key={module.number} className="p-7 border border-white/8 bg-bg2/60" data-animate="fade-up">
                <p className="text-[11px] font-bold tracking-widest text-accent mb-3">{module.number}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{module.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* WHY WE RECOMMEND IT */}
      <section className="py-20 bg-bg0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 lg:gap-14 items-center">
            <div className="rounded-[10px] border border-white/10 overflow-hidden shadow-2xl shadow-black/50 bg-[#0b0d14]" data-animate="fade-up">
              <Image
                src="/images/fluid/jobs.png"
                alt="Fluid job list shown beside the general arrangement drawing with jobs marked by location"
                width={1400}
                height={1028}
                className="w-full h-auto scale-[1.035]"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
                Why we recommend it
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                What sets Fluid apart is how easy it is to use. The layout is familiar to any engineer who has used a PMS before, and a large database stays quick to work through.
              </p>
              <ul className="space-y-4">
                {reasons.map((reason) => (
                  <li key={reason.title} className="flex items-start gap-3">
                    <Tick />
                    <span className="text-[15px] text-[#C3D9E8] leading-relaxed">
                      <strong className="font-semibold text-white">{reason.title}</strong> {reason.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* HOW FORELAND SUPPORTS */}
      <section className="py-20 bg-bg1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              How Foreland supports a Fluid installation
            </h2>
            <p className="text-muted leading-relaxed">
              A PMS is only as good as the data inside it. We advise on whether Fluid suits the vessel, then work with the Fluid team so the system is populated properly and ready for the crew from day one.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {support.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-bg2/60 border border-white/5">
                <Tick />
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-muted mt-8 max-w-3xl">
            Fluid is developed by Superyacht Data. Foreland Marine is independent and recommends a system for each vessel on its merits. See the other{" "}
            <Link href="/tools/pms-database" className="text-accent hover:text-white transition-colors underline underline-offset-2">
              PMS platforms we work with
            </Link>
            .
          </p>
        </div>
      </section>

      <HorizonLine />

      {/* CTA */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-bg0 overflow-hidden">
        <Glow className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" color="rgba(30,155,255,0.12)" size={600} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-light text-white mb-4">
            Considering Fluid for your yacht?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
            Tell us about the vessel and we will give you a straight answer on whether it fits.
          </p>
          <a
            href="mailto:info@forelandmarine.com?subject=Fluid"
            className="inline-flex items-center justify-center bg-accent-strong text-white font-semibold text-sm px-8 py-3 rounded hover:bg-accent-strong/90 transition-colors gap-2"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            info@forelandmarine.com
          </a>
        </div>
      </section>
    </>
  );
}

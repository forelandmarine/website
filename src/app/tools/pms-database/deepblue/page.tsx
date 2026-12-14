import Image from "next/image";
import Link from "next/link";
import { Glow, HorizonLine } from "@/components/ui";

const facts = [
  { figure: "4 to 6", label: "weeks from documents received to handover" },
  { figure: "2", label: "technician days on board to check the build and train the crew" },
  { figure: "8", label: "hours of remote handover with the heads of department" },
  { figure: "1", label: "fixed price, confirmed after a scoping call" },
];

const pmsModules = [
  {
    eyebrow: "Equipment and tasks",
    title: "Planned maintenance",
    description:
      "The vessel’s technical structure by system, component and location. Recurring and one-off jobs scheduled by time, running hours or trigger events, with approvals and a full job history.",
  },
  {
    eyebrow: "Spare parts",
    title: "Spare parts",
    description:
      "Spares catalogued by system, component and location, linked to the tasks that use them, with QR and barcode scanning, minimum stock levels and expiry alerts.",
  },
  {
    eyebrow: "Logbook",
    title: "Logbook",
    description:
      "Daily readings, shift notes and handovers in one searchable record. Out-of-range values are flagged and can raise a maintenance task.",
  },
];

const certifications = [
  {
    eyebrow: "DNV",
    title: "DNV Type Approval",
    description:
      "The PMS module was type approved under DNV-CP-0206 in November 2025, after structured tests of its functionality, reliability, alignment with class rules and data handling.",
  },
  {
    eyebrow: "Lloyd’s Register",
    title: "Software Conformity Assessment",
    description:
      "Lloyd’s Register issued its assessment on 21 April 2026, valid to April 2029. It confirms the PMS meets LR’s requirements for planned maintenance software on LR-classed vessels.",
  },
];

const beyond = [
  "Basic: users, documents, yacht data and forms",
  "Crewing: contracts, planner, timesheets and payroll",
  "Inventory: catalogue, stock, assets and wishlist",
  "Finance: budgets, accounting and purchase orders",
  "Compliance: ISM, ISPS and hours of rest",
  "Charter: bookings, APA and calendar",
  "Mobile app included with every licence",
  "Add-ons: offline Sync, banking and AMCS",
];

const builds = [
  {
    number: "01",
    title: "Equipment register",
    description:
      "Every system and component in a clear hierarchy, with make, model, serial, location and running-hour channels.",
  },
  {
    number: "02",
    title: "Maintenance schedules",
    description:
      "Tasks and intervals taken from the OEM manuals, with the manuals linked to the components they belong to.",
  },
  {
    number: "03",
    title: "Certificates and documents",
    description:
      "Vessel and crew certificates, statutory manuals and standing orders, with renewal dates set as triggers.",
  },
  {
    number: "04",
    title: "Spare parts",
    description:
      "Spares entered from the OEM parts lists and linked to the tasks that use them, with stock quantities and locations.",
  },
  {
    number: "05",
    title: "Interior inventory",
    description:
      "Artworks, linen, tableware, uniforms and the wine cellar, with photos, locations and minimum and maximum levels.",
  },
  {
    number: "06",
    title: "Safety management",
    description:
      "The forms, checklists and procedures of the safety management system, so drills and inspections are recorded on the platform.",
  },
];

const steps = [
  {
    number: "01",
    title: "Scoping call",
    description:
      "With the captain or chief engineer, to agree scope, item counts and the state of the vessel’s records. We then confirm one fixed price.",
  },
  {
    number: "02",
    title: "Remote build",
    description:
      "The vessel sends its equipment list, manuals library, document set and crew list. We build the database from that material.",
  },
  {
    number: "03",
    title: "On board",
    description:
      "A technician checks the build against nameplates and serials, labels assets and counts stock where selected, and trains the crew.",
  },
  {
    number: "04",
    title: "Handover",
    description:
      "Screen-share sessions with the crew working in the live database, until the heads of department run it unaided.",
  },
];

const routes = [
  {
    title: "New build",
    description:
      "We work from the yard’s handover pack and attend at the yard before delivery, so the crew take over a populated, working system on the day the yacht is handed over.",
  },
  {
    title: "In service",
    description:
      "Where the vessel has a usable export from its existing PMS, we review it, clean it and import it. Where the records need gathering first, we collate them from the vessel before the setup starts.",
  },
];

const packages = [
  {
    number: "01",
    title: "Basic documents",
    description:
      "Vessel and crew documents compiled, structured and uploaded, with renewal dates set as triggers.",
  },
  {
    number: "02",
    title: "PMS engine",
    description:
      "Main machinery and systems, mooring and anchoring equipment, fixed FFE, HVAC and ventilation.",
  },
  {
    number: "03",
    title: "PMS AVIT",
    description:
      "Navigation, communications and AVIT equipment as a structured list with documents linked.",
  },
  {
    number: "04",
    title: "PMS deck and safety",
    description:
      "Boarding and lifting equipment, shell doors, tenders and toys. Loose LSA and FFE with service and expiry triggers.",
  },
  {
    number: "05",
    title: "PMS interior",
    description:
      "Installed galley, pantry, laundry and housekeeping equipment with OEM schedules.",
  },
  {
    number: "06",
    title: "PMS owner supply",
    description: "Gym, recreation, sports and dive equipment with service intervals.",
  },
  {
    number: "07",
    title: "Spare parts, main equipment",
    description:
      "Spares for engines, generators, gearboxes, stabilisers, thrusters, watermakers, HVAC and steering, linked to tasks.",
  },
  {
    number: "08",
    title: "Spare parts with stock",
    description:
      "The same register with stock quantities and locations, counted by the crew or during site attendance.",
  },
  {
    number: "09",
    title: "Inventory",
    description:
      "Interior and owner inventory with photos, a location hierarchy and minimum and maximum levels.",
  },
  {
    number: "10",
    title: "Mini ISM",
    description:
      "Forms, checklists and procedures configured in DeepBlue from the vessel’s own content.",
  },
];

const related = [
  "Safety management system written for the yacht",
  "AMCS interface for alarms and running hours",
  "Housekeeping and interior documentation",
  "Finance module set-up and card integration",
  "QR asset labelling",
  "Monthly support retainer after handover",
];

const reasons = [
  {
    title: "One system for the whole yacht",
    description:
      "Engineering, deck, interior and the owner’s office work from the same platform. The licence is per vessel with unlimited users, and packages can be added at any stage.",
  },
  {
    title: "Built by engineers",
    description:
      "Our consultants have run these systems at sea. They know what a chief engineer needs to find at two in the morning.",
  },
  {
    title: "Checked on board",
    description:
      "We do not hand over a database built from paperwork alone. Every build is validated against the equipment before the crew rely on it.",
  },
];

const shotFrame =
  "rounded-[10px] border border-white/10 overflow-hidden shadow-2xl shadow-black/50 bg-[#0b0d14]";

function Tick() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-accent mt-0.5 shrink-0">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DeepBluePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "DeepBlue Implementation and Database Build",
            description:
              "Database build, on-board validation and crew training for yachts adopting DeepBlue yacht management software.",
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
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs text-accent font-bold uppercase tracking-widest mb-5">
                <Link href="/tools/pms-database" className="hover:text-white transition-colors">PMS Database</Link>
                <span className="mx-2 text-muted/60">/</span>
                Implementation partner
              </p>
              <Image
                src="/logos/deepblue-white.png"
                alt="DeepBlue"
                width={900}
                height={229}
                className="h-11 w-auto mb-7"
                priority
              />
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight mb-6 leading-[1.08]">
                Handed over populated. Ready for the crew from day one.
              </h1>
              <p className="text-lg text-muted leading-relaxed mb-4">
                DeepBlue is a modular yacht management platform covering maintenance, crewing, inventory, finance, compliance and charter. Its planned maintenance system holds DNV Type Approval and a Lloyd&rsquo;s Register Software Conformity Assessment.
              </p>
              <p className="text-lg text-muted leading-relaxed mb-8">
                DeepBlue supplies and licenses the software. Foreland builds and populates the database on the vessel&rsquo;s behalf.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:info@forelandmarine.com?subject=DeepBlue"
                  className="inline-flex items-center justify-center bg-accent-strong text-white font-semibold text-sm px-6 py-3 rounded hover:bg-accent-strong/90 transition-colors"
                >
                  Ask us about DeepBlue
                </a>
                <a
                  href="https://deepblue.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-white/20 text-[#C3D9E8] font-semibold text-sm px-6 py-3 rounded hover:text-white hover:border-white/40 transition-colors"
                >
                  deepblue.app
                </a>
              </div>
            </div>
            <div className="border border-white/10 bg-bg2/60 p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-6">
                A typical build, 25 to 49 m
              </p>
              <dl className="space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[92px_1fr] gap-4 items-baseline">
                    <dt className="text-3xl font-light text-white tabular-nums">{fact.figure}</dt>
                    <dd className="text-sm text-muted leading-relaxed">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <HorizonLine />
        </div>
      </section>

      {/* THE PLATFORM */}
      <section className="py-20 bg-bg1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              The platform
            </h2>
            <p className="text-muted leading-relaxed">
              DeepBlue has been built for yachts for more than 15 years and is in use on over 500 of them. Its Planned Maintenance Package keeps equipment, tasks, spares and the logbook in one connected system, so a job, the part it uses and the reading that triggered it are all linked.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-animate-stagger>
            {pmsModules.map((module) => (
              <div key={module.title} className="p-7 border border-white/8 bg-bg2/60" data-animate="fade-up">
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-3">{module.eyebrow}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{module.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{module.description}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mt-16 mb-6">
            Independently certified
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert) => (
              <div key={cert.title} className="p-7 border border-white/8 bg-bg2/60">
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-3">{cert.eyebrow}</p>
                <h4 className="text-lg font-semibold text-white mb-2">{cert.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-muted mt-7 max-w-3xl">
            Both certificates apply to DeepBlue&rsquo;s planned maintenance system. For a surveyor or auditor, the maintenance record they review is the same system the crew use every day.
          </p>

          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mt-16 mb-6">
            Beyond maintenance
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
            {beyond.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-bg2/60 border border-white/5">
                <Tick />
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* ROUNDS */}
      <section className="py-20 bg-bg0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className={shotFrame} data-animate="fade-up">
              <Image
                src="/images/deepblue/rounds.png"
                alt="DeepBlue Rounds: create the workflow, assign a crew position, execute on mobile, review and generate a report"
                width={1024}
                height={711}
                className="w-full h-auto"
              />
            </div>
            <div>
              <p className="text-xs text-accent font-bold uppercase tracking-widest mb-4">New in DeepBlue</p>
              <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">Rounds</h2>
              <p className="text-muted leading-relaxed mb-4">
                A maintenance routine that stays with the yacht when the crew changes. A round brings readings and maintenance tasks together in the order they are done. It is built on desktop, assigned to a crew position, and worked through step by step in the DeepBlue Mobile app, beside the machinery.
              </p>
              <p className="text-muted leading-relaxed">
                We set up the vessel&rsquo;s rounds as part of the build, so the routine is in place from the first day.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <figure className={shotFrame} data-animate="fade-up">
              <Image
                src="/images/deepblue/rounds-listing.png"
                alt="DeepBlue Rounds list on desktop, showing each round with its status, due time, group, assigned crew positions and interval"
                width={1800}
                height={870}
                className="w-full h-auto"
              />
            </figure>
            <p className="text-[13px] text-muted mt-3.5">
              The rounds list on desktop: what is due, who it is assigned to and how often it repeats.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-8">
              <div>
                <figure className={shotFrame} data-animate="fade-up">
                  <Image
                    src="/images/deepblue/rounds-step.png"
                    alt="A step in a DeepBlue round, with the reading being entered beside the last ten readings for that channel"
                    width={1800}
                    height={640}
                    className="w-full h-auto"
                  />
                </figure>
                <p className="text-[13px] text-muted mt-3.5">
                  Each step shows the last ten readings beside the new one.
                </p>
              </div>
              <div>
                <figure className={shotFrame} data-animate="fade-up">
                  <Image
                    src="/images/deepblue/rounds-review.png"
                    alt="The final review of a DeepBlue round, listing every reading taken before the round is finished"
                    width={1800}
                    height={640}
                    className="w-full h-auto"
                  />
                </figure>
                <p className="text-[13px] text-muted mt-3.5">
                  A final review of every reading before the round is closed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* WHAT WE BUILD */}
      <section className="py-20 bg-bg1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              What we build in DeepBlue
            </h2>
            <p className="text-muted leading-relaxed">
              A PMS is only as good as the data inside it. The database is built by senior engineering consultants with time served on board, so it is laid out the way an engineering team will use it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-animate-stagger>
            {builds.map((item) => (
              <div key={item.number} className="p-7 border border-white/8 bg-bg2/60" data-animate="fade-up">
                <p className="text-[11px] font-bold tracking-widest text-accent mb-3">{item.number}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* HOW A BUILD RUNS */}
      <section className="py-20 bg-bg0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              How a build runs
            </h2>
            <p className="text-muted leading-relaxed">
              We work from the vessel&rsquo;s own documentation and finish on board, checking the database against the equipment itself.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-animate-stagger>
            {steps.map((step) => (
              <div key={step.number} className="p-7 border border-white/8 bg-bg2/60" data-animate="fade-up">
                <p className="text-[11px] font-bold tracking-widest text-accent mb-3">{step.number}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mt-16 mb-6">
            New build or in service
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {routes.map((route) => (
              <div key={route.title} className="p-7 border border-white/8 bg-bg2/60">
                <h4 className="text-lg font-semibold text-white mb-2">{route.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{route.description}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-muted mt-7 max-w-3xl">
            Vessels of 25 to 49 m with their documentation in order are normally complete in four to six weeks. Vessels of 80 m and above take three to six months.
          </p>
        </div>
      </section>

      <HorizonLine />

      {/* PACKAGES */}
      <section className="py-20 bg-bg1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white mb-5 leading-tight">
              Packages
            </h2>
            <p className="text-muted leading-relaxed">
              DeepBlue is modular, and so is the build. Most vessels start with the five PMS equipment packages, taken together with site attendance and handover, and add the others as they need them.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {packages.map((item) => (
              <div key={item.number} className="grid grid-cols-[44px_1fr] gap-4 py-5 border-b border-white/8">
                <span className="text-[11px] font-bold tracking-widest text-accent pt-1.5">{item.number}</span>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mt-16 mb-6">
            Related services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-bg2/60 border border-white/5">
                <Tick />
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HorizonLine />

      {/* WHY DEEPBLUE, AND WHY FORELAND */}
      <section className="py-20 bg-bg0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-light text-white leading-tight">
              Why DeepBlue, and why Foreland
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" data-animate-stagger>
            {reasons.map((reason) => (
              <div key={reason.title} className="p-7 border border-white/8 bg-bg2/60" data-animate="fade-up">
                <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-muted mt-8 max-w-3xl">
            In Ancona, a 43-metre explorer yacht is due to launch in February 2027 with an ISM compliance and maintenance database from Foreland Marine and DeepBlue, loaded before the crew step aboard.
          </p>
          <p className="text-[13px] text-muted mt-4 max-w-3xl">
            DeepBlue software is supplied and licensed by DeepBlue, and the licence is contracted directly with them. Database build and operational set-up by an independent specialist is contracted separately. Foreland Marine is independent and recommends a system for each vessel on its merits. See the other{" "}
            <Link href="/tools/pms-database" className="text-accent hover:text-white transition-colors underline underline-offset-2">
              PMS platforms we work with
            </Link>
            .
          </p>
        </div>
      </section>

      <HorizonLine />

      {/* CTA */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-bg1 overflow-hidden">
        <Glow className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" color="rgba(30,155,255,0.12)" size={600} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-light text-white mb-4">
            Considering DeepBlue for your yacht?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
            Tell us about the vessel and we will come back with a scope and one fixed price.
          </p>
          <a
            href="mailto:info@forelandmarine.com?subject=DeepBlue"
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

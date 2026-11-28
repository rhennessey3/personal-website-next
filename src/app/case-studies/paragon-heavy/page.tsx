import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Paragon Heavy case study: 8 hours to 5 minutes",
  description:
    "How Rick Hennessey founded Paragon Heavy and built a 0-to-1 heavy-haul logistics platform whose AI-assisted compliance engine cut permit and route research from about 8 hours to 5 minutes per oversized load.",
};

const metrics = [
  { value: "8 hrs → 5 min", label: "Permit and route research per oversized load" },
  { value: "50 states", label: "Permit, weight-limit, escort and routing rules covered" },
  { value: "10-person", label: "Engineering, design and operations team" },
  { value: "2023–2026", label: "Founder and Head of Product" },
];

const built = [
  {
    name: "Compliance intelligence",
    body: "An AI-assisted engine that brings each state's permit, weight-limit, escort and routing requirements into one workflow, so a carrier can plan a load across all 50 states in one place.",
  },
  {
    name: "Route planning and dispatch",
    body: "Route planning and dispatch built around oversized loads, with live GPS visibility of vehicle location and load status.",
  },
  {
    name: "Contract to cash",
    body: "Contract management, checkout and payments, built to work within partner, regulatory and audit constraints.",
  },
  {
    name: "Shared workspaces",
    body: "Organization workspaces, tenant-aware access and role-based workflows, so carriers, pilot-car providers and partners work in one system while keeping control of their own accounts.",
  },
  {
    name: "Operations dashboard",
    body: "A dashboard that combines platform and third-party API data to show live location, load status, compliance state and contract-to-cash progress.",
  },
];

export default function ParagonHeavyCaseStudy() {
  return (
    <div className="-m-8 md:-m-16">
      <header className="bg-neutral-950 text-white px-8 md:px-16 py-16 md:py-24">
        <p className="text-sm uppercase tracking-widest text-neutral-400 mb-4">Case study · 0 to 1 · Logistics · AI</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 max-w-4xl">
          Paragon Heavy: from 8 hours to 5 minutes
        </h1>
        <p className="text-lg md:text-xl text-neutral-300 max-w-3xl">
          Founding and building a 0-to-1 operating platform for heavy-haul and oversized freight.
        </p>
      </header>

      <article className="px-8 md:px-16 py-12 space-y-12 max-w-5xl">
        <section className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-lg grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-bold">{m.value}</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{m.label}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">My role</h2>
          <p>
            I founded Paragon Heavy and led it as Head of Product from February 2023 to February 2026. I owned
            strategy, MVP definition, discovery, the roadmap, specifications and launch, and led a 10-person team
            across engineering, design and operations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">The problem</h2>
          <p>
            Moving an oversized load means meeting the rules of every state on the route: permits, weight limits,
            escort and pilot-car requirements, and routing restrictions. Each state sets its own. Researching them
            for a single load took roughly 8 hours, and the work was spread across carriers, pilot-car providers,
            logistics operators and regulators who had no shared system.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">Discovery</h2>
          <p>
            I ran continuous discovery across the whole load lifecycle: customer
            interviews, workflow mapping and iterative validation with freight carriers, pilot-car operators,
            logistics operators and regulatory contacts. Early conversations with operators and escort services
            tested where adoption would come from before we built.
          </p>
          <p>
            The clearest finding was that compliance research was the bottleneck that held up everything after
            it. That set the MVP: solve compliance first, then connect routing, dispatch and payments to it.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-semibold">What we built</h2>
          <p>
            A multi-tenant B2B platform that unifies compliance, route planning, dispatch, real-time visibility and
            contract-to-cash in one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {built.map((b) => (
              <div key={b.name} className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
                <h3 className="text-lg font-semibold mb-1">{b.name}</h3>
                <p className="text-neutral-600 dark:text-neutral-300">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">How the work got done</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Prioritized by operational bottlenecks, regulatory risk, market demand and time-to-value.</li>
            <li>Broke complex carrier, pilot-car and regulatory workflows into prioritized tickets and releases.</li>
            <li>Ran onboarding and enablement sessions for operators and stakeholders on each new release.</li>
            <li>Led go-to-market, partner and investor conversations.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">Result</h2>
          <p>
            Permit and route research for an oversized load dropped from roughly 8 hours to about 5 minutes,
            across all 50 states. Carriers, pilot-car providers and partners could plan, dispatch, track and get
            paid for a load in one shared system.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-semibold">More work</h2>
          <p>
            <Link href="/thinking?filter=case-studies" className="font-semibold underline underline-offset-4">
              See all case studies
            </Link>{" "}
            or read about{" "}
            <Link href="/about#ai" className="font-semibold underline underline-offset-4">how I use AI</Link>.
          </p>
        </section>

        <section className="space-y-4 pb-8">
          <h2 className="text-3xl font-semibold">Get in touch</h2>
          <ContactForm />
        </section>
      </article>
    </div>
  );
}

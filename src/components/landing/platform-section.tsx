import Link from "next/link";
import { BookOpen, FileText, MessageCircle } from "lucide-react";

const MODULES = [
  {
    name: "E.L.L.A.",
    fullName: "Executive & Legislative Legal Assistant",
    description:
      "AI-powered legal research engine grounded in R.A. 7160 and Philippine local governance laws. Get instant answers with citations from the Local Government Code.",
    icon: BookOpen,
    accent: "bg-gov-blue/10 text-gov-blue",
    iconAccent: "text-gov-blue",
  },
  {
    name: "O.B.R.A.",
    fullName: "Ordinance Builder & Review Assistant",
    description:
      "Draft, review, and finalize ordinances with AI-assisted compliance checking. Validates structure against legal templates and flags potential risks.",
    icon: FileText,
    accent: "bg-emerald-500/10 text-emerald-600",
    iconAccent: "text-emerald-600",
  },
  {
    name: "Y.A.L.A.",
    fullName: "Your Accessible Legislative Aide",
    description:
      "A friendly AI chatbot for citizens and staff. Ask about local ordinances, municipal services, and Sanggunian proceedings in plain Filipino or English.",
    icon: MessageCircle,
    accent: "bg-gov-gold/10 text-gov-gold",
    iconAccent: "text-gov-gold",
  },
] as const;

export default function PlatformSection() {
  return (
    <section id="platform" className="w-full bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
            Technology
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
            eSANGGUNI
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
          <p className="mt-6 text-base text-gov-navy/60 md:text-lg">
            AI-Powered Local Governance &mdash; three intelligent modules
            helping the Sanggunian research laws, draft ordinances, and serve
            constituents faster and more accurately.
          </p>
        </div>

        {/* Module Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.name}
                className="group rounded-xl border border-gov-blue-light bg-white p-6 transition-all hover:shadow-[var(--shadow-gov)]"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${mod.accent}`}
                >
                  <Icon className={`h-5 w-5 ${mod.iconAccent}`} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-gov-navy">
                  {mod.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium tracking-wide text-gov-navy/40 uppercase">
                  {mod.fullName}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gov-navy/60">
                  {mod.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/sign-in"
            className="inline-flex h-11 items-center rounded-lg bg-gov-navy px-8 text-sm font-semibold text-white shadow-[var(--shadow-gov)] transition-all hover:bg-gov-navy-light hover:shadow-[var(--shadow-gov-lg)]"
          >
            Staff Login to eSANGGUNI
          </Link>
        </div>
      </div>
    </section>
  );
}

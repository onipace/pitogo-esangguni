import type { SiteConfig } from "@/types";
import { Calendar, Users, MapPin, Ruler, Landmark } from "lucide-react";

interface AboutSectionProps {
  config: SiteConfig;
}

const FACTS = [
  { key: "founded", icon: Calendar, label: "Founded" },
  { key: "population", icon: Users, label: "Population" },
  { key: "barangayCount", icon: MapPin, label: "Barangays" },
  { key: "area", icon: Ruler, label: "Land Area" },
  { key: "incomeClass", icon: Landmark, label: "Classification" },
] as const;

export default function AboutSection({ config }: AboutSectionProps) {
  return (
    <section id="about" className="w-full bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
            The Sangguniang Bayan
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
          <p className="mt-6 text-base leading-relaxed text-gov-navy/60 md:text-lg">
            {config.aboutText}
          </p>
        </div>

        {/* Quick Facts Grid */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {FACTS.map((fact, idx) => {
            const Icon = fact.icon;
            const value = String(config[fact.key]);
            const isLastOdd = idx === FACTS.length - 1 && FACTS.length % 2 !== 0;
            return (
              <div
                key={fact.key}
                className={`flex flex-col items-center rounded-xl border border-gov-blue-light bg-gov-slate p-5 text-center transition-shadow hover:shadow-[var(--shadow-gov)] ${isLastOdd ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gov-navy/5">
                  <Icon className="h-5 w-5 text-gov-blue" />
                </div>
                <p className="mt-3 text-lg font-bold text-gov-navy">{value}</p>
                <p className="mt-0.5 text-xs font-medium text-gov-navy/50">
                  {fact.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

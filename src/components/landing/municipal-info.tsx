import type { SiteConfig } from "@/types";
import { MapPin, Phone, Mail } from "lucide-react";

interface MunicipalInfoProps {
  config: SiteConfig;
}

export default function MunicipalInfo({ config }: MunicipalInfoProps) {
  return (
    <section id="contact" className="w-full bg-gov-slate px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
            Municipal Information
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
        </div>

        {/* Info Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-4 rounded-xl border border-gov-blue-light bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gov-navy/5">
              <MapPin className="h-5 w-5 text-gov-blue" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gov-navy/40 uppercase">
                Address
              </p>
              <p className="mt-1 text-sm leading-relaxed text-gov-navy">
                {config.address}
              </p>
              <p className="mt-1 text-xs text-gov-navy/50">
                {config.province} &bull; {config.region}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-gov-blue-light bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gov-navy/5">
              <Phone className="h-5 w-5 text-gov-blue" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gov-navy/40 uppercase">
                Phone
              </p>
              <p className="mt-1 text-sm text-gov-navy">{config.contactPhone}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-gov-blue-light bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gov-navy/5">
              <Mail className="h-5 w-5 text-gov-blue" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gov-navy/40 uppercase">
                Email
              </p>
              <p className="mt-1 text-sm text-gov-navy">{config.contactEmail}</p>
            </div>
          </div>
        </div>

        {/* Barangay Count */}
        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gov-gold/20 bg-gov-gold-light/30 px-5 py-2 text-sm font-medium text-gov-navy">
            <MapPin className="h-4 w-4 text-gov-gold" />
            Serving {config.barangayCount} Barangays
          </span>
        </div>
      </div>
    </section>
  );
}

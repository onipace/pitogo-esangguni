import Link from "next/link";
import type { SiteConfig } from "@/types";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '';

interface FooterProps {
  config: SiteConfig;
}

export default function Footer({ config }: FooterProps) {
  return (
    <footer className="w-full bg-gov-navy-deep px-4 pt-12 pb-6">
      <div className="mx-auto max-w-6xl">
        {/* Gold Accent */}
        <div className="mb-10 h-px bg-gradient-to-r from-transparent via-gov-gold/30 to-transparent" />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* About Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Sangguniang Bayan ng Pitogo
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/40">
              The legislative body of the {config.municipalityName},{" "}
              {config.province}. Enacting ordinances and resolutions for the
              welfare of the people of Pitogo.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link
                  href="/#ordinances"
                  className="text-xs text-white/40 transition-colors hover:text-gov-gold"
                >
                  Ordinance Library
                </Link>
              </li>
              <li>
                <Link
                  href="/#leadership"
                  className="text-xs text-white/40 transition-colors hover:text-gov-gold"
                >
                  Sanggunian Members
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-xs text-white/40 transition-colors hover:text-gov-gold"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href={`${APP_URL}/sign-in`}
                  className="text-xs text-white/40 transition-colors hover:text-gov-gold"
                >
                  Staff Login
                </Link>
              </li>
              <li>
                <Link
                  href="/#platform"
                  className="text-xs text-white/40 transition-colors hover:text-gov-gold"
                >
                  About eSANGGUNI
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-2 space-y-1.5">
              <li className="text-xs text-white/40">{config.address}</li>
              <li className="text-xs text-white/40">{config.contactPhone}</li>
              <li className="text-xs text-white/40">{config.contactEmail}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {config.municipalityName},{" "}
            {config.province}. Powered by eSANGGUNI &mdash; AI-Powered Local
            Governance.
          </p>
          <p className="mt-1 text-[10px] text-white/20">
            Republic of the Philippines &bull; {config.province} &bull;{" "}
            {config.region}
          </p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";

interface HeroProps {
  tagline: string;
  onAskYala?: () => void;
}

export default function Hero({ tagline }: HeroProps) {
  return (
    <section className="relative flex min-h-screen flex-col">
      {/* Background Image — full section fill */}
      <Image
        src="/images/sb-profile.jpg"
        alt="Sangguniang Bayan members of Pitogo, Quezon — 2022–2025"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_10%]"
      />

      {/* Gold Accent Line */}
      <div className="absolute top-0 left-0 right-0 z-10 h-1 bg-[var(--gradient-gold)]" />

      {/* Very subtle tint — light mode barely touches photo, dark mode deeper */}
      <div className="absolute inset-0 bg-gov-navy-deep/15 dark:bg-gov-navy-deep/50" />

      {/* Spacer — pushes banner to bottom */}
      <div className="flex-1" />

      {/* ── TEXT BANNER ── sits at the very bottom, fully visible */}
      <div className="relative z-10">
        {/* Gradient bridge */}
        <div className="h-20 bg-gradient-to-b from-transparent via-gov-navy-deep/55 to-gov-navy-deep/90 dark:via-gov-navy-deep/65 dark:to-gov-navy-deep" />

        {/* Banner body — compact pb so caption stays in viewport */}
        <div className="bg-gov-navy-deep/90 pb-6 pt-0 dark:bg-gov-navy-deep">
          <div className="mx-auto max-w-7xl px-4 md:px-8">

            {/* Two-column: left = text, right = CTAs */}
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

              {/* Left */}
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-[0.25em] text-gov-gold uppercase md:text-xs">
                  Republic of the Philippines
                </p>
                <h1 className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl">
                  Sangguniang Bayan ng Pitogo
                </h1>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-px w-6 bg-gov-gold/50" />
                  <p className="text-sm font-semibold text-white/85 md:text-base">
                    Municipality of Pitogo, Province of Quezon
                  </p>
                </div>
              </div>

              {/* Right — CTAs */}
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:items-end">
                <a
                  href="#ordinances"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-gov-gold px-6 text-sm font-semibold text-gov-navy-deep shadow-lg transition-all hover:bg-gov-gold/90 hover:shadow-xl active:scale-[0.98]"
                >
                  Browse Ordinances
                </a>
                <a
                  href="#platform"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-gov-blue/85 px-6 text-sm font-bold text-white shadow-md transition-all hover:bg-gov-blue/75 hover:shadow-lg active:scale-[0.98]"
                >
                  Explore eSANGGUNI
                </a>
              </div>
            </div>

            {/* Caption — always visible */}
            <p className="mt-3 text-[10px] text-white/30 md:text-right">
              2022–2025 Sangguniang Bayan Members · Pitogo, Quezon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

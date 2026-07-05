const ACTIVITIES = [
  {
    caption: "Regular Session",
    description: "Weekly Sanggunian sessions every Monday",
    gradient: "from-gov-navy to-gov-blue",
  },
  {
    caption: "Committee Hearings",
    description: "Standing committee deliberations",
    gradient: "from-gov-blue to-gov-navy-light",
  },
  {
    caption: "Public Consultations",
    description: "Community engagement and feedback",
    gradient: "from-gov-navy-light to-gov-navy",
  },
  {
    caption: "Barangay Assemblies",
    description: "Coordination with 39 barangays",
    gradient: "from-gov-navy to-gov-navy-deep",
  },
] as const;

export default function ActivitiesSection() {
  return (
    <section className="w-full bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
            Sessions
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
            Sessions & Activities
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {ACTIVITIES.map((item) => (
            <div
              key={item.caption}
              className={`group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br ${item.gradient} p-4 transition-shadow hover:shadow-[var(--shadow-gov-lg)]`}
            >
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

              {/* Photo Coming Soon overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70 backdrop-blur-sm">
                  Photo coming soon
                </span>
              </div>

              <div className="relative">
                <p className="text-sm font-semibold text-white drop-shadow-md">
                  {item.caption}
                </p>
                <p className="mt-0.5 text-xs text-white/60">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

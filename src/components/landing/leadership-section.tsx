import type { SanggunianMemberData } from "@/types";

interface LeadershipSectionProps {
  members: SanggunianMemberData[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
}

function MemberCard({
  member,
  featured = false,
}: {
  member: SanggunianMemberData;
  featured?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col items-center rounded-xl border text-center transition-shadow hover:shadow-[var(--shadow-gov)] ${
        featured
          ? "border-gov-gold/30 bg-gradient-to-b from-gov-gold-light/40 to-white p-6"
          : "border-gov-blue-light bg-white p-5"
      }`}
    >
      {/* Avatar */}
      <div
        className={`overflow-hidden rounded-full ${
          featured
            ? "h-24 w-24"
            : "h-16 w-16"
        }`}
        style={member.backdropColor ? { backgroundColor: member.backdropColor } : undefined}
      >
        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.honorific} ${member.name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center font-bold ${
              featured
                ? "bg-gov-navy text-lg text-white"
                : "bg-gov-blue-light text-sm text-gov-navy"
            }`}
          >
            {getInitials(member.name)}
          </div>
        )}
      </div>

      {/* Name */}
      <h3
        className={`font-semibold text-gov-navy ${
          featured ? "mt-3 text-base" : "mt-2 text-sm leading-tight"
        }`}
      >
        {featured ? (
          <>{member.honorific} {member.name}</>
        ) : (
          <>
            {member.honorific}{" "}
            {member.name.split(" ").slice(0, -1).join(" ")}
            <br />
            {member.name.split(" ").slice(-1)}
          </>
        )}
      </h3>

      {/* Position */}
      <p className="mt-1 text-xs font-medium text-gov-navy/50">
        {member.position}
      </p>

      {/* Ex-Officio Title */}
      {member.exOfficioTitle && (
        <span className="mt-1.5 inline-flex rounded-full bg-gov-gold/10 px-2.5 py-0.5 text-[10px] font-semibold text-gov-gold">
          {member.exOfficioTitle}
        </span>
      )}

      {/* Committee */}
      <span
        className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
          featured
            ? "bg-gov-navy/10 text-gov-navy"
            : "bg-gov-blue-light text-gov-navy/60"
        }`}
      >
        {member.committee}
      </span>
    </div>
  );
}

export default function LeadershipSection({ members }: LeadershipSectionProps) {
  const sorted = [...members].sort((a, b) => a.order - b.order);
  const viceMayor = sorted.find(
    (m) => m.position.includes("Vice Mayor") || m.position.includes("Presiding Officer")
  );
  const councilors = sorted.filter(
    (m) => m.position === "SB Member" && !m.isExOfficio
  );
  const exOfficio = sorted.filter((m) => m.isExOfficio);
  const secretary = sorted.find((m) => m.position === "SB Secretary");

  return (
    <section id="leadership" className="w-full bg-gov-slate px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
            Leadership
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
            Your Sangguniang Bayan
          </h2>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
          <p className="mt-4 text-sm text-gov-navy/50">
            The elected legislative body serving the people of Pitogo
          </p>
        </div>

        {/* Vice Mayor - Featured */}
        {viceMayor && (
          <div className="mt-12 flex justify-center">
            <div className="w-full max-w-xs">
              <MemberCard member={viceMayor} featured />
            </div>
          </div>
        )}

        {/* Councilors Grid */}
        {councilors.length > 0 && (
          <div className="mt-8">
            <p className="mb-4 text-center text-xs font-semibold tracking-widest text-gov-navy/40 uppercase">
              Councilors
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {councilors.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          </div>
        )}

        {/* Ex-Officio & Secretary Row */}
        {(exOfficio.length > 0 || secretary) && (
          <div className="mt-8">
            <p className="mb-4 text-center text-xs font-semibold tracking-widest text-gov-navy/40 uppercase">
              {exOfficio.length > 0 ? "Ex-Officio Members" : ""}
              {exOfficio.length > 0 && secretary ? " & " : ""}
              {secretary ? "Secretary" : ""}
            </p>
            <div className="flex flex-wrap items-stretch justify-center gap-3">
              {exOfficio.map((m) => (
                <div key={m.id} className="w-full min-w-[140px] max-w-[200px] sm:w-auto">
                  <MemberCard member={m} />
                </div>
              ))}
              {secretary && (
                <div className="w-full min-w-[140px] max-w-[200px] sm:w-auto">
                  <MemberCard member={secretary} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

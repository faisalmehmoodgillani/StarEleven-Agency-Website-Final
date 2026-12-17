import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import { founder, teamMembers } from "@/data/about";

function LinkedinIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.5a1.96 1.96 0 100 3.92 1.96 1.96 0 000-3.92zM20.5 20h-3.37v-5.9c0-1.41-.5-2.37-1.76-2.37-.96 0-1.53.65-1.78 1.27-.09.22-.11.53-.11.85V20H10.1s.05-10.68 0-11.5h3.38v1.63c.45-.7 1.25-1.7 3.05-1.7 2.23 0 3.9 1.46 3.9 4.59V20z" />
    </svg>
  );
}

export default function FounderAndTeam() {
  return (
    <section
      id="team"
      aria-labelledby="founder-team-heading"
      className="relative py-2xl bg-[#09090B] border-b border-zinc-800/80"
    >
      <div className="max-w-container mx-auto px-sm md:px-md">
        <div className="mb-xl max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#84CC16]/10 px-3.5 py-1 mb-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
            <span className="text-[#A3E635] text-xs font-mono font-semibold uppercase tracking-widest">
              Leadership &amp; Team
            </span>
          </div>
          <h2
            id="founder-team-heading"
            className="font-heading font-extrabold uppercase text-3xl sm:text-4xl text-white leading-[1.1]"
          >
            Meet The People Behind{" "}
            <span className="text-gradient-lime">StarEleven</span>
          </h2>
        </div>

        {/* Founder Spotlight Card */}
        <GlowCard className="p-lg sm:p-xl mb-xl">
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-lg items-center">
            <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#84CC16]/40 bg-zinc-900">
              <Image
                src={founder.image}
                alt={`${founder.name} — ${founder.role}`}
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>

            <div>
              <span className="block font-mono text-xs font-bold uppercase tracking-widest text-[#A3E635] mb-xs">
                Founder &amp; Lead Architect
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-1">
                {founder.name}
              </h3>
              <p className="text-sm font-medium text-zinc-300 mb-sm">
                {founder.role}
              </p>

              <p className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 mb-md">
                <MapPin className="w-3.5 h-3.5 text-[#84CC16]" />
                {founder.location}
              </p>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-md max-w-2xl">
                {founder.bio}
              </p>

              <div className="flex flex-wrap gap-2 mb-md">
                {founder.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-zinc-800 bg-[#0B0B0E] px-3 py-1 text-xs font-medium text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {founder.linkedin && (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#84CC16]/40 bg-[#84CC16]/10 px-4 py-2 text-xs font-semibold text-[#A3E635] hover:bg-[#84CC16] hover:text-[#09090B] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  Connect on LinkedIn
                </a>
              )}
            </div>
          </div>
        </GlowCard>

        {/* Team Grid */}
        {teamMembers.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
            {teamMembers.map((member) => (
              <GlowCard key={member.id} className="p-lg flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 mb-md">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <h3 className="font-heading text-lg font-bold text-white mb-0.5">
                  {member.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[#A3E635] mb-sm">
                  {member.role}
                </p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-md flex-1">
                  {member.bio}
                </p>

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-[#A3E635] transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    LinkedIn Profile
                  </a>
                )}
              </GlowCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
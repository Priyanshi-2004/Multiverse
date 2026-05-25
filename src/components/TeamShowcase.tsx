import { motion } from "framer-motion";
import { VERSES } from "@/data/verses";
import { SectionHeader } from "./VersesGrid";

export function TeamShowcase() {
  const members = VERSES.flatMap((v) =>
    v.team.map((t) => ({ ...t, verse: v.name, icon: v.icon, hue: v.hue }))
  ).slice(0, 12);

  return (
    <section id="team" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The Architects"
          title="Meet the Team"
          subtitle="Builders, dreamers, analysts — each one a node in the Multiverse network."
        />

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {members.map((m, i) => (
            <motion.div
              key={`${m.verse}-${m.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass p-5 text-center"
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-b ${m.hue} opacity-10 group-hover:opacity-25 transition-opacity`} />
              <div className={`mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br ${m.hue} text-2xl shadow-[0_0_30px_color-mix(in_oklab,var(--neon-cyan)_40%,transparent)]`}>
                {m.name[0]}
              </div>
              <div className="mt-3 font-semibold">{m.name}</div>
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {m.verse}
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2 py-0.5 text-[10px]">
                <span className={dot(m.role)} />
                {m.role}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">{m.project}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function dot(r: string) {
  if (r === "Beginner") return "h-1.5 w-1.5 rounded-full bg-emerald-400";
  if (r === "Intermediate") return "h-1.5 w-1.5 rounded-full bg-amber-400";
  return "h-1.5 w-1.5 rounded-full bg-rose-400";
}

import { motion } from "framer-motion";
import { VERSES } from "@/data/verses";
import { Users, Layers } from "lucide-react";

export function VersesGrid() {
  return (
    <section id="verses" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The Worlds"
          title="Explore the Verses"
          subtitle="Twelve intelligence worlds, each engineered by a dedicated team across three frontiers of mastery."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VERSES.map((v, i) => (
            <motion.article
              key={v.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative overflow-hidden rounded-2xl glass p-6 transition-shadow hover:shadow-[0_0_40px_color-mix(in_oklab,var(--neon-purple)_30%,transparent)]"
            >
              <div
                className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${v.hue} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30`}
              />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className={`grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br ${v.hue} text-3xl shadow-[0_0_30px_color-mix(in_oklab,var(--neon-cyan)_40%,transparent)]`}>
                    {v.icon}
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    Verse
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{v.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>

                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-neon-cyan" /> 3 members</span>
                  <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-neon-pink" /> 3 projects</span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {v.team.map((t) => (
                    <div key={t.name} className="rounded-lg border border-white/10 bg-white/5 p-2 text-center">
                      <div className={`mx-auto h-1.5 w-1.5 rounded-full ${dotColor(t.role)}`} />
                      <div className="mt-1 text-[11px] font-medium">{t.name}</div>
                      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{t.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function dotColor(r: string) {
  if (r === "Beginner") return "bg-emerald-400 shadow-[0_0_8px_#34d399]";
  if (r === "Intermediate") return "bg-amber-400 shadow-[0_0_8px_#fbbf24]";
  return "bg-rose-400 shadow-[0_0_8px_#fb7185]";
}

export function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_var(--neon-cyan)]" />
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-cosmic mt-4 text-4xl font-bold tracking-tight md:text-6xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-4 max-w-2xl text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

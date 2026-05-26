import { motion, AnimatePresence } from "framer-motion";
import { VERSES, STATS } from "@/data/verses";
import { Users, Layers } from "lucide-react";
import CountUp from "react-countup";
import { useMemo, useState } from "react";

type Project = { verse: string; student: string; role: string; project: string };

export function VersesGrid() {
  const [difficulty, setDifficulty] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  // Build flattened projects list from VERSES
  const projects: Project[] = useMemo(() => {
    const list: Project[] = [];
    for (const v of VERSES as any[]) {
      const verseName = v.name;
      for (const t of v.team || []) {
        list.push({ verse: verseName, student: t.name, role: t.role, project: t.project || '' });
      }
    }
    return list;
  }, []);

  // Filters (only by difficulty now)
  const filtered = useMemo(() => {
    return projects.filter(p => (difficulty === 'All' ? true : p.role === difficulty));
  }, [projects, difficulty]);

  // versesList removed — verse filter UI was removed per request

  return (
    <section id="verses" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The Worlds"
          title="Explore the Verses"
          subtitle="Twelve intelligence worlds, each engineered by a dedicated team across three frontiers of mastery."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <StatsCard stats={{
            totalVerses: (VERSES as any[]).length,
            totalProjects: Array.from(new Set(projects.filter(p => p.project).map(p => p.project))).length,
            totalStudents: Array.from(new Set(projects.filter(p => p.project).map(p => p.student))).length,
            beginner: Array.from(new Set(projects.filter(p => p.role === 'Beginner' && p.project).map(p => p.project))).length,
            intermediate: Array.from(new Set(projects.filter(p => p.role === 'Intermediate' && p.project).map(p => p.project))).length,
            advanced: Array.from(new Set(projects.filter(p => p.role === 'Advanced' && p.project).map(p => p.project))).length,
          }} />
          <FilterCard
            difficulty={difficulty}
            setDifficulty={setDifficulty}
          />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div layout className="grid grid-cols-1 gap-8">
              {(VERSES as any[]).map((v) => {
                // Only count/display projects that have a valid project URL
                const verseProjects = filtered.filter(p => p.verse === v.name && p.project);
                // count unique project URLs to avoid duplicates
                const uniqueCount = new Set(verseProjects.map(p => p.project)).size;
                if (uniqueCount === 0) return null;
                return (
                  <motion.section key={v.name} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${v.hue} text-2xl`}>{v.icon}</div>
                        <div>
                          <h3 className="text-2xl font-semibold">{v.name}</h3>
                          <p className="text-sm text-muted-foreground">{v.description}</p>
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {['Beginner', 'Intermediate', 'Advanced'].map((role) => {
                        const p = verseProjects.find(x => x.role === role && x.project);
                        if (!p) return null;
                        return (
                          <ProjectCard key={v.name + role} project={{ ...p, verse: v.name }} verseHue={v.hue} />
                        );
                      })}
                    </div>
                  </motion.section>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function StatsCard({ stats }: { stats: any }) {
  stats = stats || STATS || { totalVerses: (VERSES as any[]).length, totalProjects: 0, totalStudents: 0, beginner: 0, intermediate: 0, advanced: 0 } as any;
  return (
    <div className="glass rounded-2xl p-6">
      <h4 className="text-sm font-semibold">Statistics</h4>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-xs text-muted-foreground">Verses</div>
          <div className="mt-2 text-2xl font-bold text-neon-cyan"><CountUp end={stats.totalVerses} duration={1.4} /></div>
        </div>
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-xs text-muted-foreground">Projects</div>
          <div className="mt-2 text-2xl font-bold text-neon-pink"><CountUp end={stats.totalProjects} duration={1.4} /></div>
        </div>
        <div className="rounded-lg bg-white/5 p-3 text-center">
          <div className="text-xs text-muted-foreground">Students</div>
          <div className="mt-2 text-2xl font-bold text-emerald-400"><CountUp end={stats.totalStudents} duration={1.4} /></div>
        </div>
      </div>
    </div>
  );
}

function FilterCard({ difficulty, setDifficulty }: { difficulty: any; setDifficulty: any }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h4 className="text-sm font-semibold">Filters</h4>
      <div className="mt-4">
        <div className="mb-3 text-xs text-muted-foreground">Difficulty</div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((d) => (
            <button key={d} onClick={() => setDifficulty(d as any)} className={`rounded-full px-3 py-1 text-sm ${difficulty === d ? 'bg-white/10' : 'bg-white/3'}`}>
              {d}
            </button>
          ))}
        </div>

        {/* Verse filter removed by request */}
      </div>
    </div>
  );
}

// VerseSelect removed — verse filter UI not needed

function ProjectCard({ project, verseHue }: { project: Project; verseHue: string }) {
  const badge = project.role;
  return (
    <motion.article layout whileHover={{ y: -8, scale: 1.02 }} className={`group relative overflow-hidden rounded-2xl glass p-4 border border-white/5`}>
      <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${verseHue} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30`} />
      <div className="relative flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">{project.student || '—'}</div>
            <div className={`rounded-full px-2 py-1 text-[11px] ${badge === 'Beginner' ? 'bg-emerald-400' : badge === 'Intermediate' ? 'bg-amber-400' : 'bg-rose-400'} text-black`}>{badge}</div>
          </div>
          <h4 className="mt-3 text-lg font-semibold text-white/95 break-words whitespace-normal">
            {project.project ? (
              <a href={project.project} target="_blank" rel="noreferrer" className="break-words text-neon-cyan underline">{project.project}</a>
            ) : (
              'No project name/URL'
            )}
          </h4>
          <div className="mt-2 text-xs text-muted-foreground">{project.verse}</div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          {project.project ? (
            <a href={project.project} className="text-sm text-neon-cyan underline truncate" target="_blank" rel="noreferrer">Open Project</a>
          ) : (
            <span className="text-sm text-muted-foreground">No project</span>
          )}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-4 w-4 text-neon-cyan" />
            <Layers className="h-4 w-4 text-neon-pink" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function dotColor(r: string) {
  if (r === 'Beginner') return 'bg-emerald-400 shadow-[0_0_8px_#34d399]';
  if (r === 'Intermediate') return 'bg-amber-400 shadow-[0_0_8px_#fbbf24]';
  return 'bg-rose-400 shadow-[0_0_8px_#fb7185]';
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

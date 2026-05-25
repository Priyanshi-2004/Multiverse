import { motion } from "framer-motion";
import { SectionHeader } from "./VersesGrid";
import { Cpu, Sparkles, Code2 } from "lucide-react";

const projects = [
  {
    level: "Beginner",
    color: "from-emerald-400/30 to-emerald-400/5",
    badge: "bg-emerald-400/20 text-emerald-300 border-emerald-400/40",
    title: "Sales Pulse Dashboard",
    verse: "DataVerse",
    member: "Aanya",
    stack: ["React", "Recharts", "Tailwind"],
    icon: Code2,
    desc: "Live KPI dashboard with filterable cohorts and animated metric cards.",
  },
  {
    level: "Intermediate",
    color: "from-amber-300/30 to-amber-300/5",
    badge: "bg-amber-300/20 text-amber-200 border-amber-300/40",
    title: "Churn Prediction Lab",
    verse: "DataVerse",
    member: "Rohit",
    stack: ["Python", "Scikit-learn", "Streamlit"],
    icon: Cpu,
    desc: "Probability forecasting with feature importance and what-if simulation.",
  },
  {
    level: "Advanced",
    color: "from-rose-400/30 to-rose-400/5",
    badge: "bg-rose-400/20 text-rose-200 border-rose-400/40",
    title: "AI Insight Engine",
    verse: "DataVerse",
    member: "Meera",
    stack: ["TensorFlow", "FastAPI", "Plotly"],
    icon: Sparkles,
    desc: "Generative analytics — natural-language queries become interactive visuals.",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Three Frontiers"
          title="Beginner · Intermediate · Advanced"
          subtitle="Every Verse ships three projects, each owned by a single member, each pushing further into intelligence."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -10, rotate: -0.5 }}
                className={`group relative overflow-hidden rounded-2xl glass p-6`}
              >
                <div className={`absolute inset-0 -z-10 bg-gradient-to-b ${p.color} opacity-60`} />
                <div className="flex items-center justify-between">
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-widest ${p.badge}`}>
                    {p.level}
                  </span>
                  <Icon className="h-5 w-5 text-neon-cyan" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-muted-foreground">{p.verse}</span>
                  <span className="text-neon-cyan">→ {p.member}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

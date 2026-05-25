import { motion } from "framer-motion";
import { SectionHeader } from "./VersesGrid";
import { Brain, MessageCircle, Sparkles, LineChart, Compass } from "lucide-react";

const modules = [
  { icon: Brain, title: "AI Predictions", desc: "Forecast tomorrow with calibrated confidence." },
  { icon: MessageCircle, title: "Sentiment Analysis", desc: "Read the emotion behind every signal." },
  { icon: Sparkles, title: "Recommendation Systems", desc: "Surface the next best move, automatically." },
  { icon: Compass, title: "Smart Insights", desc: "Narrative AI that explains every chart." },
  { icon: LineChart, title: "Forecasting Models", desc: "Time-series intelligence for any domain." },
];

export function AIFeatures() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Intelligence Core"
          title="AI Modules"
          subtitle="Plug into the cognitive layer powering every Verse."
        />
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl glass p-6"
              >
                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-neon-purple/30 blur-2xl transition-opacity group-hover:opacity-80" />
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 border border-white/10 animate-pulse-glow">
                  <Icon className="h-6 w-6 text-neon-cyan" />
                </div>
                <h4 className="mt-4 font-semibold">{m.title}</h4>
                <p className="mt-1.5 text-sm text-muted-foreground">{m.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

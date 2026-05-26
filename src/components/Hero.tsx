import { motion } from "framer-motion";
import { Sparkles, Rocket, BarChart3 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24">
      {/* Orbit rings */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        {[420, 620, 820, 1020].map((s, i) => (
          <div
            key={s}
            className="absolute rounded-full border border-white/10"
            style={{
              width: s,
              height: s,
              animation: `${i % 2 ? "orbit-reverse" : "orbit"} ${20 + i * 8}s linear infinite`,
            }}
          >
            <span
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-neon-cyan"
              style={{ boxShadow: "0 0 20px var(--neon-cyan)" }}
            />
            {i === 1 && (
              <span
                className="absolute top-1/2 -right-2 h-4 w-4 -translate-y-1/2 rounded-full bg-neon-pink"
                style={{ boxShadow: "0 0 24px var(--neon-pink)" }}
              />
            )}
            {i === 2 && (
              <span
                className="absolute -bottom-2 left-1/3 h-3.5 w-3.5 rounded-full bg-neon-purple"
                style={{ boxShadow: "0 0 24px var(--neon-purple)" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Nebula glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.65 0.28 300 / 0.45), oklch(0.7 0.22 250 / 0.25), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-neon-cyan" />
          AI Analytics Ecosystem · v1.0
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-cosmic text-6xl font-bold leading-[1.05] tracking-tight md:text-8xl"
        >
          MULTIVERSE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          One Platform. <span className="text-neon-cyan">Infinite Intelligence Worlds.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#verses"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan px-6 py-3 font-medium text-white shadow-[0_0_40px_var(--neon-purple)] transition-transform hover:scale-105"
          >
            <Rocket className="h-4 w-4" /> Explore Worlds
          </a>
          <a
            href="#projects"
            className="rounded-full border border-neon-cyan/50 bg-white/5 px-6 py-3 font-medium text-neon-cyan backdrop-blur transition-all hover:bg-neon-cyan/10 hover:shadow-[0_0_30px_var(--neon-cyan)]"
          >
            View Projects
          </a>
          <a
            href="#dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-foreground backdrop-blur transition-all hover:border-neon-pink/60 hover:text-neon-pink"
          >
            <BarChart3 className="h-4 w-4" /> Explore Analytics
          </a>
        </motion.div>

        {/* Floating preview chips */}
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { k: "TravelVerse", l: "Travel Analytics" },
            { k: "EcoVerse", l: "Environmental Insights" },
            { k: "CyberVerse", l: "Cybersecurity Analysis" },
            { k: "HealthVerse", l: "Healthcare Predictions" },
            { k: "SocialVerse", l: "Social Media Trends" },
            { k: "BusinessVerse", l: "Market Intelligence" },
            { k: "AIVerse", l: "AI Prototypes" },
            { k: "FinanceVerse", l: "Financial Forecasting" },

          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="glass rounded-2xl p-4 animate-float"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <div className="text-cosmic text-3xl font-bold">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

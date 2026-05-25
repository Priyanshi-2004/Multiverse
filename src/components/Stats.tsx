import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  { v: 240, l: "Students" },
  { v: 36, l: "Projects" },
  { v: 108, l: "AI Models" },
  { v: 64, l: "Dashboards" },
  { v: 12, l: "Worlds Connected" },
];

export function Stats() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl glass p-10">
          <div className="pointer-events-none absolute -inset-10 -z-10 bg-gradient-to-r from-neon-purple/30 via-neon-blue/20 to-neon-cyan/30 blur-3xl" />
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-cosmic text-5xl font-bold">
                  <CountUp end={s.v} duration={2.5} enableScrollSpy scrollSpyOnce />+
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

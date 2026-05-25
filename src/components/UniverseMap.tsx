import { motion } from "framer-motion";
import { SectionHeader } from "./VersesGrid";
import { VERSES } from "@/data/verses";

export function UniverseMap() {
  const nodes = VERSES.slice(0, 9);
  const radius = 220;
  return (
    <section id="universe" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="The Map"
          title="Interactive Universe"
          subtitle="A living galaxy of worlds — every node a Verse, every line a connection through intelligence."
        />

        <div className="relative mx-auto mt-20 grid h-[560px] place-items-center">
          {/* Orbit rings */}
          {[180, 280, 380].map((r, i) => (
            <div
              key={r}
              className="absolute rounded-full border border-white/10"
              style={{
                width: r * 2,
                height: r * 2,
                animation: `${i % 2 ? "orbit-reverse" : "orbit"} ${30 + i * 10}s linear infinite`,
              }}
            />
          ))}

          {/* Connection lines */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            {nodes.map((_, i) => {
              const angle = (i / nodes.length) * Math.PI * 2;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              return (
                <line
                  key={i}
                  x1="50%"
                  y1="50%"
                  x2={`calc(50% + ${x}px)`}
                  y2={`calc(50% + ${y}px)`}
                  stroke="url(#linegrad)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  opacity="0.5"
                />
              );
            })}
            <defs>
              <linearGradient id="linegrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center */}
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative z-10 grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan text-center font-bold text-white shadow-[0_0_80px_var(--neon-purple)]"
          >
            <div>
              <div className="text-2xl">🌌</div>
              <div className="text-xs tracking-widest">MULTIVERSE</div>
            </div>
          </motion.div>

          {/* Verse nodes */}
          {nodes.map((v, i) => {
            const angle = (i / nodes.length) * 360;
            return (
              <motion.div
                key={v.name}
                whileHover={{ scale: 1.2 }}
                className="absolute left-1/2 top-1/2 z-10"
                style={{
                  transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg) translate(-50%, -50%)`,
                }}
              >
                <div className="group relative">
                  <div className="grid h-16 w-16 place-items-center rounded-full glass text-2xl transition-shadow group-hover:shadow-[0_0_30px_var(--neon-cyan)]">
                    {v.icon}
                  </div>
                  <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-widest text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    {v.name}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

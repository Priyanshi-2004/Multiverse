import { motion } from "framer-motion";
import CountUp from "react-countup";
import { SectionHeader } from "./VersesGrid";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { Activity, TrendingUp, Brain, Zap } from "lucide-react";

const area = Array.from({ length: 12 }).map((_, i) => ({
  x: i,
  v: 40 + Math.sin(i / 1.5) * 20 + i * 4,
}));
const bars = Array.from({ length: 7 }).map((_, i) => ({
  d: ["M", "T", "W", "T", "F", "S", "S"][i],
  v: 30 + Math.round(Math.random() * 60),
}));
const pie = [
  { n: "Vision", v: 35 },
  { n: "NLP", v: 28 },
  { n: "Forecast", v: 22 },
  { n: "Other", v: 15 },
];
const pieColors = ["#a78bfa", "#22d3ee", "#f472b6", "#60a5fa"];

const kpis = [
  { label: "Active Users", value: 18420, icon: Activity, suffix: "" },
  { label: "Predictions / sec", value: 942, icon: Zap, suffix: "" },
  { label: "Model Accuracy", value: 97.4, icon: Brain, suffix: "%" },
  { label: "Growth", value: 32, icon: TrendingUp, suffix: "%" },
];

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Living Dashboards"
          title="Analytics that breathe"
          subtitle="Glassmorphic widgets, real-time charts, and AI co-pilots — composed into a single immersive cockpit."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-16"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-neon-purple/30 via-neon-blue/20 to-neon-cyan/30 blur-3xl" />
          <div className="glass rounded-3xl p-6 md:p-8">
            {/* KPI row */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {kpis.map((k, i) => {
                const Icon = k.icon;
                return (
                  <motion.div
                    key={k.label}
                    whileHover={{ y: -4 }}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span className="text-xs uppercase tracking-wider">{k.label}</span>
                      <Icon className="h-4 w-4 text-neon-cyan" />
                    </div>
                    <div className="mt-2 text-2xl font-semibold text-cosmic">
                      <CountUp end={k.value} duration={2} decimals={k.suffix === "%" && k.value % 1 !== 0 ? 1 : 0} separator="," />
                      {k.suffix}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Charts */}
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 lg:col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="text-sm font-medium">Predictive signal</h4>
                  <span className="text-xs text-neon-cyan">+12.4% this week</span>
                </div>
                <div className="h-56">
                  <ResponsiveContainer>
                    <AreaChart data={area}>
                      <defs>
                        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.7} />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="x" hide />
                      <Tooltip contentStyle={{ background: "rgba(20,16,40,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                      <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={2} fill="url(#g1)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h4 className="mb-2 text-sm font-medium">Model mix</h4>
                <div className="h-56">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={pie} dataKey="v" innerRadius={45} outerRadius={75} paddingAngle={4}>
                        {pie.map((_, i) => (
                          <Cell key={i} fill={pieColors[i]} stroke="transparent" />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "rgba(20,16,40,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 lg:col-span-3">
                <h4 className="mb-2 text-sm font-medium">Weekly throughput</h4>
                <div className="h-44">
                  <ResponsiveContainer>
                    <BarChart data={bars}>
                      <XAxis dataKey="d" stroke="rgba(255,255,255,0.4)" />
                      <Tooltip contentStyle={{ background: "rgba(20,16,40,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                      <Bar dataKey="v" radius={[8, 8, 0, 0]}>
                        {bars.map((_, i) => (
                          <Cell key={i} fill={i % 2 ? "#a78bfa" : "#22d3ee"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

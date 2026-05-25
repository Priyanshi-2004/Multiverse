import { SectionHeader } from "./VersesGrid";

const techs = ["Python", "SQL", "Power BI", "Tableau", "Streamlit", "TensorFlow", "React", "Scikit-learn", "Plotly", "Three.js"];

export function TechMarquee() {
  const row = [...techs, ...techs];
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="The Stack" title="Built with the best" />
        <div className="relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex w-max gap-4 animate-marquee">
            {row.map((t, i) => (
              <div
                key={i}
                className="glass rounded-xl px-6 py-4 text-sm font-medium text-muted-foreground transition-colors hover:text-neon-cyan whitespace-nowrap"
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

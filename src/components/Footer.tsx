import { Orbit } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative px-6 pb-12 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-3xl p-10 text-center">
          <div className="mx-auto inline-flex items-center gap-2">
            <Orbit className="h-7 w-7 text-neon-cyan animate-orbit-slow" />
            <span className="text-cosmic text-2xl font-bold">MULTIVERSE</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">One Platform. Infinite Intelligence Worlds.</p>
          <div className="mt-6 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            © {new Date().getFullYear()} · Crafted across the cosmos
          </div>
        </div>
      </div>
    </footer>
  );
}

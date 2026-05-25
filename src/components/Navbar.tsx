import { motion } from "framer-motion";
import { Orbit } from "lucide-react";

const links = [
  { href: "#verses", label: "Verses" },
  { href: "#projects", label: "Projects" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#universe", label: "Universe" },
  { href: "#team", label: "Team" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4"
    >
      <nav className="glass flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-wide">
          <span className="relative grid h-8 w-8 place-items-center">
            <Orbit className="h-7 w-7 text-neon-cyan animate-orbit-slow" />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-neon-pink shadow-[0_0_10px_var(--neon-pink)]" />
          </span>
          <span className="text-cosmic text-lg">MULTIVERSE</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-neon-cyan">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#verses"
          className="rounded-full bg-gradient-to-r from-neon-purple to-neon-blue px-4 py-2 text-sm font-medium text-white shadow-[0_0_20px_var(--neon-purple)] transition-transform hover:scale-105"
        >
          Launch
        </a>
      </nav>
    </motion.header>
  );
}

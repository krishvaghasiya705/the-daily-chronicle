import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Search, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/news", label: "Latest News" },
  { to: "/videos", label: "Videos" },
  { to: "/funny", label: "Funny" },
  { to: "/community", label: "Community" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const { theme, toggle } = useTheme();
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b-2 border-foreground bg-background transition-shadow ${scrolled ? "shadow-[0_4px_0_0_rgba(0,0,0,0.04)]" : ""}`}
    >
      {/* Masthead bar */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[10px] kicker">
          <span>Vol. XII · No. 142 · Wed, May 20, 2026</span>
          <span className="hidden md:inline">Established 2024 · A Sarthak Mehra Publication</span>
          <button onClick={toggle} aria-label="Toggle theme" className="flex items-center gap-1 hover:text-breaking">
            {theme === "dark" ? <Sun size={12} /> : <Moon size={12} />}
            {theme === "dark" ? "Day Edition" : "Night Edition"}
          </button>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between gap-4 py-3">
          <Link to="/" className="group flex items-baseline gap-2">
            <span className="headline text-2xl md:text-3xl">SubdaySarthak</span>
            <span className="kicker hidden md:inline text-breaking">·THE EDITION·</span>
          </Link>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q)}`;
            }}
            className="hidden md:flex items-center gap-2 border-b border-foreground/60 pb-1 w-72"
          >
            <Search size={14} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the archive…"
              className="bg-transparent flex-1 outline-none text-sm font-mono"
            />
          </form>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* Nav row */}
        <nav className="hidden md:flex items-center justify-center gap-8 border-t-2 border-double border-foreground py-3">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="kicker relative text-foreground hover:text-breaking transition-colors"
              activeProps={{ className: "text-breaking" }}
            >
              {l.label}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-breaking transition-all hover:w-full" />
            </Link>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t-2 border-double border-foreground"
          >
            <div className="flex flex-col p-4 gap-3">
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="kicker text-lg">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

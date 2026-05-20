import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Ticker } from "./Ticker";
import { SmoothScroll } from "./SmoothScroll";
import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";

export function SiteLayout({ children, showTicker = true }: { children: React.ReactNode; showTicker?: boolean }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="paper-grain min-h-screen flex flex-col">
      <SmoothScroll />
      <Navbar />
      {showTicker && <Ticker />}
      <motion.main
        key={path}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}

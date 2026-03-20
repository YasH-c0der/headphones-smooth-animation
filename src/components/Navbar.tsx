"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 50], [0, 1]);
  const pointerEvents = useTransform(scrollY, [0, 50], ["none", "auto"]);

  return (
    <motion.nav
      style={{ opacity, pointerEvents: pointerEvents as unknown as "auto" | "none" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-panel border-b border-white/10"
    >
      <div className="text-white/90 font-bold tracking-tight text-lg">
        WH-1000XM6
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
        <a href="#overview" className="hover:text-white transition-colors">Overview</a>
        <a href="#technology" className="hover:text-white transition-colors">Technology</a>
        <a href="#noise-cancelling" className="hover:text-white transition-colors">Noise Cancelling</a>
        <a href="#specs" className="hover:text-white transition-colors">Specs</a>
      </div>

      <button className="relative px-5 py-2 text-sm font-semibold text-white bg-black rounded-full shadow-[0_0_15px_rgba(0,214,255,0.3)] hover:shadow-[0_0_20px_rgba(0,214,255,0.5)] transition-shadow">
        <span className="absolute inset-0 rounded-full border border-transparent bg-primary-gradient opacity-50" style={{ WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", padding: "1px" }}></span>
        Experience WH-1000XM6
      </button>
    </motion.nav>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Opacity transforms for each section based on comprehensive scroll map:
  // Hero: 0 - 0.15
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [1, 1, 0, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Engineering: 0.15 - 0.40
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.4], [0, 1, 1, 0]);
  const engX = useTransform(scrollYProgress, [0.15, 0.25], [-50, 0]);

  // Noise Cancelling: 0.40 - 0.65
  const ncOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
  const ncX = useTransform(scrollYProgress, [0.4, 0.5], [50, 0]);

  // Sound: 0.65 - 0.85
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.75, 0.8, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

  // Reassembly & CTA: 0.85 - 1.0
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.95, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.95], [50, 0]);

  return (
    <main ref={containerRef} className="relative w-full bg-background" style={{ height: "500vh" }}>
      <Navbar />

      {/* Sticky Canvas Background */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
         {/* Subtle radial gradient behind canvas for depth */}
         <div className="absolute inset-0 bg-hero-gradient opacity-60 pointer-events-none" />
         <CanvasSequence scrollContainerRef={containerRef} />
      </div>

      {/* Storytelling Overlays */}
      <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none">
        
        {/* 1. HERO (0 - 15%) */}
        <section className="sticky top-0 h-screen w-full flex flex-col items-center justify-center text-center px-6">
          <motion.div style={{ opacity: heroOpacity, y: heroY }} className="max-w-4xl pt-[40vh]">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl text-gradient bg-gradient-to-b from-white to-white/70">
              Sony WH-1000XM6
            </h1>
            <h2 className="text-2xl md:text-3xl text-white/90 font-medium mb-4">
              Silence, perfected.
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
              Flagship wireless noise cancelling, re-engineered for a world that never stops.
            </p>
          </motion.div>
        </section>

        {/* 2. ENGINEERING REVEAL (15 - 40%) */}
        <section className="sticky top-0 h-screen w-full flex flex-col justify-center items-start px-8 md:px-24">
          <motion.div style={{ opacity: engOpacity, x: engX }} className="max-w-md pointer-events-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Precision-engineered <br/><span className="text-gradient bg-primary-gradient">for silence.</span>
            </h2>
            <div className="space-y-6 text-lg text-white/60">
              <p>Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.</p>
              <p>Every component is tuned for balance, power, and comfort—hour after hour.</p>
            </div>
          </motion.div>
        </section>

        {/* 3. NOISE CANCELLING (40 - 65%) */}
        <section className="sticky top-0 h-screen w-full flex flex-col justify-center items-end px-8 md:px-24 text-right">
          <motion.div style={{ opacity: ncOpacity, x: ncX }} className="max-w-md pointer-events-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Adaptive noise cancelling, <br/>redefined.
            </h2>
            <ul className="space-y-6 text-lg text-white/60 flex flex-col items-end">
              <li className="flex items-center gap-4">
                 <span>Multi-microphone array listens in every direction.</span>
                 <div className="w-1.5 h-1.5 rounded-full bg-electricCyan shadow-[0_0_10px_#00D6FF]"></div>
              </li>
              <li className="flex items-center gap-4">
                 <span>Real-time noise analysis adjusts to your environment.</span>
                 <div className="w-1.5 h-1.5 rounded-full bg-electricCyan shadow-[0_0_10px_#00D6FF]"></div>
              </li>
              <li className="flex items-center gap-4">
                 <span>Your music stays pure—planes, trains, and crowds fade away.</span>
                 <div className="w-1.5 h-1.5 rounded-full bg-electricCyan shadow-[0_0_10px_#00D6FF]"></div>
              </li>
            </ul>
          </motion.div>
        </section>

        {/* 4. SOUND & UPSCALING (65 - 85%) */}
        <section className="sticky top-0 h-screen w-full flex flex-col justify-end pb-32 items-center px-6 text-center">
          <motion.div style={{ opacity: soundOpacity, y: soundY }} className="max-w-3xl glass-panel p-10 rounded-3xl pointer-events-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Immersive, lifelike sound.
            </h2>
            <div className="space-y-4 text-lg text-white/70">
              <p>High-performance drivers unlock detail, depth, and texture in every track.</p>
              <p>AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.</p>
            </div>
          </motion.div>
        </section>

        {/* 5. REASSEMBLY & CTA (85 - 100%) */}
        <section className="sticky top-0 h-screen w-full flex flex-col items-center justify-end pb-24 text-center px-6">
          <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="pointer-events-auto">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
              Hear everything.<br/>
              <span className="text-white/40">Feel nothing else.</span>
            </h2>
            <p className="text-xl text-sonyBlue font-medium mb-10">
              WH-1000XM6. Designed for focus, crafted for comfort.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="relative px-8 py-4 text-lg font-bold text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/20 hover:border-white/40 backdrop-blur-md">
                Experience WH-1000XM6
              </button>
              <a href="#specs" className="text-white/60 hover:text-white transition-colors underline-offset-8 hover:underline">
                See full specs
              </a>
            </div>
            
            <p className="mt-8 text-sm text-white/40 max-w-md mx-auto">
              Engineered for airports, offices, and everything in between.
            </p>
          </motion.div>
        </section>

      </div>
    </main>
  );
}

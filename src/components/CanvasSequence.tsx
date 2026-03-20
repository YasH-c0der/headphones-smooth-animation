"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

function getFramePath(index: number) {
  return `/sequence/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;
}

export default function CanvasSequence({ scrollContainerRef }: { scrollContainerRef: React.RefObject<HTMLElement> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    let loadedCount = 0;
    const preloadImages = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.src = getFramePath(i + 1);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };
      // For immediate cached load if it happens before assignment
      if (img.complete) {
        loadedCount++;
      }
      return img;
    });
    setImages(preloadImages);
    
    // Fallback if images finish fast
    if (loadedCount >= FRAME_COUNT) {
      setLoaded(true);
    }
  }, []);

  const drawFrame = (index: number) => {
    if (!canvasRef.current || !images[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    const cw = canvas.width;
    const ch = canvas.height;
    
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, cw, ch);

    const imgR = img.width / img.height;
    const canvasR = cw / ch;
    
    let renderW, renderH, x, y;

    // Use contain logic, as black matches exactly
    if (imgR > canvasR) {
       renderW = cw;
       renderH = cw / imgR;
       x = 0;
       y = (ch - renderH) / 2;
    } else {
       renderH = ch;
       renderW = ch * imgR;
       x = (cw - renderW) / 2;
       y = 0;
    }

    ctx.drawImage(img, x, y, renderW, renderH);
  };

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      // Use devicePixelRatio for sharp rendering
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasRef.current.getBoundingClientRect();
      
      canvasRef.current.width = rect.width * dpr;
      canvasRef.current.height = rect.height * dpr;
      
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
      
      drawFrame(Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frameIndex.get()))));
    };
    
    window.addEventListener("resize", handleResize);
    
    if (loaded) {
      handleResize();
    }
    
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      drawFrame(Math.round(latest));
    }
  });

  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-transparent flex items-center justify-center overflow-hidden pointer-events-none -mr-[100px]">
      {!loaded && (
        <div className="absolute flex flex-col items-center gap-4 z-10">
           <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin"></div>
           <p className="text-white/40 text-[10px] tracking-[0.2em] font-medium uppercase">Loading Sequence</p>
        </div>
      )}
      <canvas ref={canvasRef} className="w-full h-full block origin-center" style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

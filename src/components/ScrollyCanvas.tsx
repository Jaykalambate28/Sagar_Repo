"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Overlay } from "./Overlay";

const FRAME_COUNT = 120; // 0 to 119

export const ScrollyCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Scroll mapping
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload Images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      // Format number with leading zeros (e.g. 000, 001, 010, 119)
      const numStr = i.toString().padStart(3, "0");
      img.src = `/sequence/frame_${numStr}_delay-0.066s.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Draw initial frame and handle resize
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0 || !images[index]) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Make canvas responsive to display size
    const { width, height } = canvas.getBoundingClientRect();
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Object-fit: cover logic
    const img = images[index];
    const imageAspectRatio = img.width / img.height;
    const canvasAspectRatio = canvas.width / canvas.height;
    let renderableHeight, renderableWidth, xStart, yStart;

    if (imageAspectRatio < canvasAspectRatio) {
      renderableWidth = canvas.width;
      renderableHeight = img.height * (canvas.width / img.width);
      xStart = 0;
      yStart = (canvas.height - renderableHeight) / 2;
    } else {
      renderableHeight = canvas.height;
      renderableWidth = img.width * (canvas.height / img.height);
      yStart = 0;
      xStart = (canvas.width - renderableWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, xStart, yStart, renderableWidth, renderableHeight);
  };

  // Initial draw when loaded
  useEffect(() => {
    if (loaded) {
      drawFrame(0);
    }
    
    // Setup resize listener
    const handleResize = () => {
      if (loaded) {
        drawFrame(Math.round(frameIndex.get()));
      }
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded]);

  // Sync scroll with drawing
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      drawFrame(Math.round(latest));
    }
  });

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
        />
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center text-foreground/50">
            <span className="text-sm uppercase tracking-widest animate-pulse">Loading Cinematic Experience...</span>
          </div>
        )}
        
        <div className="absolute inset-0 pointer-events-none">
          <Overlay progress={scrollYProgress} />
        </div>
      </div>
    </div>
  );
};

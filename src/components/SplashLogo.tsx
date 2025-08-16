"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { blurfadeInOut } from "@/lib/animate";

export default function SplashLogo({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<"from-navbar" | "center" | "to-navbar" | "done">("from-navbar");
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smoother timing sequence with slightly longer transitions
    const toCenter = setTimeout(() => setPhase("center"), 100);
    const toNavbar = setTimeout(() => setPhase("to-navbar"), 1900); // Extended center phase
    const finish = setTimeout(() => {
      setPhase("done");
      onFinish();
    }, 2800); // Extended final transition

    return () => {
      clearTimeout(toCenter);
      clearTimeout(toNavbar);
      clearTimeout(finish);
    };
  }, [onFinish]);

  if (phase === "done") return null;

  // Animation styles
  let containerStyle: React.CSSProperties = {
    position: "fixed",
    left: "48px",
    top: "24px",
    color: "#fff",
    zIndex: 9999,
    transition: "all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  let textStyle: React.CSSProperties = {
    fontSize: phase === "center" ? "3.5rem" : "2rem", // Increase size when centered
    fontWeight: 700,
    letterSpacing: "0.1em",
    textShadow: "0 2px 16px #000",
    opacity: phase === "to-navbar" ? 0 : 1,
    transform: phase === "to-navbar" ? "translateX(-25px)" : "translateX(0)",
    transition: "opacity 0.9s ease-in-out, transform 0.9s ease-in-out, font-size 0.9s ease-in-out"
  };

  let highlightStyle: React.CSSProperties = {
    fontWeight: 900,
    background: "linear-gradient(to right, #a855f7, #6366f1)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "inline"
  };

  if (phase === "center") {
    containerStyle = {
      ...containerStyle,
      left: "50vw",
      top: "50vh",
      transform: "translate(-50%, -50%) scale(1.2)",
    };
  } else if (phase === "to-navbar") {
    containerStyle = {
      ...containerStyle,
      left: "48px",
      top: "24px",
      transform: "none",
    };
  }

  return (
    <div ref={logoRef} style={containerStyle}>
      <motion.div 
        initial={{...blurfadeInOut.initial}}
        animate={{...blurfadeInOut.animate}}
        transition={{duration: 0.8, ease: "easeOut"}}
        className="flex items-center"
      >
        {/* Text with VISHAL D in bold capitals */}
        <span style={textStyle}>
          <span style={highlightStyle}>VISHAL D</span>EO
        </span>
      </motion.div>
    </div>
  );
}
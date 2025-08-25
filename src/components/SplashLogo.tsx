"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { blurfadeInOut } from "@/lib/animate";

export default function SplashLogo({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState<"from-navbar" | "center" | "to-navbar" | "done">("from-navbar");
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cross-browser compatible timing sequence
    const toCenter = setTimeout(() => setPhase("center"), 100);
    const toNavbar = setTimeout(() => setPhase("to-navbar"), 1900); // Extended center phase
    const finish = setTimeout(() => {
      setPhase("done");
      onFinish();
    }, 2800); // Extended final transition

    // Check for browser compatibility - detect Safari or iOS
    const isSafariOrIOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) || 
                         /iPad|iPhone|iPod/.test(navigator.userAgent);
    
    if (isSafariOrIOS) {
      // Add class to document body for Safari-specific styles
      document.body.classList.add('safari-browser');
    }

    return () => {
      clearTimeout(toCenter);
      clearTimeout(toNavbar);
      clearTimeout(finish);
    };
  }, [onFinish]);

  if (phase === "done") return null;

  // Cross-browser compatible animation styles
  let containerStyle: React.CSSProperties = {
    position: "fixed",
    left: "48px",
    top: "24px",
    color: "#fff",
    zIndex: 9999,
    transition: "all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
    WebkitTransition: "all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
    MozTransition: "all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
    msTransition: "all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    willChange: "transform", // Hardware acceleration hint
    backfaceVisibility: "hidden", // Prevent flickering in some browsers
    WebkitBackfaceVisibility: "hidden",
    MozBackfaceVisibility: "hidden"
  };

  const textStyle: React.CSSProperties = {
    fontSize: phase === "center" ? "3.5rem" : "2rem", // Increase size when centered
    fontWeight: 700,
    letterSpacing: "0.1em",
    textShadow: "0 2px 16px #000",
    opacity: phase === "to-navbar" ? 0 : 1,
    transform: phase === "to-navbar" ? "translateX(-25px)" : "translateX(0)",
    WebkitTransform: phase === "to-navbar" ? "translateX(-25px)" : "translateX(0)",
    MozTransform: phase === "to-navbar" ? "translateX(-25px)" : "translateX(0)",
    msTransform: phase === "to-navbar" ? "translateX(-25px)" : "translateX(0)",
    transition: "opacity 0.9s ease-in-out, transform 0.9s ease-in-out, font-size 0.9s ease-in-out",
    WebkitTransition: "opacity 0.9s ease-in-out, -webkit-transform 0.9s ease-in-out, font-size 0.9s ease-in-out",
    MozTransition: "opacity 0.9s ease-in-out, -moz-transform 0.9s ease-in-out, font-size 0.9s ease-in-out",
    msTransition: "opacity 0.9s ease-in-out, -ms-transform 0.9s ease-in-out, font-size 0.9s ease-in-out",
    willChange: "transform, opacity, font-size" // Hardware acceleration hint
  };

  const highlightStyle: React.CSSProperties = {
    fontWeight: 900,
    background: "linear-gradient(to right, #a855f7, #6366f1)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    // Remove unsupported textFillColor property
    color: "transparent", // Standard fallback
    display: "inline",
    padding: "0 1px" // Slight padding to prevent text clipping in Safari
  };

  if (phase === "center") {
    containerStyle = {
      ...containerStyle,
      left: "50vw",
      top: "50vh",
      transform: "translate(-50%, -50%) scale(1.2)",
      WebkitTransform: "translate(-50%, -50%) scale(1.2)",
      MozTransform: "translate(-50%, -50%) scale(1.2)",
      msTransform: "translate(-50%, -50%) scale(1.2)",
    };
  } else if (phase === "to-navbar") {
    containerStyle = {
      ...containerStyle,
      left: "48px",
      top: "24px",
      transform: "none",
      WebkitTransform: "none",
      MozTransform: "none",
      msTransform: "none",
    };
  }

  return (
    <>
      {/* Full screen black overlay that stays during the entire animation */}
      <div 
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#000000",
          zIndex: 9990,
          opacity: phase === "to-navbar" ? 0 : 1,
          transition: "opacity 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
          WebkitTransition: "opacity 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)",
        }}
      />
    
  <div ref={logoRef} style={containerStyle} className="brand-fade">
        <motion.div 
          initial={{...blurfadeInOut.initial}}
          animate={{...blurfadeInOut.animate}}
          transition={{
            duration: 0.8, 
            ease: "easeOut", 
            type: "tween" // Using tween for better cross-browser support
          }}
          className="flex items-center"
          style={{
            WebkitFontSmoothing: "antialiased", // Smoother text rendering in WebKit
            MozOsxFontSmoothing: "grayscale", // Smoother text rendering in Firefox
          }}
        >
          {/* Text with WANXIO X in bold capitals - with cross-browser compatible styling */}
          <span style={textStyle}>
            <span style={highlightStyle}>WANXIO X</span>
            <span style={{ position: "relative" }}>EO</span>
          </span>
        </motion.div>
      </div>
    </>
  );
}
"use client";

import { useEffect, useRef, useState } from 'react';

export default function CircleCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({
    width: 20,
    height: 20,
    radius: "50%",
    bg: "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 100%)"
  });
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('.cursor-pointer') || target.closest('button') || target.closest('a')) {
        // Always ensure we use circle hover
        setIsHovering(true);
        setSize({
          width: 60,
          height: 60,
          radius: "50%", // Always maintain circular shape
          bg: "linear-gradient(135deg, rgba(138,43,226,0.25) 0%, rgba(138,43,226,0.1) 100%)"
        });
      } else {
        setIsHovering(false);
        setSize({
          width: 20,
          height: 20,
          radius: "50%",
          bg: "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 100%)"
        });
      }
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  
  return (
    <div
      ref={cursorRef}
      className={`fixed pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-[width,height,background] duration-300 ease-out ${isHovering ? 'backdrop-blur-sm' : ''}`}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        borderRadius: size.radius,
        background: size.bg,
      }}
    ></div>
  );
}
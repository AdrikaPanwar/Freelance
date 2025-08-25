"use client";
import React, { useEffect, useRef } from "react";

// A completely new implementation without Three.js to ensure visibility
export default function MovingBoxesBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create moving boxes/bubbles using pure CSS and JavaScript
    const container = containerRef.current;
    if (!container) return;

    // Clean up any existing boxes
    container.innerHTML = '';

    // Create 30 boxes with different sizes and animation speeds
    for (let i = 0; i < 30; i++) {
      const box = document.createElement('div');
      const size = Math.random() * 10 + 5; // 5-15px
      
      // Apply styles to each box
      Object.assign(box.style, {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: '50%',
        boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 30 + 15}s`, // 15-45 seconds
        animationDelay: `${Math.random() * 5}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
        animationName: i % 2 === 0 ? 'float-left-to-right' : 'float-right-to-left',
      });
      
      container.appendChild(box);
    }

    // Create keyframe animation dynamically
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float-left-to-right {
        0% { transform: translateX(-100px) translateY(0); }
        50% { transform: translateX(calc(100vw + 100px)) translateY(50px); }
        100% { transform: translateX(-100px) translateY(0); }
      }
      
      @keyframes float-right-to-left {
        0% { transform: translateX(calc(100vw + 100px)) translateY(50px); }
        50% { transform: translateX(-100px) translateY(0); }
        100% { transform: translateX(calc(100vw + 100px)) translateY(50px); }
      }
    `;
    document.head.appendChild(style);
    
    // Cleanup
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      background: 'linear-gradient(135deg, #000000 0%, #0b0f2f 50%, #5a189a 100%)',
      overflow: 'hidden',
    }}>
      {/* Container for moving boxes */}
      <div 
        ref={containerRef} 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          overflow: 'hidden',
        }} 
      />
    </div>
  );
}
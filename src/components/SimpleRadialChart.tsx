"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Types
interface ChartDataItem {
  name: string;
  value: number;
  fill: string;
}

// Constants
const CHART_COLORS = [
  "var(--chart-1, #6366f1)",
  "var(--chart-2, #8b5cf6)",
  "var(--chart-3, #d946ef)",
  "var(--chart-4, #ec4899)",
  "var(--chart-5, #f43f5e)"
];

// Helper functions
const getChartData = (): ChartDataItem[] => {
  const categories = [
    { name: "finance", value: 90 },
    { name: "mentor", value: 76 },
    { name: "adtech", value: 86 },
    { name: "market", value: 98 },
    { name: "tech", value: 79 }
  ];
  
  return categories.map((category, i) => ({
    name: category.name,
    value: category.value,
    fill: CHART_COLORS[i % CHART_COLORS.length]
  }));
};

// Simple animation component with game-like styling
const AnimatedCircle: React.FC<{
  fill: string;
  rotation: number;
  index: number;
  totalSegments: number;
  isActive: boolean;
}> = ({ fill, rotation, index, totalSegments, isActive }) => {
  const radius = 85;
  const strokeWidth = 25; // Slightly thinner for more elegant look
  const circumference = 2 * Math.PI * radius;
  const arc = (1 / totalSegments) * circumference;
  const strokeDasharray = `${arc - 2} ${circumference - arc + 2}`; // Added small gap between segments
  
  return (
    <div
      className="absolute inset-0"
      style={{ 
        transform: `rotate(${(index * 360) / totalSegments + rotation}deg)`,
        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)', // Smoother easing function
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 200 200">
        <defs>
          <filter id={`glow-${index}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={fill} stopOpacity="0.9" />
            <stop offset="100%" stopColor={fill} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="transparent"
          stroke={`url(#gradient-${index})`}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          strokeDashoffset={0}
          strokeLinecap="round"
          className="transition-all duration-700"
          style={{
            filter: isActive ? `url(#glow-${index})` : 'none',
            opacity: isActive ? 1 : 0.75,
          }}
        />
      </svg>
    </div>
  );
};

// Main component
export function SimpleRadialChart() {
  const pathname = usePathname();
  const [rotationAngle, setRotationAngle] = useState(0);
  const [targetRotation, setTargetRotation] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [pulseEffect, setPulseEffect] = useState(false);
  const [centerGlow, setCenterGlow] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartData = getChartData();
  const [activeSegment, setActiveSegment] = useState<number | null>(null);

  // Only show on home page
  const isHomePage = pathname === "/" || pathname === "/home";
  
  if (!isHomePage) return null;

  // Calculate chart center position
  const getChartCenter = () => {
    if (!chartRef.current) return { x: 0, y: 0 };
    const rect = chartRef.current.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  };

  // Handle scroll to content below
  const handleScrollDown = () => {
    // Smooth scroll to the next section
    window.scrollBy({
      top: window.innerHeight * 0.8, // Scroll about 80% of viewport height
      behavior: 'smooth'
    });
  };

  // Random highlight effect
  useEffect(() => {
    const highlightInterval = setInterval(() => {
      if (!isHovering) {
        setActiveSegment(Math.floor(Math.random() * chartData.length));
        setTimeout(() => setActiveSegment(null), 1200);
      }
    }, 5000);
    
    return () => clearInterval(highlightInterval);
  }, [isHovering, chartData.length]);

  // Pulse effect every few seconds
  useEffect(() => {
    const pulseTiming = setInterval(() => {
      if (!isHovering) {
        setPulseEffect(true);
        setCenterGlow(true);
        setTimeout(() => {
          setPulseEffect(false);
          setCenterGlow(false);
        }, 1000);
      }
    }, 7000);
    
    return () => clearInterval(pulseTiming);
  }, [isHovering]);

  // Smooth rotation animation to target angle
  useEffect(() => {
    if (Math.abs(targetRotation - rotationAngle) < 0.1) {
      setRotationAngle(targetRotation);
      return;
    }
    
    const animationFrame = requestAnimationFrame(() => {
      const diff = targetRotation - rotationAngle;
      const step = diff * 0.05; // Smaller step for smoother motion
      setRotationAngle(prev => prev + step);
    });
    
    return () => cancelAnimationFrame(animationFrame);
  }, [rotationAngle, targetRotation]);

  // Base rotation when not interacting
  useEffect(() => {
    if (isHovering) return;
    
    const baseRotateInterval = setInterval(() => {
      setTargetRotation(prev => prev + 0.2);
    }, 30);
    
    return () => clearInterval(baseRotateInterval);
  }, [isHovering]);

  // Handle mouse movement for interactive rotation
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!chartRef.current) return;
    
    const chartCenter = getChartCenter();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Calculate angle between mouse and center
    const deltaX = mouseX - chartCenter.x;
    const deltaY = mouseY - chartCenter.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Only respond to mouse if it's within reasonable distance
    if (distance < 300) {
      // Calculate the angle between mouse and center
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setTargetRotation(angle);
      
      // Highlight segment based on mouse position
      const segmentIndex = Math.floor(((angle + 180) % 360) / (360 / chartData.length));
      setActiveSegment(segmentIndex);
      
      // Set center glow on hover near center
      setCenterGlow(distance < 50);
    }
    
    setMousePosition({ x: mouseX, y: mouseY });
  };

  return (
    <div
      className="fixed bottom-24 right-8 z-10" // Positioned higher to avoid footer
      style={{ 
        filter: pulseEffect ? 'brightness(1.05)' : 'none', // Much subtler effect
        transition: 'filter 1.2s ease-in-out', // Gentler transition
      }}
      ref={chartRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setActiveSegment(null);
      }}
      onMouseMove={handleMouseMove}
    >
      <div 
        className={`flex flex-col items-center ${pulseEffect ? 'scale-[1.02]' : 'scale-100'}`}
        style={{ 
          transition: 'transform 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)', // Slower, more refined
          transform: isHovering 
            ? `perspective(1200px) rotateY(${(mousePosition.x - getChartCenter().x) * 0.01}deg) rotateX(${-(mousePosition.y - getChartCenter().y) * 0.01}deg)` // Half as responsive
            : `perspective(1200px) rotateY(${Math.sin(rotationAngle / 180 * Math.PI) * 1.5}deg) rotateX(${Math.cos(rotationAngle / 180 * Math.PI) * 1.5}deg)` // Half as dramatic
        }}
      >
        <div className="aspect-square w-[140px] h-[140px] relative flex items-center justify-center">
          {/* Very subtle background */}
          <div className="absolute inset-0 rounded-full backdrop-blur-[2px] transform scale-95"></div>
          <div className="absolute inset-0 rounded-full border border-gray-400/10 opacity-40 transform scale-90"></div>
          
          {/* Chart container with transparent background */}
          <div className="w-full h-full relative">
            {chartData.map((item, i) => (
              <AnimatedCircle
                key={item.name}
                fill={item.fill}
                rotation={rotationAngle}
                index={i}
                totalSegments={chartData.length}
                isActive={activeSegment === i}
              />
            ))}
          </div>
          
          {/* Center with clickable arrow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="w-[55px] h-[55px] rounded-full flex items-center justify-center cursor-pointer active:bg-gray-800/40 transition-colors duration-300"
              onClick={(e) => {
                // Prevent the click from triggering hover effects
                e.stopPropagation();
                setIsHovering(false);
                handleScrollDown();
              }}
              aria-label="Scroll down to content"
            >
              {/* Simple big arrow */}
              <div 
                style={{ 
                  opacity: 0.75,
                  transition: 'opacity 0.6s ease' 
                }}
              >
                <svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M12 4L12 20M12 20L6 14M12 20L18 14" 
                    stroke="rgba(255,255,255,0.8)" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Add global styles for animation - much subtler */}
      <style jsx global>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 0.9; }
          100% { transform: scale(1); opacity: 0.6; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
      `}</style>
    </div>
  );
}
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
  const chartRef = useRef<HTMLDivElement>(null);
  const chartData = getChartData();
  const [activeSegment, setActiveSegment] = useState<number | null>(null);

  // Only show on home page
  const isHomePage = pathname === "/" || pathname === "/home";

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
        setTimeout(() => {
          setPulseEffect(false);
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

  // Enhanced cross-browser mouse movement handler with touch support
  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!chartRef.current) return;
    
    const chartCenter = getChartCenter();
    
    // Handle both mouse and touch events
    let clientX: number, clientY: number;
    
    if ('touches' in e) {
      // Touch event
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      // Mouse event
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    const mouseX = clientX;
    const mouseY = clientY;
    
    // Calculate angle between mouse/touch point and center
    const deltaX = mouseX - chartCenter.x;
    const deltaY = mouseY - chartCenter.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Only respond if it's within reasonable distance
    if (distance < 300) {
      // Calculate the angle between pointer and center
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      
      // Apply smoother rotation with easing to prevent jerky movement
      setTargetRotation(prevAngle => {
        // Calculate the shortest path to the target angle
        const diff = ((angle - prevAngle + 540) % 360) - 180;
        return prevAngle + (diff * 0.5); // Smoother, more gradual change
      });
      
      // Highlight segment based on pointer position with debounce-like effect
      // Use a timeout to prevent rapid segment changes
      const segmentIndex = Math.floor(((angle + 180) % 360) / (360 / chartData.length));
      if (segmentIndex !== activeSegment) {
        setActiveSegment(segmentIndex);
      }
    }
    
    // Update mouse position for 3D effect with smoothing
    setMousePosition(prev => ({
      x: prev.x + (mouseX - prev.x) * 0.2, // Smoothing factor
      y: prev.y + (mouseY - prev.y) * 0.2
    }));
  };

  // Add touch event handlers to detect device and browser for cross-browser compatibility
  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = 'ontouchstart' in window || 
                         navigator.maxTouchPoints > 0 ||
                         'msMaxTouchPoints' in navigator;
    
    // Add class to document for touch-based styling
    if (isTouchDevice) {
      document.documentElement.classList.add('touch-device');
    } else {
      document.documentElement.classList.remove('touch-device');
    }
    
    // Comprehensive browser detection
    const userAgent = navigator.userAgent.toLowerCase();
    const isFirefox = userAgent.indexOf('firefox') > -1;
    const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent);
    const isChrome = userAgent.indexOf('chrome') > -1 && !isSafari;
    const isEdge = userAgent.indexOf('edg') > -1;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.platform) || 
                 (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    
    // Add browser-specific classes for targeted styling
    if (isFirefox) document.documentElement.classList.add('firefox-browser');
    if (isSafari) document.documentElement.classList.add('safari-browser');
    if (isChrome) document.documentElement.classList.add('chrome-browser');
    if (isEdge) document.documentElement.classList.add('edge-browser');
    if (isIOS) document.documentElement.classList.add('ios-device');
    
    // Clean up classes when component unmounts
    return () => {
      document.documentElement.classList.remove(
        'touch-device', 'firefox-browser', 'safari-browser', 
        'chrome-browser', 'edge-browser', 'ios-device'
      );
    };
  }, []);

  return !isHomePage ? null : (
    <div
      className="fixed bottom-24 right-8 z-10" // Positioned higher to avoid footer
      style={{ 
        filter: pulseEffect ? 'brightness(1.05)' : 'none', // Much subtler effect
        transition: 'filter 1.2s ease-in-out', // Gentler transition
        WebkitTransition: 'filter 1.2s ease-in-out', // Safari compatibility
      }}
      ref={chartRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setActiveSegment(null);
      }}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsHovering(true)}
      onTouchEnd={() => {
        setTimeout(() => {
          setIsHovering(false);
          setActiveSegment(null);
        }, 300); // Short delay to prevent immediate deactivation
      }}
      onTouchMove={handleMouseMove}
      data-cursor-pointer="true"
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
          
          {/* Center with clickable arrow - glass effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="w-[55px] h-[55px] rounded-full flex items-center justify-center cursor-pointer active:bg-gray-800/40 transition-all duration-300 glass-hover"
              onClick={(e) => {
                // Prevent the click from triggering hover effects
                e.stopPropagation();
                setIsHovering(false);
                handleScrollDown();
              }}
              onMouseEnter={(e) => {
                // Force hover state on mouse enter for cross-browser compatibility
                const event = new CustomEvent('mouseover', { bubbles: true });
                e.currentTarget.dispatchEvent(event);
                
                // Add class for Chrome specific handling rather than inline styles
                if (navigator.userAgent.toLowerCase().indexOf('chrome') > -1) {
                  e.currentTarget.classList.add('chrome-hover-active');
                }
              }}
              onMouseLeave={(e) => {
                // Remove Chrome-specific class
                if (navigator.userAgent.toLowerCase().indexOf('chrome') > -1) {
                  e.currentTarget.classList.remove('chrome-hover-active');
                }
              }}
              style={{
                transform: 'translateZ(0)', // Force hardware acceleration
                backgroundColor: 'transparent',
                position: 'relative',
                overflow: 'hidden',
                willChange: 'transform, background-color, box-shadow' // Optimize for Chrome rendering
              }}
              data-cursor-pointer="true"
              aria-label="Scroll down to content"
            >
              {/* Enhanced glass-effect arrow with Chrome fixes */}
              <div className="cursor-pointer relative z-10 rounded-full p-2 group">
                {/* Glass effect overlay for the arrow container - enhanced for Chrome */}
                <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/10 backdrop-blur-[1px] transition-all duration-300 chrome-glass"></div>
                
                <svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="cursor-pointer relative z-10 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:translate-y-[1px]"
                >
                  {/* Enhanced arrow with color transition on hover and more visible stroke */}
                  <path 
                    d="M12 4L12 20M12 20L6 14M12 20L18 14" 
                    stroke="rgba(255,255,255,0.85)" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="transition-all duration-300 group-hover:stroke-purple-400"
                  />
                  
                  {/* Additional subtle glow for Chrome */}
                  <path 
                    d="M12 4L12 20M12 20L6 14M12 20L18 14" 
                    stroke="rgba(139,92,246,0.2)" 
                    strokeWidth="4.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="absolute transition-all duration-300 opacity-0 group-hover:opacity-100 chrome-only"
                    style={{ filter: 'blur(2px)' }}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Add global styles for animation and glass effect */}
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
        
        /* Glass hover effect */
        .glass-hover {
          isolation: isolate;
        }
        
        .glass-hover::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
          opacity: 0;
          transition: all 0.3s ease;
          z-index: -1;
          transform: scale(0.8);
        }
        
        .glass-hover:hover::before {
          opacity: 1;
          transform: scale(1.1);
        }
        
        .glass-hover::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          box-shadow: 0 0 15px rgba(255,255,255,0.15);
          opacity: 0;
          transition: all 0.3s ease;
        }
        
        .glass-hover:hover::after {
          opacity: 1;
        }
        
        /* Firefox-specific fix */
        @-moz-document url-prefix() {
          .glass-hover:hover {
            background-color: rgba(255, 255, 255, 0.1);
            box-shadow: 0 0 10px rgba(179, 136, 235, 0.3);
          }
        }
        
        /* Chrome-specific enhanced fixes */
        .chrome-browser .glass-hover:hover {
          background-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3) !important;
          transform: translateZ(0) scale(1.03) !important;
          -webkit-backdrop-filter: blur(4px) !important;
        }
        
        .chrome-browser .chrome-glass {
          transition: all 0.2s ease-out !important;
        }
        
        .chrome-browser .group:hover .chrome-glass {
          background-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.2) !important;
        }
        
        .chrome-only {
          opacity: 0;
        }
        
        .chrome-browser .chrome-only {
          opacity: 0;
        }
        
        .chrome-browser .group:hover .chrome-only {
          opacity: 0.2 !important;
        }
        
        /* Direct Chrome hover class for JS manipulation */
        .chrome-hover-active {
          background-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3) !important;
          backdrop-filter: blur(4px) !important;
          -webkit-backdrop-filter: blur(4px) !important;
        }
        
        /* Even stronger Chrome-specific effect */
        .chrome-browser .chrome-hover-active {
          background-color: rgba(255, 255, 255, 0.2) !important;
          box-shadow: 0 0 25px rgba(139, 92, 246, 0.35) !important;
        }
        
        /* Safari-specific fix */
        .safari-browser .glass-hover:hover {
          background-color: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
        }
      `}</style>
    </div>
  );
}
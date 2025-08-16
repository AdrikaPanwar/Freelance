"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, JSX } from "react";
import MovingBoxesBackground from "@/components/MovingBoxesBackground";
import { X, Menu } from "lucide-react";
import CircleCursor from "@/components/CircleCursor";
import { SimpleRadialChart } from "@/components/SimpleRadialChart";

// Waving hand component with cross-browser animation
const WavingHand = () => {
  return (
    <span style={{
      display: "inline-block",
      animation: "wave 1.5s infinite",
      fontSize: "0.9em",
      transformOrigin: "70% 70%", // Sets pivot point for rotation
      WebkitTransformOrigin: "70% 70%" // For Safari compatibility
    }}>👋
      <style jsx>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        @-webkit-keyframes wave {
          0% { -webkit-transform: rotate(0deg); transform: rotate(0deg); }
          10% { -webkit-transform: rotate(14deg); transform: rotate(14deg); }
          20% { -webkit-transform: rotate(-8deg); transform: rotate(-8deg); }
          30% { -webkit-transform: rotate(14deg); transform: rotate(14deg); }
          40% { -webkit-transform: rotate(-4deg); transform: rotate(-4deg); }
          50% { -webkit-transform: rotate(10deg); transform: rotate(10deg); }
          60% { -webkit-transform: rotate(0deg); transform: rotate(0deg); }
          100% { -webkit-transform: rotate(0deg); transform: rotate(0deg); }
        }
      `}</style>
    </span>
  );
};

// TypedText component for text that types out with cursor
const TypedText = ({ 
  text, 
  showCursor, 
  emoji = null,
  className = "",
  isBold = true
}: { 
  text: string; 
  showCursor: boolean;
  emoji?: JSX.Element | null;
  className?: string;
  isBold?: boolean;
}) => {
  const fontWeight = isBold ? 'font-bold' : 'font-normal';
  
  return (
    <div className={`text-white text-4xl ${fontWeight} flex items-center ${className}`}>
      {text}
      {emoji}
      {showCursor && 
        <span className="ml-1 inline-block w-3 h-6 bg-blue-200 animate-blink"></span>
      }
    </div>
  );
};

// Direct component for I'm Vishal with purple gradient I'm
const NameText = ({ 
  text,
  showCursor, 
  emoji = null,
  className = ""
}: {
  text: string;
  showCursor: boolean;
  emoji?: JSX.Element | null;
  className?: string;
}) => {
  return (
    <div className={`text-white text-4xl font-bold flex items-center ${className}`}>
      <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-transparent bg-clip-text tracking-wider font-extrabold">I'm</span>
      <span className="ml-2 tracking-wider">Vishal</span>
      {emoji}
      {showCursor && 
        <span className="ml-1 inline-block w-3 h-6 bg-blue-200 animate-blink"></span>
      }
    </div>
  );
};

// Simple Navbar component
const SimpleNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  // Navigation links
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#mentorship", label: "Mentorship" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];
  
  return (
    <>
      {/* Icon in the top-right corner - improved for touch devices */}
      <button
        className="fixed top-6 right-6 z-50 focus:outline-none cursor-pointer rounded-full w-12 h-12 flex items-center justify-center"
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <div className="cursor-pointer rounded-full w-full h-full flex items-center justify-center">
          {isOpen ? (
            <X size={30} className="text-white cursor-pointer" strokeWidth={2.5} />
          ) : (
            // Classy two-line menu icon with staggered lines - made bolder
            <div className="w-8 h-6 flex flex-col justify-center group cursor-pointer">
              <span className="w-full h-[2px] bg-white block transform transition-all duration-300 group-hover:w-3/4"></span>
              <span className="w-3/4 h-[2px] bg-white block mt-2 ml-auto transform transition-all duration-300 group-hover:w-full"></span>
            </div>
          )}
        </div>
      </button>
      
      {/* Sidebar navigation menu with improved cross-browser styling */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:w-3/4 md:w-1/2 bg-gray-900/90 backdrop-blur-md shadow-xl z-40 pt-24"
            style={{ 
              WebkitBackdropFilter: 'blur(8px)',
              backdropFilter: 'blur(8px)'
            }}
          >
            <nav className="relative z-10">
              <ul className="flex flex-col space-y-8 px-6 sm:px-12">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                    className="w-full"
                  >
                    <a
                      href={link.href}
                      className="block relative py-3 w-full text-white text-xl cursor-pointer group"
                      onClick={() => setIsOpen(false)}
                    >
                      {/* Extended splash effect with wider coverage and reduced height */}
                      <span className="absolute left-[-36px] right-[-36px] top-[2px] bottom-[2px] bg-white/40 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out -z-10"></span>
                      
                      {/* Text with purple hover */}
                      <span className="relative z-10 group-hover:text-purple-400 transition-colors duration-200">
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function HomePage() {
  // Text to type
  const heyText = "Hey!";
  
  // State for typed text
  const [typedHey, setTypedHey] = useState("");
  const [typedName, setTypedName] = useState("");
  const [showHandName, setShowHandName] = useState(false);
  const [nameFullyTyped, setNameFullyTyped] = useState(false);
  
  // Cursor visibility
  const [heyTyping, setHeyTyping] = useState(true);
  const [nameTyping, setNameTyping] = useState(false);
  
  // Added state for device detection
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    // Detect mobile devices for better responsiveness
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkMobile();
    
    // Listen for resize events
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;
    
    // Function to type Hey! message
    const typeHey = () => {
      let i = 0;
      
      const interval = setInterval(() => {
        if (i <= heyText.length) {
          setTypedHey(heyText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setHeyTyping(false);
          
          // Start typing the second message after typing Hey
          typingTimeout = setTimeout(() => {
            setNameTyping(true);
            typeName();
          }, 1000);
        }
      }, 250);
      
      return () => clearInterval(interval);
    };
    
    // Function to erase Hey! message
    const eraseHey = () => {
      let i = heyText.length;
      setHeyTyping(true);
      
      const interval = setInterval(() => {
        if (i >= 0) {
          setTypedHey(heyText.slice(0, i));
          i--;
        } else {
          clearInterval(interval);
          setHeyTyping(true);
          typeHey();
        }
      }, 100);
      
      return () => clearInterval(interval);
    };
    
    // Function to type I'm Vishal message
    const typeName = () => {
      let i = 0;
      const fullName = "I'm Vishal";
      setShowHandName(false);
      setNameTyping(true);
      setNameFullyTyped(false);
      
      const interval = setInterval(() => {
        if (i <= fullName.length) {
          setTypedName(fullName.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setShowHandName(true);
          setNameTyping(false);
          setNameFullyTyped(true);
          
          // Pause before erasing and retyping
          typingTimeout = setTimeout(() => {
            eraseName();
          }, 2000);
        }
      }, 250);
      
      return () => clearInterval(interval);
    };
    
    // Function to erase I'm Vishal message
    const eraseName = () => {
      let i = "I'm Vishal".length;
      setNameTyping(true);
      setShowHandName(false);
      setNameFullyTyped(false);
      
      const interval = setInterval(() => {
        if (i >= 0) {
          setTypedName("I'm Vishal".slice(0, i));
          i--;
        } else {
          clearInterval(interval);
          
          // After erasing I'm Vishal, erase Hey!
          typingTimeout = setTimeout(() => {
            eraseHey();
          }, 500);
        }
      }, 100);
      
      return () => clearInterval(interval);
    };
    
    // Start typing Hey! when the component mounts
    const cleanupHey = typeHey();
    
    return () => {
      cleanupHey();
      clearTimeout(typingTimeout);
    };
  }, []);

  // Special rendering for I'm Vishal based on typing progress
  const renderNameText = () => {
    if (nameFullyTyped) {
      return (
        <NameText
          text=""
          showCursor={nameTyping}
          emoji={showHandName ? <WavingHand /> : null}
          className="text-purple-400 text-6xl sm:text-7xl md:text-8xl"
        />
      );
    } else if (typedName.length > 0) {
      // Check if the current text includes any part of "I'm"
      const hasIm = typedName.length >= 1 && "I'm".includes(typedName[0]);
      const isFullIm = typedName.length >= 3;
      
      return (
        <div className="text-white text-6xl sm:text-7xl md:text-8xl font-bold flex items-center text-purple-400">
          {hasIm && (
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-transparent bg-clip-text tracking-wider font-extrabold">
              {isFullIm ? "I'm" : typedName}
            </span>
          )}
          
          {isFullIm && typedName.length > 3 && (
            <span className="ml-2 tracking-wider">
              {typedName.substring(3)}
            </span>
          )}
          
          {showHandName && <WavingHand />}
          {nameTyping && 
            <span className="ml-1 inline-block w-3 h-6 bg-blue-200 animate-blink"></span>
          }
        </div>
      );
    } else {
      return null;
    }
  };

  // Modified return statement - remove the inline style that's causing conflicts
  return (
    <main className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-black via-[#0b0f2f] to-[#5a189a]">
      <MovingBoxesBackground />
      <CircleCursor />
      <SimpleNavbar />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between min-h-screen px-4 md:px-12">
        {/* Left side content - adjusted with more right margin */}
        <div className="flex flex-col w-full max-w-3xl mx-auto md:ml-0 md:mr-auto">
          {/* Your content with adjusted positioning - moved further right */}
          <div className="flex flex-col space-y-6 md:space-y-10">
            {/* Hey! text - with responsive padding */}
            <div className="flex justify-start pl-8 sm:pl-16 md:pl-32">
              {typedHey.length > 0 && (
                <TypedText 
                  text={typedHey} 
                  showCursor={heyTyping}
                  className="text-blue-400 text-3xl sm:text-4xl md:text-5xl" 
                  isBold={false}
                />
              )}
            </div>
            
            {/* I'm Vishal text - with responsive padding */}
            <div className="flex justify-start pl-8 sm:pl-16 md:pl-32 min-h-[80px]">
              {typedName.length > 0 && renderNameText()}
            </div>
          </div>
        </div>
        
        {/* Right side with chart - hidden on mobile, visible on medium screens and up */}
        <div className="hidden md:block w-full max-w-md">
          <SimpleRadialChart />
        </div>
      </div>
    </main>
  );
}

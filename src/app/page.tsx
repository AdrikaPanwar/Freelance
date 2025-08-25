"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import MovingBoxesBackground from "@/components/MovingBoxesBackground";
import { X } from "lucide-react";
import CircleCursor from "@/components/CircleCursor";
import { SimpleRadialChart } from "@/components/SimpleRadialChart";

  // Adaptive approach with lower opacity and browser-specific styles
  // Glass effect navbar hover styles (base). The actual opening/closing flash
  // animation is handled by framer-motion in the JSX.
  const navbarStyles = `
    .nav-link-direct {
      position: relative;
      display: block;
      width: 100%;
      user-select: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      -webkit-tap-highlight-color: transparent;
      padding: 12px 16px;
      overflow: hidden;
      transform: translateZ(0);
      -webkit-transform: translateZ(0);
      background: transparent;
      border: none;
    }

    .nav-link-direct::before { display:none; content: ''; }

    .nav-hover-bg {
      position: absolute;
      top: 0; right: 0; bottom: 0; left: 0;
      margin: 0;
      background: rgba(255,255,255,0.10);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border-radius: 6px;
      border: none;
      box-shadow: 0 10px 28px rgba(0,0,0,0.08);
      opacity: 0;
      transform-origin: left;
      pointer-events: none;
      z-index: 2;
      will-change: transform, opacity;
      transform: scaleX(0);
    }

    .nav-text-direct {
      position: relative; display: inline-block; color: white; z-index: 3;
      padding: 2px 6px; border-radius: 3px; transition: color 160ms ease;
    }

    @media screen and (-webkit-min-device-pixel-ratio:0) {
      .nav-link-direct { isolation: isolate; }
      .nav-hover-bg { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
    }

    @-moz-document url-prefix() { .nav-hover-bg { background: rgba(255,255,255,0.12); } }

    svg path { transition: stroke 0.3s ease; }
  `;

  // Small helper components that were removed accidentally earlier
  const WavingHand = () => (
    <span style={{ display: 'inline-block', animation: 'wave 1.5s infinite', fontSize: '0.9em', transformOrigin: '70% 70%' }}>
      👋
      <style jsx>{`@keyframes wave { 0%{transform:rotate(0)}10%{transform:rotate(14deg)}20%{transform:rotate(-8deg)}30%{transform:rotate(14deg)}40%{transform:rotate(-4deg)}50%{transform:rotate(10deg)}60%{transform:rotate(0)}100%{transform:rotate(0)} }`}</style>
    </span>
  );

  const TypedText = ({ text, showCursor, emoji = null, className = '', isBold = true }: { text: string; showCursor: boolean; emoji?: React.ReactNode | null; className?: string; isBold?: boolean }) => (
    <div className={`text-white text-4xl ${isBold ? 'font-bold' : 'font-normal'} flex items-center ${className}`}>
      {text}{emoji}{showCursor && <span className="ml-1 inline-block w-3 h-6 bg-blue-200 animate-blink"></span>}
    </div>
  );

  const NameText = ({ showCursor, emoji = null, className = '' }: { showCursor: boolean; emoji?: React.ReactNode | null; className?: string }) => (
    <div className={`text-4xl font-bold flex items-center ${className}`}>
      <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-transparent bg-clip-text tracking-wider font-extrabold">I&apos;m</span>
  <span className="ml-2 tracking-wider text-white">wanxio</span>
      {emoji}{showCursor && <span className="ml-1 inline-block w-3 h-6 bg-blue-200 animate-blink"></span>}
    </div>
  );

  const SimpleNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const navLinks = [
      { href: "#home", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#mentorship", label: "Mentorship" },
      { href: "#testimonials", label: "Testimonials" },
      { href: "#contact", label: "Contact" },
    ];

    return (
      <>
        <style jsx global>{navbarStyles}</style>
        <button
          className="fixed top-6 right-6 z-50 focus:outline-none cursor-pointer rounded-full w-12 h-12 flex items-center justify-center"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          style={{ WebkitTapHighlightColor: 'transparent', outline: 'none', padding: '10px', margin: '-10px', background: 'transparent' }}
          data-cursor-pointer="true"
        >
          <div className="cursor-pointer rounded-full w-full h-full flex items-center justify-center" style={{ cursor: 'pointer' }}>
            {isOpen ? (
              <X size={30} className="text-white cursor-pointer" strokeWidth={2.5} style={{ pointerEvents: 'none', fill: 'transparent', stroke: 'white', display: 'block' }} />
            ) : (
              <div className="w-8 h-6 flex flex-col justify-center cursor-pointer" style={{ position: 'relative', transform: 'translateZ(0)' }}>
                <span className="w-full h-[2px] bg-white block" style={{ transition: 'width 0.3s ease', width: '100%' }}></span>
                <span className="h-[2px] bg-white block mt-2 ml-auto" style={{ transition: 'width 0.3s ease', width: '75%' }}></span>
              </div>
            )}
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="fixed top-0 right-0 h-full w-full sm:w-3/4 md:w-1/2 bg-gray-900/90 backdrop-blur-md shadow-xl z-40 pt-24" style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }} data-testid="navbar-menu">
              <nav className="relative z-10">
                <ul className="flex flex-col space-y-8 px-6 sm:px-12">
                  {navLinks.map((link, index) => (
                    <motion.li key={link.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }} className="w-full">
                      <a
                        href={link.href}
                        className="nav-link-direct block w-full text-xl cursor-pointer"
                        onClick={() => setIsOpen(false)}
                        data-cursor-pointer="true"
                        data-index={index}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onFocus={() => setHoveredIndex(index)}
                        onBlur={() => setHoveredIndex(null)}
                        style={{ position: 'relative', overflow: 'hidden', transform: 'translateZ(0)' }}
                      >
                        <motion.div
                          className="nav-hover-bg"
                          style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: '4px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', transformOrigin: 'left' }}
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={hoveredIndex === index ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                          transition={{ duration: 0.36, ease: [0.2, 0.9, 0.2, 1] }}
                        />
                        <span className={`nav-text-direct ${hoveredIndex === index ? 'text-[#a855f7] drop-shadow-[0_0_10px_rgba(168,85,247,0.35)]' : ''}`}>{link.label}</span>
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
  
  useEffect(() => {
    // Check for viewport size for responsiveness
    const handleResize = () => {
      // Set viewport height variable
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    };
    
    // Enhanced browser detection with adaptive styles for hover effects
    const detectBrowser = () => {
      // More accurate browser detection
      const ua = navigator.userAgent.toLowerCase();
      const isChrome = /chrome|crios/i.test(ua) && !/edge|edg/i.test(ua) && !/opr|opera/i.test(ua);
      const isFirefox = /firefox|fxios/i.test(ua);
      const isSafari = (/safari/i.test(ua) && !/chrome|chromium/i.test(ua)) || 
                        (/applewebkit/i.test(ua) && !/chrome|chromium|safari/i.test(ua));
      const isIOS = /ipad|iphone|ipod/i.test(ua);
      const isEdge = /edge|edg/i.test(ua);
      
      // Add classes to document root for CSS targeting
      if (isChrome) {
        document.documentElement.classList.add('chrome-browser');
        // Special Chrome fixes
        document.body.style.setProperty('--browser-prefix', '-webkit-');
        document.body.style.setProperty('--hover-opacity', '0.15'); // Lower opacity for Chrome
        document.body.style.setProperty('--hover-intensity', '0.7'); // Lower intensity for Chrome
      }
      if (isFirefox) {
        document.documentElement.classList.add('firefox-browser');
        // Special Firefox fixes
        document.body.style.setProperty('--browser-prefix', '-moz-');
        document.body.style.setProperty('--hover-opacity', '0.25'); // Higher opacity for Firefox
        document.body.style.setProperty('--hover-intensity', '0.9'); // Higher intensity for Firefox
      }
      if (isSafari) {
        document.documentElement.classList.add('safari-browser');
        // Special Safari fixes
        document.body.style.setProperty('--browser-prefix', '-webkit-');
        document.body.style.setProperty('--hover-opacity', '0.2'); // Medium opacity for Safari
        document.body.style.setProperty('--hover-intensity', '0.8'); // Medium intensity for Safari
      }
      if (isEdge) {
        document.documentElement.classList.add('edge-browser');
        document.body.style.setProperty('--hover-opacity', '0.15'); // Lower opacity for Edge
        document.body.style.setProperty('--hover-intensity', '0.7'); // Lower intensity for Edge
      }
      if (isIOS) {
        document.documentElement.classList.add('ios-device');
      }
      
      // Add a universal class for browsers with known hover issues
      if (isChrome || isEdge) {
        document.documentElement.classList.add('hover-issues');
      }
      
      // Force layout recalculation to apply browser-specific styles
      void document.body.offsetHeight;
    };
    
    // Run browser detection immediately
    detectBrowser();
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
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
    
  // Function to type I'm wanxio message
    const typeName = () => {
      let i = 0;
  const fullName = "I'm wanxio";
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
    
  // Function to erase I'm wanxio message
    const eraseName = () => {
  let i = "I'm wanxio".length;
      setNameTyping(true);
      setShowHandName(false);
      setNameFullyTyped(false);
      
      const interval = setInterval(() => {
        if (i >= 0) {
          setTypedName("I'm wanxio".slice(0, i));
          i--;
        } else {
          clearInterval(interval);
          
          // After erasing I'm wanxio, erase Hey!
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

  // Special rendering for I'm wanxio based on typing progress
  const renderNameText = () => {
    if (nameFullyTyped) {
      return (
        <NameText
          showCursor={nameTyping}
          emoji={showHandName ? <WavingHand /> : null}
          className="text-6xl sm:text-7xl md:text-8xl"
        />
      );
    } else if (typedName.length > 0) {
      // Check if the current text includes any part of "I'm"
      const hasIm = typedName.length >= 1 && "I'm".includes(typedName[0]);
      const isFullIm = typedName.length >= 3;
      
      return (
        <div className="text-6xl sm:text-7xl md:text-8xl font-bold flex items-center">
          {hasIm && (
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-transparent bg-clip-text tracking-wider font-extrabold">
              {isFullIm ? "I'm" : typedName}
            </span>
          )}
          
          {isFullIm && typedName.length > 3 && (
            <span className="ml-2 tracking-wider text-white">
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

  // Modified return statement with no background color in main
  return (
    <main className="w-full min-h-screen overflow-hidden" style={{ background: 'transparent' }}>
      {/* Background as the first element */}
      <MovingBoxesBackground />
      
      {/* UI Elements on top of background */}
      <CircleCursor />
      <SimpleNavbar />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between min-h-screen px-4 md:px-12">
        {/* Left side content - centered for mobile, adjusted for desktop */}
        <div className="flex flex-col w-full max-w-3xl mx-auto md:ml-0 md:mr-auto mt-16 sm:mt-20 md:mt-0">
          {/* Content container with improved responsive layout */}
          <div className="flex flex-col space-y-6 md:space-y-10 items-center md:items-start">
            {/* Hey! text - centered on mobile, left-aligned on larger screens */}
            <div className="flex justify-center md:justify-start md:pl-32 w-full">
              {typedHey.length > 0 && (
                <TypedText 
                  text={typedHey} 
                  showCursor={heyTyping}
                  className="text-blue-400 text-3xl sm:text-4xl md:text-5xl" 
                  isBold={false}
                />
              )}
            </div>
            
            {/* I'm wanxio text - centered on mobile, left-aligned on larger screens */}
            <div className="flex justify-center md:justify-start md:pl-32 min-h-[80px] w-full">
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

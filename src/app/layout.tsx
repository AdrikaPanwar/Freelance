"use client";
// Note: This layout is marked as a Client Component.
// Metadata is handled in a separate Server Component or defined at the page level
import { Geist, Geist_Mono } from "next/font/google";
import { useState, useEffect } from "react";
import { MainNavbar } from "@/components/ui/navigation-menu";
import SplashLogo from "@/components/SplashLogo";
import CircleCursor from "@/components/CircleCursor";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSplash, setShowSplash] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Background for splash screen only
  const splashBg = "bg-black";
  
  // Effect to detect touch devices and manage splash screen classes
  useEffect(() => {
    // Check if device supports touch
    const touchSupported = 'ontouchstart' in window || 
                          navigator.maxTouchPoints > 0 ||
                          'msMaxTouchPoints' in navigator;
    
    setIsTouchDevice(touchSupported);
    
    // Add splash-active class to ensure black background during animation
    if (showSplash) {
      document.documentElement.classList.add('splash-active');
      document.body.classList.add('splash-active');
    } else {
      // Clean up classes when splash is done
      document.documentElement.classList.remove('splash-active');
      document.body.classList.remove('splash-active');
    }
  }, [showSplash]);
  
  return (
    <html lang="en" className={isTouchDevice ? 'touch-device' : 'cursor-custom'}>
      <head>
        {/* Next.js will automatically include React */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        {/* Cross-browser compatibility meta tags */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${
          showSplash ? splashBg : ""
        }`}
        style={{ 
          fontFamily: "'Geist', sans-serif",
          WebkitTextSizeAdjust: '100%',  // Prevents iOS Safari from adjusting font sizes
          overflowX: 'hidden',  // Prevent horizontal scrolling issues
          background: showSplash ? '#000000' : 'transparent', // Black during splash, transparent after
          transition: "background 0.5s ease-out" // Smooth transition
        }}
      >
        {/* Only show custom cursor on non-touch devices */}
        {!isTouchDevice && <CircleCursor />}
        
        {/* Load Recharts library only when needed (when splash is done) */}
        {!showSplash && (
          <Script src="https://unpkg.com/recharts/umd/Recharts.js" strategy="lazyOnload" />
        )}
        
        {/* Cross-browser compatibility script */}
        <Script id="browser-compatibility" strategy="afterInteractive">
          {`
            // Detect browsers
            function detectBrowser() {
              const isFirefox = navigator.userAgent.toLowerCase().indexOf('firefox') > -1;
              const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
              const isChrome = /chrome/i.test(navigator.userAgent);
              const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
              
              // Add classes to document
              if (isFirefox) document.documentElement.classList.add('firefox-browser');
              if (isSafari) document.documentElement.classList.add('safari-browser');
              if (isChrome) document.documentElement.classList.add('chrome-browser');
              if (isIOS) document.documentElement.classList.add('ios-device');
            }
            
            // Run detection
            detectBrowser();
            
            // Set CSS variable for viewport height (fixes iOS height issues)
            function setViewportHeight() {
              document.documentElement.style.setProperty('--vh', window.innerHeight * 0.01 + 'px');
            }
            
            // Update on resize
            window.addEventListener('resize', setViewportHeight);
            setViewportHeight();
          `}
        </Script>
        
  {/* Hide wanxio xi logo in navbar during splash */}
        <MainNavbar hideLogo={showSplash} />
        
        {/* Show SplashLogo and hide main content during splash */}
        {showSplash ? (
          <SplashLogo onFinish={() => setShowSplash(false)} />
        ) : (
          <>
            <main className="max-w-6xl mx-auto" style={{ background: 'transparent' }}>{children}</main>
            <footer className="mt-16 py-8 text-center text-slate-400 text-sm" style={{ background: 'transparent', position: 'relative', zIndex: 10 }}>
              &copy; {new Date().getFullYear()} wanxio xi. All rights reserved.
            </footer>
          </>
        )}
      </body>
    </html>
  );
}

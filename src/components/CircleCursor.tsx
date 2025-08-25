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
  const [isVisible, setIsVisible] = useState(false);
  
  // Detect if device has touch capabilities
  useEffect(() => {
    // Only show custom cursor on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsVisible(!isTouchDevice);
    
    // Add special class to body for touch devices
    if (isTouchDevice) {
      document.body.classList.add('touch-device');
    } else {
      document.body.classList.add('cursor-custom');
    }
    
    return () => {
      document.body.classList.remove('touch-device', 'cursor-custom');
    };
  }, []);
  
  useEffect(() => {
    // Skip setting up mouse events on touch devices
    if (!isVisible) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for smoother performance
      requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };
    
    // Enhanced hover detection with multiple strategies
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Comprehensive selector matching for all browsers
      const isHoverable = 
        // Direct class or attribute checks
        target.classList.contains('cursor-pointer') || 
        target.hasAttribute('data-cursor-pointer') ||
        // Element type checks
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'input' ||
        target.tagName.toLowerCase() === 'select' ||
        // Parent element checks for nested elements
        target.parentElement?.classList.contains('cursor-pointer') ||
        target.parentElement?.hasAttribute('data-cursor-pointer') ||
        // Closest ancestor checks for deeply nested elements
        target.closest('.cursor-pointer') || 
        target.closest('[data-cursor-pointer]') ||
        target.closest('button') || 
        target.closest('a') ||
        // Special class checks for interactive elements
        target.classList.contains('group-hover:w-3/4') ||
        target.classList.contains('group-hover:w-full') ||
        target.classList.contains('group-hover:scale-x-100');
      
      if (isHoverable) {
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

    // When the circle is in hover state, add a class to the document root
    // so CSS can disable native :hover styles for specific elements.
    const applyHoverClass = () => {
      if (isHovering) {
        document.documentElement.classList.add('circle-hovering');
      } else {
        document.documentElement.classList.remove('circle-hovering');
      }
    };
    
    // Add mouse enter events to all interactive elements
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'button, a, .cursor-pointer, [data-cursor-pointer], input, select'
      );
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };
    
    // Initial setup
    addHoverListeners();
  // apply initial hover class state
  applyHoverClass();
    
    // Set up mutation observer to catch dynamically added elements
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    
    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', () => setIsVisible(false));
      document.removeEventListener('mouseenter', () => setIsVisible(true));
      observer.disconnect();
    };
  }, [isVisible, isHovering]);

  // Keep DOM class in sync whenever isHovering changes
  useEffect(() => {
    if (isHovering) {
      document.documentElement.classList.add('circle-hovering');
    } else {
      document.documentElement.classList.remove('circle-hovering');
    }
  }, [isHovering]);
  
  // Don't render on touch devices
  if (!isVisible) return null;
  
  return (
    <>
      {/* Invisible tracking cursor - ensures event triggering works in all browsers */}
      <div 
        style={{
          position: 'fixed',
          width: '1px',
          height: '1px',
          background: 'transparent',
          left: '0',
          top: '0',
          pointerEvents: 'none',
          zIndex: '9999'
        }}
      />
      
      {/* Visible cursor */}
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference ${isHovering ? 'backdrop-blur-sm' : ''}`}
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: `${size.width}px`,
          height: `${size.height}px`,
          borderRadius: size.radius,
          background: size.bg,
          transition: 'width 300ms ease-out, height 300ms ease-out, background 300ms ease-out',
          WebkitTransition: 'width 300ms ease-out, height 300ms ease-out, background 300ms ease-out',
          MozTransition: 'width 300ms ease-out, height 300ms ease-out, background 300ms ease-out',
          OTransition: 'width 300ms ease-out, height 300ms ease-out, background 300ms ease-out',
          msTransition: 'width 300ms ease-out, height 300ms ease-out, background 300ms ease-out',
        }}
      ></div>
    </>
  );
}
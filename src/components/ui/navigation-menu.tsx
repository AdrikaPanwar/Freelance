"use client";

import React from "react";

// Minimal MainNavbar: only the brand text and a scroll-driven CSS variable.
export function MainNavbar({ hideLogo = false }: { hideLogo?: boolean }) {
  React.useEffect(() => {
    const maxFade = 220; // px scrolled until fully transparent

    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const v = Math.max(0, Math.min(1, 1 - y / maxFade));
      document.documentElement.style.setProperty('--brand-opacity', String(v));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center">
        {!hideLogo && (
          <span
            className="font-bold text-white tracking-wide drop-shadow-lg"
            style={{ opacity: 'var(--brand-opacity, 1)', transition: 'opacity 180ms linear' }}
          >
            <div className="text-xl">
              <span
                style={{
                  fontWeight: 900,
                  background: 'linear-gradient(to right, #a855f7, #6366f1)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '0.1em',
                }}
              >
                WANXIO X
              </span>
              <span style={{ fontWeight: 700, letterSpacing: '0.1em' }}>EO</span>
            </div>
          </span>
        )}
      </div>
    </div>
  );
}

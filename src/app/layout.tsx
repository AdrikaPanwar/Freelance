"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { useState } from "react";
import { MainNavbar } from "@/components/ui/navigation-menu";
import SplashLogo from "@/components/SplashLogo";
import CircleCursor from "@/components/CircleCursor";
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

  // Conditional background for splash
  const splashBg = "bg-black";
  const normalBg =
    "bg-gradient-to-br from-black via-blue-900 to-indigo-900 min-h-screen";

  return (
    <html lang="en">
      <head>
        {/* Load React before Recharts */}
        <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
        <script src="https://unpkg.com/recharts/umd/Recharts.js"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${
          showSplash ? splashBg : normalBg
        }`}
        style={
          showSplash
            ? { fontFamily: "'Geist', sans-serif" }
            : {
                fontFamily: "'Geist', sans-serif",
                backgroundImage:
                  "radial-gradient(circle at 20% 40%, #3b82f6 0%, transparent 60%), radial-gradient(circle at 80% 70%, #6366f1 0%, transparent 70%), radial-gradient(circle at 50% 10%, #0ea5e9 0%, transparent 60%)",
                backgroundBlendMode: "screen",
              }
        }
      >
        <CircleCursor />
        {/* Hide Vishal Deo logo in navbar during splash */}
        <MainNavbar hideLogo={showSplash} />
        {/* Show SplashLogo and hide main content during splash */}
        {showSplash ? (
          <SplashLogo onFinish={() => setShowSplash(false)} />
        ) : (
          <>
            <main className="max-w-6xl mx-auto">{children}</main>
            <footer className="mt-16 py-8 text-center text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} Vishal Deo. All rights reserved.
            </footer>
          </>
        )}
      </body>
    </html>
  );
}

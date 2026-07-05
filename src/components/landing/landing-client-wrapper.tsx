"use client";

import { useState, useEffect } from "react";
import YalaWidget from "@/components/landing/yala-widget";
import { ThemeProvider } from "@/components/theme-provider";

export default function LandingClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [yalaOpen, setYalaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll — same threshold as navbar white background (40px)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll on mobile when YALA is open
  useEffect(() => {
    if (yalaOpen) {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      if (isMobile) {
        document.body.style.overflow = "hidden";
        return () => {
          document.body.style.overflow = "";
        };
      }
    }
  }, [yalaOpen]);

  return (
    <ThemeProvider>
      {children}
      <YalaWidget
        isOpen={yalaOpen}
        onToggle={() => setYalaOpen((prev) => !prev)}
        scrolled={scrolled}
      />
    </ThemeProvider>
  );
}

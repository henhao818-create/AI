"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NavItem {
  name: string;
  link: string;
  icon?: React.ReactNode;
}

interface FloatingNavProps {
  navItems: NavItem[];
  className?: string;
}

export const FloatingNavbar = ({ navItems, className }: FloatingNavProps) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - (scrollYProgress.getPrevious() ?? 0);
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
        setAtTop(true);
      } else {
        setAtTop(false);
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
          setMobileOpen(false);
        }
      }
    }
  });

  const scrollToSection = (link: string) => {
    setMobileOpen(false);
    const id = link.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "flex max-w-fit fixed top-4 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full dark:bg-black/50 bg-white/80 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] px-4 py-2 items-center justify-center space-x-2",
          atTop && "dark:bg-transparent border-transparent shadow-none backdrop-blur-0",
          className
        )}
      >
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((navItem, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(navItem.link)}
              className="relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-white hover:text-neutral-900 transition-colors duration-200"
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="text-sm cursor-pointer px-3 py-2 rounded-full hover:bg-white/10 transition-colors duration-200">
                {navItem.name}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-white"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white"
          />
        </button>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 inset-x-0 mx-auto z-[5000] md:hidden"
          >
            <div className="dark:bg-black/90 bg-white/90 backdrop-blur-xl rounded-2xl border dark:border-white/10 border-black/10 shadow-xl p-6 mx-4">
              <div className="flex flex-col space-y-2">
                {navItems.map((navItem, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToSection(navItem.link)}
                    className="text-left dark:text-neutral-50 text-neutral-600 dark:hover:text-cyan-400 hover:text-blue-600 transition-colors duration-200 px-4 py-3 rounded-xl hover:bg-white/5 text-base"
                  >
                    {navItem.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
